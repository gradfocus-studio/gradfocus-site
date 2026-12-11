import fs from 'node:fs/promises';
import path from 'node:path';

const API = 'https://api.vk.com/method';
const API_VERSION = '5.199';

const BASE_HASHTAGS = [
  '#архитектурнаявизуализация',
  '#3Dвизуализация',
  '#архитектура',
  '#благовещенск',
  '#АГО',
  '#градсовет',
  '#GRADFOCUS',
];

const TARGETED_HASHTAGS = [
  { test: /фасад|реновац|реконструкц/i, tags: ['#реновацияфасада', '#реконструкцияфасада'] },
  { test: /гостиниц|отел|hotel/i, tags: ['#гостиница'] },
  { test: /автовокзал|вокзал|терминал|перрон|транспорт/i, tags: ['#автовокзал', '#транспортныйузел', '#общественнаяархитектура'] },
  { test: /жил|квартал|дом|апартамент/i, tags: ['#жилойкомплекс', '#девелопмент'] },
  { test: /бизнес|офис|делов/i, tags: ['#бизнесцентр', '#общественнаяархитектура'] },
  { test: /интерьер/i, tags: ['#интерьер', '#дизайнинтерьера'] },
  { test: /концепц/i, tags: ['#архитектурнаяконцепция'] },
  { test: /благоустройств|набережн|парк|сквер/i, tags: ['#благоустройство', '#городскаясреда'] },
];

function parseEnv(text) {
  const out = {};
  for (const raw of text.split(/\r?\n/)) {
    const line = raw.trim();
    if (!line || line.startsWith('#')) continue;
    const i = line.indexOf('=');
    if (i === -1) continue;
    const key = line.slice(0, i).trim();
    let val = line.slice(i + 1).trim();
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1);
    }
    out[key] = val;
  }
  return out;
}

async function loadEnv(envPath) {
  const text = await fs.readFile(envPath, 'utf8');
  return parseEnv(text);
}

function getArg(name) {
  const i = process.argv.indexOf(name);
  if (i === -1) return null;
  return process.argv[i + 1] ?? null;
}

function hasFlag(name) {
  return process.argv.includes(name);
}

function getArgs(name) {
  const out = [];
  for (let i = 0; i < process.argv.length; i++) {
    if (process.argv[i] === name) {
      for (let j = i + 1; j < process.argv.length; j++) {
        if (process.argv[j].startsWith('--')) break;
        out.push(process.argv[j]);
      }
    }
  }
  return out;
}

function normalizeTags(input) {
  return input
    .split(/[\s,]+/)
    .map((t) => t.trim())
    .filter(Boolean)
    .map((t) => (t.startsWith('#') ? t : `#${t}`));
}

function buildHashtags(message, override) {
  if (override) {
    const tags = normalizeTags(override);
    return tags.length ? tags : [];
  }
  const picked = [...BASE_HASHTAGS];
  for (const rule of TARGETED_HASHTAGS) {
    if (rule.test.test(message)) {
      for (const tag of rule.tags) {
        if (!picked.includes(tag)) picked.push(tag);
      }
    }
  }
  return picked.slice(0, 9);
}

function appendHashtags(message, override, disabled) {
  if (disabled) return message;
  if (/(^|\s)#[-_А-Яа-яA-Za-z0-9]+/u.test(message) && !override) return message;
  const tags = buildHashtags(message, override);
  if (!tags.length) return message;
  return `${message.trimEnd()}\n\n${tags.join(' ')}`;
}

async function vk(method, params, token) {
  const body = new URLSearchParams();
  for (const [k, v] of Object.entries(params)) {
    if (v !== undefined && v !== null) body.set(k, String(v));
  }
  body.set('access_token', token);
  body.set('v', API_VERSION);
  const res = await fetch(`${API}/${method}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body,
  });
  const data = await res.json();
  if (data.error) {
    const err = new Error(`VK ${method} error ${data.error.error_code}: ${data.error.error_msg}`);
    err.data = data.error;
    throw err;
  }
  return data.response;
}

async function uploadWallPhoto(filePath, groupId, token) {
  const uploadServer = await vk('photos.getWallUploadServer', { group_id: groupId }, token);
  const uploadUrl = uploadServer.upload_url;
  if (!uploadUrl) throw new Error('No upload_url from photos.getWallUploadServer');

  const buf = await fs.readFile(filePath);
  const fileName = path.basename(filePath);
  const form = new FormData();
  const blob = new Blob([buf]);
  form.append('photo', blob, fileName);

  const uploadRes = await fetch(uploadUrl, { method: 'POST', body: form });
  const uploadData = await uploadRes.json();
  if (uploadData.photo === '[]' || uploadData.photo === '' || !uploadData.photo) {
    throw new Error(`Upload failed for ${filePath}: ${JSON.stringify(uploadData)}`);
  }

  const saved = await vk('photos.saveWallPhoto', {
    group_id: groupId,
    photo: uploadData.photo,
    server: uploadData.server,
    hash: uploadData.hash,
  }, token);

  const photo = Array.isArray(saved) ? saved[0] : saved;
  if (!photo || !photo.owner_id || !photo.id) {
    throw new Error(`Unexpected saveWallPhoto response for ${filePath}: ${JSON.stringify(saved)}`);
  }
  return `photo${photo.owner_id}_${photo.id}`;
}

async function main() {
  const envPath = getArg('--env') || path.resolve(process.cwd(), '.env.local');
  const env = await loadEnv(envPath);
  const token = env.VK_USER_TOKEN || env.VK_ACCESS_TOKEN;
  const groupId = env.VK_GROUP_ID || getArg('--group-id');
  if (!token) throw new Error(`VK_USER_TOKEN/VK_ACCESS_TOKEN not found in ${envPath}`);
  if (!groupId) throw new Error(`VK_GROUP_ID not found in ${envPath}`);

  let message = getArg('--message') || '';
  const messageFile = getArg('--message-file');
  if (messageFile) message = await fs.readFile(messageFile, 'utf8');
  message = message.trim();
  if (!message) throw new Error('Message is empty. Use --message or --message-file');

  const hashtagsOverride = getArg('--hashtags');
  const noHashtags = hasFlag('--no-hashtags');
  message = appendHashtags(message, hashtagsOverride, noHashtags);

  const images = getArgs('--images');
  if (images.length === 0) throw new Error('No images passed. Use --images <path1> <path2> ...');

  const attachments = [];
  for (const img of images) {
    const resolved = path.resolve(img);
    process.stdout.write(`Uploading: ${resolved}\n`);
    const att = await uploadWallPhoto(resolved, groupId, token);
    attachments.push(att);
    process.stdout.write(`  -> ${att}\n`);
  }

  const post = await vk('wall.post', {
    owner_id: `-${groupId}`,
    from_group: 1,
    message,
    attachments: attachments.join(','),
  }, token);

  process.stdout.write(`PUBLISHED post_id=${post.post_id}\n`);
  process.stdout.write(`URL=https://vk.com/wall-${groupId}_${post.post_id}\n`);
}

main().catch((err) => {
  console.error('ERROR:', err.message);
  if (err.data) console.error(JSON.stringify(err.data, null, 2));
  process.exit(1);
});
