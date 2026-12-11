import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Building2,
  Calculator,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Compass,
  Copy,
  FileCheck2,
  FileText,
  Film,
  Layers,
  Mail,
  MapPin,
  Maximize2,
  Menu,
  MoveHorizontal,
  Phone,
  Play,
  Ruler,
  Send,
  Sofa,
  Sparkles,
  Trees,
  Video,
  X,
  Zap,
} from 'lucide-react';

/* ------------------------------------------------------------------ */
/*  Данные студии                                                      */
/* ------------------------------------------------------------------ */

const PHONE_DISPLAY = '+7 (914) 392-54-03';
const PHONE_HREF = 'tel:+79143925403';
const TELEGRAM_URL = 'https://t.me/apex_vision_studio';
const EMAIL = 'efremov.apex@gmail.com';
const COMPARE_DAY = '/renders/1_GOLDEN_HOUR/gh-6.jpg';
const COMPARE_EVENING = '/renders/1_GOLDEN_HOUR/gh-5.jpg';

const NAV = [
  { id: 'home', label: 'Главная' },
  { id: 'portfolio', label: 'Портфолио' },
  { id: 'video', label: '3D / AI-анимация' },
  { id: 'services', label: 'Направления' },
  { id: 'business', label: 'Для бизнеса' },
  { id: 'process', label: 'Этапы работы' },
  { id: 'calculator', label: 'Калькулятор' },
];

const NUMBER_FORMAT = new Intl.NumberFormat('ru-RU');

const plural = (value, one, few, many) => {
  const mod10 = value % 10;
  const mod100 = value % 100;
  if (mod10 === 1 && mod100 !== 11) return one;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return few;
  return many;
};

const STATS = [
  {
    label: 'до первых превью проекта',
    pct: 85,
    Icon: Clock,
    format: (p) => {
      const days = Math.round(5 * p);
      return `${days} ${plural(days, 'день', 'дня', 'дней')}`;
    },
  },
  {
    label: 'рендеры для билбордов и ТВ',
    pct: 100,
    Icon: Maximize2,
    format: (p) => `${Math.round(4 * p)}K / ${Math.round(8 * p)}K`,
  },
  {
    label: 'официальная работа с юрлицами и ИП',
    pct: 92,
    Icon: FileCheck2,
    format: () => 'Договор · ЭДО',
  },
  {
    label: 'точность по Archicad и DWG',
    pct: 100,
    Icon: Ruler,
    format: (p) => `${Math.round(100 * p)}%`,
  },
];

const GOLDEN_HOUR_GALLERY = [
  { id: 1, title: 'ЖК «Золотой час» (ракурс 1)', src: '/renders/1_GOLDEN_HOUR/gh-1.jpg', alt: '3D-визуализация ЖК «Золотой час» в Благовещенске — общий вид жилого комплекса' },
  { id: 2, title: 'ЖК «Золотой час» (ракурс 2)', src: '/renders/1_GOLDEN_HOUR/gh-2-2.jpg', alt: '3D-визуализация жилого комплекса «Золотой час» в Благовещенске — фасады и двор' },
  { id: 3, title: 'ЖК «Золотой час» (ракурс 3)', src: '/renders/1_GOLDEN_HOUR/gh-3.jpg', alt: '3D-визуализация ЖК «Золотой час» в Благовещенске — благоустройство придомовой территории' },
  { id: 4, title: 'ЖК «Золотой час» (ракурс 4)', src: '/renders/1_GOLDEN_HOUR/gh-4.jpg', alt: '3D-визуализация жилого комплекса «Золотой час» в Благовещенске — ракурс на корпус и подъезд' },
  { id: 5, title: 'ЖК «Золотой час» (ракурс 5)', src: '/renders/1_GOLDEN_HOUR/gh-5.jpg', alt: '3D-визуализация ЖК «Золотой час» в Благовещенске, Амурская область — вечерний ракурс' },
  { id: 6, title: 'ЖК «Золотой час» (ракурс 6)', src: '/renders/1_GOLDEN_HOUR/gh-6.jpg', alt: '3D-визуализация ЖК «Золотой час» в Благовещенске — дневной вид фасадов' },
];

const MONOLITH_GALLERY = [
  { id: 1, title: 'Деловой центр «Монолит» (ракурс 1)', src: '/renders/2_MONOLITH/mn-1.jpg', alt: '3D-визуализация делового центра «Монолит» в Благовещенске — фасад и входная группа' },
  { id: 2, title: 'Деловой центр «Монолит» (ракурс 2)', src: '/renders/2_MONOLITH/mn-2.jpg', alt: '3D-визуализация бизнес-центра «Монолит» в Благовещенске — панорамное остекление' },
  { id: 3, title: 'Деловой центр «Монолит» (ракурс 3)', src: '/renders/2_MONOLITH/mn-3.jpg', alt: '3D-визуализация делового центра «Монолит», Амурская область — вечерняя подсветка фасада' },
  { id: 4, title: 'Деловой центр «Монолит» (ракурс 4)', src: '/renders/2_MONOLITH/mn-4.jpg', alt: '3D-визуализация общественно-делового комплекса «Монолит» в Благовещенске — городской ракурс' },
];

const LOKOMOTIV_GALLERY = Array.from({ length: 16 }, (_, index) => {
  const number = index + 1;
  return {
    id: number,
    title: `ЖК «Локомотив» (ракурс ${number})`,
    src: `/renders/3_LOKOMOTIV/lk-${number}.jpg`,
    alt: `3D-визуализация жилого квартала «Локомотив» в Благовещенске — ракурс ${number}`,
  };
});

const YANKITO_GALLERY = Array.from({ length: 7 }, (_, index) => {
  const number = index + 1;
  return {
    id: number,
    title: `Отель «Янкито» (ракурс ${number})`,
    src: `/renders/4_YANKITO_HOTEL/yn-${number}.jpg`,
    alt: `3D-визуализация гостиничного комплекса «Янкито» на острове Итуруп, ДФО — ракурс ${number}`,
  };
});

const BUSINESS_CENTER_GALLERY = [
  { id: 1, title: 'Бизнес-центр (г. Благовещенск) (ракурс 1)', src: '/renders/5_BUSINESS_CENTER/bc-cover.jpg', alt: '3D-визуализация бизнес-центра в Благовещенске — общий вид офисного здания' },
  { id: 2, title: 'Бизнес-центр (г. Благовещенск) (ракурс 2)', src: '/renders/5_BUSINESS_CENTER/bc-1.jpg', alt: '3D-визуализация офисного центра в Благовещенске, Амурская область — фасад и благоустройство' },
  { id: 3, title: 'Бизнес-центр (г. Благовещенск) (ракурс 3)', src: '/renders/5_BUSINESS_CENTER/bc-2.jpg', alt: '3D-визуализация бизнес-центра в Благовещенске — ракурс на входную группу' },
  { id: 4, title: 'Бизнес-центр (г. Благовещенск) (ракурс 4)', src: '/renders/5_BUSINESS_CENTER/bc-3.jpg', alt: '3D-визуализация офисного здания в Благовещенске — панорамное остекление' },
  { id: 5, title: 'Бизнес-центр (г. Благовещенск) (ракурс 5)', src: '/renders/5_BUSINESS_CENTER/bc-4.jpg', alt: '3D-визуализация бизнес-центра в Благовещенске — вечерний вид' },
];

const NA_STROY_GALLERY = [
  { id: 1, title: 'Торговый центр «НА, СТРОЙ» (ракурс 1)', src: '/renders/6_NA_STROY/ns-cover.jpg', alt: '3D-визуализация фасада торгового центра «НА, СТРОЙ» в Благовещенске — дневной ракурс' },
  { id: 2, title: 'Торговый центр «НА, СТРОЙ» (ракурс 2)', src: '/renders/6_NA_STROY/ns-1.jpg', alt: '3D-визуализация магазина «НА, СТРОЙ» в Благовещенске — обновление фасада для АГО' },
  { id: 3, title: 'Торговый центр «НА, СТРОЙ» (ракурс 3)', src: '/renders/6_NA_STROY/ns-2.jpeg', alt: '3D-визуализация торгового центра «НА, СТРОЙ», Амурская область — вечерняя подсветка' },
  { id: 4, title: 'Торговый центр «НА, СТРОЙ» (ракурс 4)', src: '/renders/6_NA_STROY/ns-3.jpg', alt: '3D-визуализация фасада «НА, СТРОЙ» в Благовещенске — ракурс на входную группу' },
];

const FACADE_CONCEPTS_GALLERY = [
  { id: 1, title: 'Варианты фасадов бизнес-центра — концепция 1, вечер (ракурс 1)', src: '/renders/7_FACADE_CONCEPTS/fa-cover.jpg', alt: '3D-визуализация фасадной концепции бизнес-центра в Благовещенске — вариант 1, вечерняя подсветка' },
  { id: 2, title: 'Варианты фасадов бизнес-центра — концепция 1, день (ракурс 2)', src: '/renders/7_FACADE_CONCEPTS/fa-1.jpg', alt: '3D-визуализация фасадов делового центра в Благовещенске — концепция 1, дневной ракурс' },
  { id: 3, title: 'Варианты фасадов бизнес-центра — концепция 2, вечер (ракурс 3)', src: '/renders/7_FACADE_CONCEPTS/fa-2.jpg', alt: 'Фасадная концепция бизнес-центра для АГО в Благовещенске — вариант 2, вечер' },
  { id: 4, title: 'Варианты фасадов бизнес-центра — концепция 2, день (ракурс 4)', src: '/renders/7_FACADE_CONCEPTS/fa-3.jpg', alt: '3D-визуализация фасада делового центра в Благовещенске, Амурская область — концепция 2, день' },
  { id: 5, title: 'Варианты фасадов бизнес-центра — концепция 3, вечер (ракурс 5)', src: '/renders/7_FACADE_CONCEPTS/fa-4.jpg', alt: '3D-визуализация фасадной концепции бизнес-центра в Благовещенске — вариант 3, вечер' },
  { id: 6, title: 'Варианты фасадов бизнес-центра — концепция 3, день (ракурс 6)', src: '/renders/7_FACADE_CONCEPTS/fa-5.jpg', alt: '3D-визуализация фасадов бизнес-центра в Благовещенске — концепция 3, дневной свет' },
  { id: 7, title: 'Варианты фасадов бизнес-центра — концепция 4, вечер (ракурс 7)', src: '/renders/7_FACADE_CONCEPTS/fa-6.jpg', alt: 'Концепция фасада делового центра для согласования АГО, Благовещенск — вариант 4, вечер' },
  { id: 8, title: 'Варианты фасадов бизнес-центра — концепция 4, день (ракурс 8)', src: '/renders/7_FACADE_CONCEPTS/fa-7.jpg', alt: '3D-визуализация фасадной концепции бизнес-центра в Благовещенске — вариант 4, день' },
];

const BANK_INTERIORS_GALLERY = [
  { id: 1, title: 'Вестибюль, вариант 1 (ракурс 1)', src: '/renders/8_BANK_INTERIORS/bi-1.jpeg', alt: '3D-визуализация интерьера вестибюля делового центра в Благовещенске — вариант 1' },
  { id: 2, title: 'Вестибюль, вариант 2 (ракурс 2)', src: '/renders/8_BANK_INTERIORS/bi-2.jpeg', alt: '3D-визуализация интерьера вестибюля бизнес-центра в Благовещенске — вариант 2' },
  { id: 3, title: 'Рабочий кабинет, вариант 1 (ракурс 3)', src: '/renders/8_BANK_INTERIORS/bi-3.jpg', alt: '3D-визуализация интерьера рабочего кабинета в Благовещенске — вариант 1' },
  { id: 4, title: 'Рабочий кабинет, вариант 2 (ракурс 4)', src: '/renders/8_BANK_INTERIORS/bi-4.jpg', alt: '3D-визуализация интерьера кабинета банковского офиса в Благовещенске — вариант 2' },
  { id: 5, title: 'Офисный коридор, вариант 1 (ракурс 5)', src: '/renders/8_BANK_INTERIORS/bi-5.jpg', alt: '3D-визуализация офисного коридора в деловом центре Благовещенска — вариант 1' },
  { id: 6, title: 'Офисный коридор, вариант 2 (ракурс 6)', src: '/renders/8_BANK_INTERIORS/bi-6.jpg', alt: '3D-визуализация интерьера офисного коридора в Благовещенске — вариант 2' },
  { id: 7, title: 'Лестничный холл, вариант 1 (ракурс 7)', src: '/renders/8_BANK_INTERIORS/bi-7.jpg', alt: '3D-визуализация лестничного холла бизнес-центра в Благовещенске — вариант 1' },
  { id: 8, title: 'Лестничный холл, вариант 2 (ракурс 8)', src: '/renders/8_BANK_INTERIORS/bi-8.jpg', alt: '3D-визуализация интерьера лестничного холла в Благовещенске — вариант 2' },
  { id: 9, title: 'Санузел, вариант 1 (ракурс 9)', src: '/renders/8_BANK_INTERIORS/bi-9.jpg', alt: '3D-визуализация интерьера санузла в коммерческом здании Благовещенска — вариант 1' },
  { id: 10, title: 'Санузел, вариант 2 (ракурс 10)', src: '/renders/8_BANK_INTERIORS/bi-10.jpg', alt: '3D-визуализация интерьера санузла в деловом центре Благовещенска — вариант 2' },
];

const ZARYA_HOTEL_GALLERY = [
  { id: 1, title: 'Гостиница «Заря», реконструкция фасада (вечерний ракурс)', src: '/renders/10_ZARYA_HOTEL/zr-cover.jpg', alt: '3D-визуализация реконструкции фасада гостиницы «Заря» в Благовещенске — вечерняя архитектурная подсветка и обновлённый облик' },
  { id: 2, title: 'Гостиница «Заря», реконструкция фасада (ракурс 1)', src: '/renders/10_ZARYA_HOTEL/zr-1.jpg', alt: '3D-визуализация фасада гостиницы «Заря» в Благовещенске — неоклассическая композиция и рустованный гранитный первый этаж' },
  { id: 3, title: 'Гостиница «Заря», реконструкция фасада (ракурс 2)', src: '/renders/10_ZARYA_HOTEL/zr-2.jpg', alt: '3D-визуализация реконструкции гостиницы «Заря» — ритм оконных проёмов, декоративные элементы и архитектурная подсветка' },
  { id: 4, title: 'Гостиница «Заря», реконструкция фасада (ракурс 3)', src: '/renders/10_ZARYA_HOTEL/zr-3.jpg', alt: '3D-визуализация гостиницы «Заря» в Благовещенске — благоустроенная входная группа и парадный фасад после реновации' },
];

const BUS_TERMINAL_GALLERY = [
  { id: 1, title: 'Новый автовокзал, квартал № 300 (ракурс 1)', src: '/renders/5_BUS_TERMINAL/bt-cover.jpg', alt: '3D-визуализация нового автовокзала в квартале № 300 в Благовещенске — главный фасад и привокзальная площадь, вечерний ракурс' },
  { id: 2, title: 'Новый автовокзал, квартал № 300 (ракурс 2)', src: '/renders/5_BUS_TERMINAL/bt-1.jpg', alt: '3D-визуализация автовокзала в Благовещенске — обзор транспортной развязки и навесов перронов, вечерняя подсветка' },
  { id: 3, title: 'Новый автовокзал, квартал № 300 (ракурс 3)', src: '/renders/5_BUS_TERMINAL/bt-2.jpg', alt: '3D-визуализация автовокзала в квартале № 300 — фасад со стороны городского подъезда и пешеходные связи' },
  { id: 4, title: 'Новый автовокзал, квартал № 300 (ракурс 4)', src: '/renders/5_BUS_TERMINAL/bt-3.jpg', alt: '3D-визуализация автовокзала в Благовещенске — перронная зона и логистика движения автобусов' },
  { id: 5, title: 'Новый автовокзал, квартал № 300 (ракурс 5)', src: '/renders/5_BUS_TERMINAL/bt-4.jpg', alt: '3D-визуализация нового автовокзала — архитектура объёма и вечерний световой сценарий фасада' },
  { id: 6, title: 'Новый автовокзал, квартал № 300 (ракурс 6)', src: '/renders/5_BUS_TERMINAL/bt-5.jpg', alt: '3D-визуализация автовокзала в квартале № 300 — вид на пассажирский терминал и благоустройство территории' },
  { id: 7, title: 'Новый автовокзал, квартал № 300 (ракурс 7)', src: '/renders/5_BUS_TERMINAL/bt-6.jpg', alt: '3D-визуализация автовокзала в Благовещенске — общий градостроительный вид комплекса в вечерней среде' },
];

const BEREG_ZEI_GALLERY = [
  { id: 1, title: 'Концепция коттеджного посёлка на р. Зея (ракурс 1)', src: '/renders/9_BEREG_ZEI/bz-cover.jpg', alt: '3D-визуализация коттеджного посёлка на реке Зея под Благовещенском — общий вид концепции' },
  { id: 2, title: 'Концепция коттеджного посёлка на р. Зея (ракурс 2)', src: '/renders/9_BEREG_ZEI/bz-1.jpg', alt: '3D-визуализация загородного посёлка на реке Зея, Амурская область — благоустройство набережной' },
  { id: 3, title: 'Концепция коттеджного посёлка на р. Зея (ракурс 3)', src: '/renders/9_BEREG_ZEI/bz-2.jpg', alt: '3D-визуализация коттеджного посёлка под Благовещенском — жилые дома и территория' },
  { id: 4, title: 'Концепция коттеджного посёлка на р. Зея (ракурс 4)', src: '/renders/9_BEREG_ZEI/bz-3.jpg', alt: '3D-визуализация концепции коттеджного посёлка на р. Зея — вид на дома и ландшафт' },
  { id: 5, title: 'Концепция коттеджного посёлка на р. Зея (ракурс 5)', src: '/renders/9_BEREG_ZEI/bz-4.jpg', alt: '3D-визуализация коттеджного посёлка в Амурской области — вечерний ракурс территории' },
  { id: 6, title: 'Концепция коттеджного посёлка на р. Зея (ракурс 6)', src: '/renders/9_BEREG_ZEI/bz-5.jpg', alt: '3D-визуализация загородного коттеджного посёлка на реке Зея — рекреационная зона' },
];

export const CASES = [
  {
    id: 'bus-terminal',
    coverAlt: '3D-визуализация нового автовокзала в квартале № 300 в Благовещенске — главный фасад, вечерний ракурс',
    heroAlt: '3D-визуализация нового автовокзала в квартале № 300 в Благовещенске — архитектурная концепция и привокзальная площадь',
    ready: true,
    title: 'Новый автовокзал в квартале № 300 (г. Благовещенск)',
    subtitle: 'Концепция утверждена на Градостроительном совете при Губернаторе Амурской области с первого раза',
    category: 'Общественные здания / Согласование АГО',
    cover: '/renders/5_BUS_TERMINAL/bt-cover.jpg',
    hero: '/renders/5_BUS_TERMINAL/bt-cover.jpg',
    location: 'г. Благовещенск, квартал № 300 / Амурская область',
    area: 'Транспортный комплекс',
    deadline: 'Концепция для АГО',
    desc: 'Архитектурно-визуальная концепция нового автовокзала в квартале № 300 г. Благовещенска, утверждённая на Градостроительном совете при Губернаторе Амурской области с первого раза. Объём терминала сформирован выразительной пластикой кровли и светопрозрачного фасада: горизонтальные ламели и витражное остекление создают современный, узнаваемый образ транспортного узла (ракурс 1, 5). Вечерняя подсветка подчёркивает геометрию козырька и навигацию входной группы, формируя комфортную и безопасную городскую среду после заката (ракурсы 1, 4, 5, 7). Транспортная логистика разделяет потоки пассажиров и автобусов: выделены зоны прибытия/отправления, навесы перронов, пешеходные связи от городской улицы к терминалу и благоустроенная привокзальная площадь с озеленением (ракурсы 2, 3, 4, 6). Материал подготовлен для уверенного прохождения согласования в АГО и демонстрации проекта на градсовете.',
    gallery: BUS_TERMINAL_GALLERY,
  },
  {
    id: 'zarya-hotel',
    coverAlt: '3D-визуализация реконструкции фасада гостиницы «Заря» в Благовещенске — вечерний ракурс с архитектурной подсветкой',
    heroAlt: '3D-визуализация обновлённого фасада гостиницы «Заря» в Благовещенске — неоклассическая реновация и входная группа',
    ready: true,
    title: 'Реконструкция фасада гостиницы «Заря» (г. Благовещенск)',
    subtitle: 'Реновация фасада и материалов для согласования в АГО',
    category: 'Общественные здания / Согласование АГО',
    cover: '/renders/10_ZARYA_HOTEL/zr-cover.jpg',
    hero: '/renders/10_ZARYA_HOTEL/zr-cover.jpg',
    location: 'г. Благовещенск, ул. Краснофлотская / Амурская область',
    area: 'Общественное здание · 6 этажей',
    deadline: 'Согласование АГО и реновация фасада',
    desc: 'Концепция реновации фасада гостиницы «Заря» в Благовещенске, подготовленная как наглядный материал для согласования в АГО и принятия решений по обновлению облика здания. Неоклассический характер фасада аккуратно переосмыслен: сохранён выразительный ритм оконных проёмов и вертикальных членений, добавлены декоративные рамочные элементы и акценты, формирующие собранный, статусный образ 6-этажного объёма (ракурсы 1, 2, 3). Первый этаж выделен рустованным гранитным цоколем, который усиливает ощущение надёжности и защищает фасад в зоне активного пешеходного контакта (ракурсы 1, 3, 4). Вечерний световой сценарий подчёркивает пластику фасада, подсвечивает входную группу и архитектурные детали, делая здание заметным и безопасным ориентиром на улице Краснофлотской (ракурс 1, вечер). Благоустройство входной группы с навесом, ступенями и аккуратным озеленением завершает образ и повышает комфорт гостей (ракурсы 3, 4). Визуализация выполнена с учётом локального контекста Благовещенска и помогает пройти согласование уверенно с первого предъявления.',
    gallery: ZARYA_HOTEL_GALLERY,
  },


  {
    id: 'golden-hour',
    coverAlt: '3D-визуализация жилого комплекса «Золотой час» в Благовещенске — превью проекта',
    heroAlt: '3D-визуализация ЖК «Золотой час» в Благовещенске, Амурская область — главный ракурс',
    ready: true,
    title: 'ЖК «ЗОЛОТОЙ ЧАС»',
    subtitle: 'Жилой комплекс · 1 и 2 очередь',
    cover: '/renders/1_GOLDEN_HOUR/gh-2-1.jpg',
    hero: '/renders/1_GOLDEN_HOUR/gh-2-2.jpg',
    location: 'Благовещенск / ДФО',
    area: '42 000 м²',
    deadline: '7 рабочих дней',
    desc: 'Архитектурная 3D-визуализация жилого комплекса бизнес-класса: проработка фасадов, вечернего освещения «Золотой час» и прилегающей городской среды. Проект выполнен по чертежам Archicad, материалы подготовлены для публикации на портале Дом.РФ.',
    gallery: GOLDEN_HOUR_GALLERY,
  },
  {
    id: 'monolith',
    coverAlt: '3D-визуализация делового центра «Монолит» в Благовещенске — превью проекта',
    heroAlt: '3D-визуализация бизнес-центра «Монолит» в Благовещенске, ДФО — главный ракурс',
    ready: true,
    title: 'Деловой центр «МОНОЛИТ»',
    subtitle: 'Общественно-деловой комплекс класса А',
    cover: '/renders/2_MONOLITH/mn-1.jpg',
    coverAlign: 'object-top',
    hero: '/renders/2_MONOLITH/mn-3.jpg',
    location: 'Благовещенск / ДФО',
    area: '28 500 м²',
    deadline: '6 рабочих дней',
    desc: 'Архитектурная 3D-визуализация общественно-делового комплекса класса А: проработка фасадов из натурального камня, панорамного структурного остекления, вечерней архитектурной подсветки и репрезентативной входной группы. Выполнены дневной и вечерний сценарии освещения, живая городская среда и рекламная подача для презентации арендаторам и инвесторам.',
    gallery: MONOLITH_GALLERY,
  },
  {
    id: 'lokomotiv',
    coverAlt: '3D-визуализация жилого квартала «Локомотив» в Благовещенске — превью проекта',
    heroAlt: '3D-визуализация ЖК «Локомотив» в Благовещенске, Амурская область — главный ракурс',
    ready: true,
    title: 'ЖК «ЛОКОМОТИВ»',
    subtitle: 'Жилой квартал комфорт-класса · Застройщик «Благовещенскстрой»',
    cover: '/renders/3_LOKOMOTIV/lk-cover.jpg',
    hero: '/renders/3_LOKOMOTIV/lk-9.jpg',
    heroPosition: 'object-[center_65%]',
    location: 'Благовещенск / ДФО',
    area: '68 000 м²',
    deadline: '12 рабочих дней',
    desc: 'Комплексная 3D-визуализация масштабного жилого квартала для строительной компании «Благовещенскстрой»: дневные и вечерние сценарии освещения, благоустройство двора без машин, детские и спортивные площадки, видовая терраса на кровле, подземный паркинг и панорамный обзор генплана. Полный пакет материалов для отдела продаж, наружной рекламы и размещения на портале Дом.РФ.',
    gallery: LOKOMOTIV_GALLERY,
    video: {
      title: 'Презентационный видеоролик проекта',
      src: '/videos/lokomotiv.mp4',
      poster: '/renders/3_LOKOMOTIV/lk-cover.jpg',
    },
  },
  {
    id: 'yankito',
    coverAlt: '3D-визуализация гостиничного комплекса «Янкито» на острове Итуруп — превью проекта',
    heroAlt: '3D-визуализация отеля «Янкито» на острове Итуруп, ДФО — главный ракурс',
    ready: true,
    title: 'Гостиничный комплекс «ОТЕЛЬ ЯНКИТО»',
    subtitle: 'Курортный комплекс и береговая инфраструктура · о. Итуруп, ДФО',
    cover: '/renders/4_YANKITO_HOTEL/yn-cover.png',
    hero: '/renders/4_YANKITO_HOTEL/yn-1.jpg',
    location: 'о. Итуруп, Сахалинская обл. / ДФО',
    area: '18 500 м²',
    deadline: '9 рабочих дней',
    desc: 'Архитектурная 3D-визуализация гостинично-туристического комплекса «Отель Янкито» на побережье острова Итуруп: проработка корпусов из клееного бруса и природного камня в стиле шале, интеграция в сложный прибрежный рельеф, благоустройство набережной, причала, спортивных площадок и обзорных точек. Полный комплект видовых кадров в разных сценариях освещения и панорам генплана для презентации инвестиционного проекта.',
    gallery: YANKITO_GALLERY,
  },
  {
    id: 'business-center',
    coverAlt: '3D-визуализация бизнес-центра в Благовещенске — превью проекта',
    heroAlt: '3D-визуализация офисного бизнес-центра в Благовещенске — главный ракурс',
    ready: true,
    title: 'Бизнес-центр (г. Благовещенск)',
    subtitle: 'Офисная недвижимость',
    cover: '/renders/5_BUSINESS_CENTER/bc-cover.jpg',
    hero: '/renders/5_BUSINESS_CENTER/bc-cover.jpg',
    heroPosition: 'object-bottom',
    location: 'Благовещенск / ДФО',
    area: '16 800 м²',
    deadline: '8 рабочих дней',
    desc: 'Архитектурная 3D-визуализация 7-этажного офисного здания с панорамным остеклением, композитными панелями медного оттенка и комплексным благоустройством территории в сложившейся городской среде г. Благовещенска',
    gallery: BUSINESS_CENTER_GALLERY,
  },
  {
    id: 'na-stroy',
    coverAlt: '3D-визуализация торгового центра «НА, СТРОЙ» в Благовещенске — превью проекта',
    heroAlt: '3D-визуализация фасада магазина «НА, СТРОЙ» в Благовещенске для АГО — главный ракурс',
    ready: true,
    title: 'Торговый центр «НА, СТРОЙ» (г. Благовещенск)',
    subtitle: 'Коммерческая недвижимость / Согласование АГО',
    cover: '/renders/6_NA_STROY/ns-cover.jpg',
    hero: '/renders/6_NA_STROY/ns-cover.jpg',
    location: 'Благовещенск / ДФО',
    area: '2 400 м²',
    deadline: '5 рабочих дней',
    desc: 'Разработка концепции обновления фасадов и архитектурно-художественной подсветки действующего магазина строительных материалов «НА, СТРОЙ» в г. Благовещенске. Пакет дневных и вечерних 3D-визуализаций выполнен для успешного согласования архитектурно-градостроительного облика (АГО) в администрации города.',
    gallery: NA_STROY_GALLERY,
  },
  {
    id: 'c7',
    coverAlt: '3D-визуализация фасадных концепций бизнес-центра в Благовещенске — превью проекта',
    heroAlt: '3D-визуализация вариантов фасадов делового центра в Благовещенске для согласования АГО — главный ракурс',
    ready: true,
    title: 'Варианты фасадов бизнес-центра (г. Благовещенск)',
    subtitle: '4 концепции фасада для согласования АГО',
    category: 'Концепции фасадов / Согласование АГО',
    cover: '/renders/7_FACADE_CONCEPTS/fa-cover.jpg',
    hero: '/renders/7_FACADE_CONCEPTS/fa-cover.jpg',
    location: 'Благовещенск / ДФО',
    area: '3 800 м²',
    deadline: '7 рабочих дней',
    desc: 'Вариантная 3D-проработка архитектурно-градостроительного облика (АГО) 4-этажного делового центра с торговой галереей на первом этаже (г. Благовещенск). Подготовлено 4 полноценных фасадных решения в дневном и вечернем сценариях освещения для выбора оптимальной концепции заказчиком и согласования с городской администрацией.',
    gallery: FACADE_CONCEPTS_GALLERY,
  },
  {
    id: 'c8',
    coverAlt: '3D-визуализация коммерческих интерьеров делового центра в Благовещенске — превью проекта',
    heroAlt: '3D-визуализация интерьера вестибюля бизнес-центра в Благовещенске — главный ракурс',
    ready: true,
    title: 'Интерьеры делового центра и отделения банка (г. Благовещенск)',
    subtitle: 'Вариантная 3D-проработка 5 функциональных зон',
    category: 'Коммерческие интерьеры',
    cover: '/renders/8_BANK_INTERIORS/bi-1.jpeg',
    hero: '/renders/8_BANK_INTERIORS/bi-1.jpeg',
    location: 'Благовещенск / ДФО',
    area: '1 850 м²',
    deadline: '10 рабочих дней',
    desc: 'Вариантная 3D-визуализация и проработка дизайн-концепций внутренних пространств 4-этажного делового центра и банковского офиса в г. Благовещенске. Подготовлены несколько цветовых и материальных решений для ключевых функциональных зон: клиентского вестибюля, рабочих кабинетов, коридоров, лестничных холлов и санузлов.',
    gallery: BANK_INTERIORS_GALLERY,
  },
  {
    id: 'c9',
    coverAlt: '3D-визуализация коттеджного посёлка на реке Зея под Благовещенском — превью проекта',
    heroAlt: '3D-визуализация концепции коттеджного посёлка на реке Зея, Амурская область — главный ракурс',
    ready: true,
    title: 'Концепция коттеджного посёлка на р. Зея (г. Благовещенск)',
    subtitle: 'Архитектурный дизайн-код, варианты домов и благоустройства',
    category: 'Загородная недвижимость / Концепция',
    cover: '/renders/9_BEREG_ZEI/bz-cover.jpg',
    hero: '/renders/9_BEREG_ZEI/bz-cover.jpg',
    location: 'Благовещенск / ДФО',
    area: '1,4 га (14 участков)',
    deadline: '6 рабочих дней',
    desc: 'Архитектурно-градостроительная концепция загородного коттеджного посёлка на берегу реки Зеи (г. Благовещенск) в едином современном дизайн-коде. В серии визуализаций представлены варианты 1- и 2-этажных жилых домов, решения по организации придомовых территорий и террас, благоустроенная набережная с причалом и рекреационной зоной, а также различные сценарии дневного и вечернего освещения среды.',
    gallery: BEREG_ZEI_GALLERY,
  },
];

const SERVICES = [
  {
    title: 'Визуализация жилых комплексов',
    price: 'от 204 000 ₽',
    img: '/renders/1_GOLDEN_HOUR/gh-5.jpg',
    desc: 'Моделирование по Archicad / DWG, 6–10 продающих ракурсов, благоустройство двора, вечерний свет «Золотой час» и материалы для Дом.РФ.',
  },
  {
    title: 'Коттеджные посёлки и частные дома',
    price: 'от 83 000 ₽',
    img: '/renders/4_YANKITO_HOTEL/yn-3.jpg',
    desc: 'Фасады, генплан посёлка, ландшафт и вечернее освещение в разрешении 4K UHD — для старта продаж и презентаций инвесторам.',
  },
  {
    title: 'Интерьеры бизнес-центров и лобби',
    price: 'от 1 200 ₽/м²',
    img: '/renders/2_MONOLITH/mn-4.jpg',
    desc: 'Входные группы, холлы, коворкинги и офисные пространства по рабочей документации Archicad — с точной привязкой отделки.',
  },
  {
    title: '3D / AI-видеооблёты 4K',
    price: 'от 45 000 ₽',
    img: '/renders/3_LOKOMOTIV/lk-2.jpg',
    desc: 'Динамичные видеопрезентации 20–45 секунд в 4K 60fps с живой средой и светом — рабочий инструмент отдела продаж.',
  },
];

const BUSINESS_CARDS = [
  {
    Icon: Building2,
    title: 'Застройщикам и девелоперам ЖК',
    points: [
      'Старт продаж с котлована',
      'Материалы для Дом.РФ',
      '8K-рендеры для билбордов и 4K-видео для отдела продаж',
    ],
  },
  {
    Icon: Compass,
    title: 'Архитектурным и проектным бюро',
    points: [
      'Защита концепций на градсоветах',
      'Точная работа по чертежам DWG / Archicad',
      'Вписывание проекта в реальную панораму города',
    ],
  },
  {
    Icon: Trees,
    title: 'Коттеджным посёлкам и коммерции',
    points: [
      'Визуализация благоустройства и подсветки',
      'Презентации для инвесторов',
      'Динамичные видеотизеры для соцсетей',
    ],
  },
];

const STANDARDS = [
  { Icon: Layers, title: 'Archicad / DWG', text: 'Принимаем исходники в рабочем виде — без пересборки планов и потери отметок.' },
  { Icon: FileText, title: 'Материалы для Дом.РФ', text: 'Готовим изображения в нужных форматах и ракурсах для публикации проектной декларации.' },
  { Icon: CheckCircle2, title: 'B2B-договор', text: 'Фиксируем объём, сроки и 2–3 круга правок. Работаем с юридическими лицами.' },
  { Icon: Send, title: 'ЭДО', text: 'Подписываем документы электронно, закрывающие акты приходят без бумажной волокиты.' },
];

const STEPS = [
  {
    step: '01',
    when: 'День 1–2',
    title: 'Сборка геометрии и выбор ракурсов',
    desc: 'По чертежам Archicad / DWG строим точную 3D-модель здания и согласовываем композицию кадров в «сером материале».',
  },
  {
    step: '02',
    when: 'День 3–4',
    title: 'Материалы, свет и благоустройство',
    desc: 'Настраиваем фасады, остекление, озеленение и сценарий «Золотой час». Отправляем цветные превью на согласование.',
  },
  {
    step: '03',
    when: 'День 5–6',
    title: 'Согласование и круги правок',
    desc: 'Вносим корректировки единым списком. В базовую стоимость включены 2–3 круга правок без доплат.',
  },
  {
    step: '04',
    when: 'День 7',
    title: 'Финальный 4K / 8K рендер и передача',
    desc: 'Выводим изображения в 4K / 8K UHD, собираем видеооблёт и передаём закрывающие документы по ЭДО.',
  },
];

const OBJECT_TYPES = [
  { id: 'jk', label: 'Жилой комплекс', hint: 'Многосекционный ЖК, двор и городская среда', base: 180000, perView: 12000 },
  { id: 'house', label: 'Коттедж / посёлок', hint: 'Дом, генплан или коттеджный посёлок', base: 70000, perView: 6500 },
  { id: 'bc', label: 'Бизнес-центр', hint: 'Коммерческий объект, входные группы, лобби', base: 120000, perView: 9000 },
  { id: 'interior', label: 'Интерьер', hint: 'Офис, коворкинг, общественное пространство', base: 40000, perView: 8000 },
];

const VIDEO_PRICE = 45000;
const rub = (value) => `${new Intl.NumberFormat('ru-RU').format(Math.round(value))} ₽`;

/* ------------------------------------------------------------------ */
/*  Фон: тёмная основа, золотые диагонали и свечение                   */
/* ------------------------------------------------------------------ */

function Backdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(1100px 620px at 78% -12%, rgba(251,191,36,0.18), transparent 62%),' +
            'radial-gradient(820px 520px at 4% 4%, rgba(217,119,6,0.12), transparent 66%),' +
            'radial-gradient(1000px 720px at 52% 112%, rgba(251,191,36,0.07), transparent 72%)',
        }}
      />
      <div
        className="absolute -inset-1/4 opacity-70"
        style={{
          backgroundImage:
            'repeating-linear-gradient(115deg, rgba(251,191,36,0.10) 0px, rgba(251,191,36,0.10) 1px, transparent 1px, transparent 190px)',
        }}
      />
      <div
        className="absolute -inset-1/4 opacity-40"
        style={{
          backgroundImage:
            'repeating-linear-gradient(65deg, rgba(255,255,255,0.05) 0px, rgba(255,255,255,0.05) 1px, transparent 1px, transparent 280px)',
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(8,9,12,0.15) 0%, rgba(8,9,12,0.72) 48%, rgba(8,9,12,0.96) 100%)',
        }}
      />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Общие элементы                                                     */
/* ------------------------------------------------------------------ */

function Eyebrow({ children, className = '' }) {
  return (
    <div className={`flex items-center gap-3 text-[11px] uppercase tracking-[0.28em] text-amber-400/90 ${className}`}>
      <span className="h-px w-8 bg-amber-400/60" />
      {children}
    </div>
  );
}

function SectionHead({ eyebrow, title, accent, text, center = false }) {
  return (
    <div className={center ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}>
      {eyebrow ? <Eyebrow className={center ? 'justify-center' : ''}>{eyebrow}</Eyebrow> : null}
      <h2 className="mt-4 text-balance text-3xl font-bold leading-[1.1] text-white sm:text-4xl lg:text-[44px]">
        {title} {accent ? <span className="gold-text">{accent}</span> : null}
      </h2>
      {text ? <p className="mt-4 text-[15px] leading-relaxed text-zinc-400">{text}</p> : null}
    </div>
  );
}

function PrimaryButton({ children, onClick, className = '', type = 'button' }) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`inline-flex items-center justify-center gap-2 rounded-xl bg-amber-400 px-6 py-3 text-sm font-semibold text-[#0a0a0c] shadow-[0_14px_40px_-16px_rgba(251,191,36,0.75)] transition hover:bg-amber-300 active:scale-[0.99] ${className}`}
    >
      {children}
    </button>
  );
}

function useInView({ threshold = 0.35, rootMargin = '0px 0px -10% 0px' } = {}) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold, rootMargin },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold, rootMargin]);

  return [ref, inView];
}

function useCountUp(active, duration = 1600) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!active) return undefined;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setProgress(1);
      return undefined;
    }

    let frame = 0;
    const start = performance.now();

    const tick = (now) => {
      const elapsed = Math.min(1, (now - start) / duration);
      setProgress(1 - Math.pow(1 - elapsed, 3));
      if (elapsed < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [active, duration]);

  return progress;
}

/* Карточка показателя: набег цифр при попадании в область видимости */
function StatCard({ stat }) {
  const [ref, inView] = useInView({ threshold: 0.4 });
  const progress = useCountUp(inView);
  const { label, pct, Icon, format } = stat;

  return (
    <div
      ref={ref}
      className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0c0d12]/85 p-5 transition duration-300 hover:-translate-y-0.5 hover:border-amber-400/40 sm:p-6"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="text-2xl font-bold tabular-nums tracking-tight text-amber-300 sm:text-[28px]">{format(progress)}</div>
          <div className="mt-1.5 text-[13px] leading-snug text-zinc-400">{label}</div>
        </div>
        <Icon className="h-6 w-6 shrink-0 text-amber-400/60 transition group-hover:text-amber-400" />
      </div>
      <div className="mt-5 h-1 w-full overflow-hidden rounded-full bg-white/[0.06]">
        <div
          className="h-full rounded-full bg-gradient-to-r from-amber-600 to-amber-300"
          style={{ width: `${pct * progress}%` }}
        />
      </div>
    </div>
  );
}

/* Превью направления: появление при скролле и живой ховер */
function ServicePreviewCard({ item, index, onNavigate }) {
  const [ref, inView] = useInView({ threshold: 0.2 });

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${inView ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}
      style={{ transitionDelay: `${index * 110}ms` }}
    >
      <button
        type="button"
        onClick={() => onNavigate('services')}
        className="group relative block w-full overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0c0d12] text-left transition duration-500 ease-out hover:-translate-y-1.5 hover:border-amber-400/60 hover:shadow-[0_30px_70px_-34px_rgba(251,191,36,0.55)]"
      >
        <div className="relative aspect-[16/10] overflow-hidden">
          <img
            src={item.img}
            alt={item.title}
            className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-105"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0c0d12] via-[#0c0d12]/20 to-transparent" />
        </div>
        <div className="relative -mt-10 p-5">
          <div className="text-sm font-semibold text-white transition group-hover:text-amber-300">{item.title}</div>
          <div className="mt-2 flex items-center justify-between">
            <span className="text-[12px] text-amber-400/90">{item.price}</span>
            <ArrowUpRight className="h-4 w-4 text-zinc-500 transition group-hover:text-amber-300" />
          </div>
        </div>
      </button>
    </div>
  );
}

/* Шторка сравнения освещения: день ↔ золотой час */
function LightingCompare() {
  const [position, setPosition] = useState(50);
  const containerRef = useRef(null);
  const draggingRef = useRef(false);

  const setFromClientX = (clientX) => {
    const node = containerRef.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    if (!rect.width) return;
    const next = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.min(100, Math.max(0, next)));
  };

  const handlePointerDown = (event) => {
    draggingRef.current = true;
    setFromClientX(event.clientX);
    event.currentTarget.setPointerCapture?.(event.pointerId);
  };

  const handlePointerMove = (event) => {
    if (!draggingRef.current) return;
    setFromClientX(event.clientX);
  };

  const stopDragging = () => {
    draggingRef.current = false;
  };

  const handleKeyDown = (event) => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      const delta = event.key === 'ArrowLeft' ? -2 : 2;
      setPosition((value) => Math.min(100, Math.max(0, value + delta)));
    }
    if (event.key === 'Home') {
      event.preventDefault();
      setPosition(0);
    }
    if (event.key === 'End') {
      event.preventDefault();
      setPosition(100);
    }
  };

  return (
    <div>
      <div
        ref={containerRef}
        className="relative aspect-[16/9] w-full cursor-ew-resize touch-none select-none overflow-hidden rounded-2xl border border-white/12 bg-[#0b0c10]"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={stopDragging}
        onPointerCancel={stopDragging}
      >
        <img
          src={COMPARE_EVENING}
          alt="3D-визуализация ЖК «Золотой час» в Благовещенске — вечерний сценарий освещения"
          draggable={false}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover"
        />

        <div className="absolute inset-0 overflow-hidden" style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}>
          <img
            src={COMPARE_DAY}
            alt="3D-визуализация ЖК «Золотой час» в Благовещенске — дневной сценарий освещения"
            draggable={false}
            className="pointer-events-none absolute inset-0 h-full w-full object-cover"
          />
        </div>

        <div className="pointer-events-none absolute left-2.5 top-2.5 max-w-[44%] rounded-md border border-white/15 bg-[#08090c]/80 px-2 py-1 backdrop-blur sm:left-4 sm:top-4 sm:max-w-none sm:rounded-lg sm:px-3 sm:py-1.5">
          <span className="flex items-center gap-1.5 text-[9px] font-medium uppercase tracking-[0.1em] text-zinc-100 sm:text-[10px] sm:tracking-[0.16em]">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-zinc-300" />
            <span className="sm:hidden">День</span>
            <span className="hidden sm:inline">Дневное освещение</span>
          </span>
        </div>

        <div className="pointer-events-none absolute right-2.5 top-2.5 max-w-[52%] rounded-md border border-amber-400/30 bg-[#08090c]/80 px-2 py-1 backdrop-blur sm:right-4 sm:top-4 sm:max-w-none sm:rounded-lg sm:px-3 sm:py-1.5">
          <span className="flex items-center gap-1.5 text-[9px] font-medium uppercase tracking-[0.1em] text-amber-300 sm:text-[10px] sm:tracking-[0.16em]">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400" />
            <span className="sm:hidden">Золотой час</span>
            <span className="hidden sm:inline">Золотой час · Вечерний свет</span>
          </span>
        </div>

        <div className="pointer-events-none absolute inset-y-0" style={{ left: `${position}%` }}>
          <div className="h-full w-px -translate-x-1/2 bg-amber-400 shadow-[0_0_24px_rgba(251,191,36,0.8)]" />
          <button
            type="button"
            role="slider"
            aria-label="Сравнение дневного и вечернего освещения"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(position)}
            aria-valuetext={`${Math.round(position)}% дневного кадра`}
            onKeyDown={handleKeyDown}
            className="pointer-events-auto absolute left-0 top-1/2 grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 cursor-ew-resize touch-none place-items-center rounded-full border border-amber-200/70 bg-amber-400 text-[#0a0a0c] shadow-[0_10px_32px_-6px_rgba(251,191,36,0.85)] transition hover:scale-105 active:scale-95"
          >
            <span className="flex items-center -space-x-1">
              <ChevronLeft className="h-4 w-4" />
              <ChevronRight className="h-4 w-4" />
            </span>
          </button>
        </div>
      </div>

      <div className="mt-3 flex items-center justify-center gap-2 text-[10.5px] uppercase tracking-[0.16em] text-zinc-500 sm:text-[11px]">
        <MoveHorizontal className="h-4 w-4 text-amber-400/80" />
        Потяните ползунок для сравнения
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Шапка                                                              */
/* ------------------------------------------------------------------ */

function Logo({ onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex min-w-0 items-center gap-2 text-left sm:gap-3 sm:shrink-0"
      aria-label="ГРАДФОКУС — на главную"
    >
      <img
        src="/renders/logo.jpg"
        alt="Логотип студии ГРАДФОКУС"
        className="h-9 w-9 shrink-0 rounded-xl object-cover ring-1 ring-white/15 sm:h-11 sm:w-11"
      />
      <span className="min-w-0 leading-tight">
        <span className="block truncate text-[13px] font-semibold tracking-[0.16em] text-white sm:text-[14px] sm:tracking-[0.2em] min-[1440px]:text-[15px]">
          ГРАДФОКУС
        </span>
        <span className="mt-0.5 block truncate text-[8px] uppercase leading-tight tracking-[0.04em] text-amber-400 min-[400px]:text-[9px] sm:mt-1 sm:tracking-[0.08em] min-[1440px]:text-[10px] min-[1440px]:tracking-[0.14em]">
          Архитектурная 3D-визуализация
        </span>
      </span>
    </button>
  );
}

export function Header({ page, onNavigate }) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [page]);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKey = (event) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.08] bg-[#08090c]/85 backdrop-blur-xl">
      <div className="mx-auto flex h-[72px] w-full max-w-[1720px] min-w-0 items-center gap-2 px-4 sm:h-[78px] sm:gap-3 sm:px-6 min-[1440px]:gap-4 min-[1600px]:px-8">
        <Logo onClick={() => onNavigate('home')} />

        <nav
          className="hidden min-w-0 flex-1 items-center justify-center gap-0.5 min-[1280px]:flex min-[1440px]:gap-1"
          aria-label="Основная навигация"
        >
          {NAV.map((item) => {
            const isActive = page === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`whitespace-nowrap rounded-lg border px-1.5 py-1.5 text-[13px] font-medium transition min-[1440px]:px-2.5 ${
                  isActive
                    ? 'border-amber-400/60 bg-amber-400/10 text-amber-300'
                    : 'border-white/10 bg-white/[0.03] text-zinc-300 hover:border-amber-400/40 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="ml-auto flex shrink-0 items-center gap-2 sm:gap-3 min-[1440px]:ml-0">
          <a
            href={PHONE_HREF}
            className="hidden items-center gap-2 whitespace-nowrap text-[13px] text-zinc-300 transition hover:text-amber-300 min-[1280px]:inline-flex min-[1440px]:text-[13.5px]"
          >
            <Phone className="h-4 w-4 text-amber-400" />
            {PHONE_DISPLAY}
          </a>
          <PrimaryButton onClick={() => onNavigate('calculator')} className="whitespace-nowrap !px-2.5 !py-1.5 text-[12px] min-[400px]:!px-3 min-[400px]:!py-2 sm:text-[13px] sm:!px-4 sm:!py-2.5 min-[1440px]:!px-5">
            <span className="min-[400px]:hidden">Смета</span>
            <span className="hidden min-[400px]:inline">Рассчитать смету</span>
          </PrimaryButton>
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? 'Закрыть меню' : 'Открыть меню'}
            aria-expanded={menuOpen}
            className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-white/12 bg-white/[0.03] text-zinc-200 transition hover:border-amber-400/50 hover:text-amber-300 min-[1280px]:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {menuOpen ? (
        <div className="overflow-x-hidden border-t border-white/[0.08] bg-[#0a0b0f]/98 backdrop-blur-xl min-[1280px]:hidden">
          <div className="mx-auto w-full max-w-[1720px] px-4 py-4 sm:px-8">
            <div className="grid grid-cols-1 gap-1 sm:grid-cols-2">
              {NAV.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  className={`flex min-w-0 items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm transition ${
                    page === item.id
                      ? 'bg-amber-400/10 text-amber-300'
                      : 'text-zinc-300 hover:bg-white/[0.04] hover:text-white'
                  }`}
                >
                  <span className="truncate">{item.label}</span>
                  {page === item.id ? <span className="ml-3 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400" /> : null}
                </button>
              ))}
            </div>
            <div className="mt-3 flex flex-col gap-2 border-t border-white/[0.08] pt-3 text-sm sm:flex-row sm:items-center sm:justify-between">
              <a href={PHONE_HREF} className="inline-flex min-w-0 items-center gap-2 text-zinc-300 hover:text-amber-300">
                <Phone className="h-4 w-4 shrink-0 text-amber-400" />
                <span className="truncate">{PHONE_DISPLAY}</span>
              </a>
              <a
                href={TELEGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-w-0 items-center gap-2 text-zinc-300 hover:text-amber-300"
              >
                <Send className="h-4 w-4 shrink-0 text-amber-400" />
                <span className="truncate">Telegram @apex_vision_studio</span>
              </a>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}

/* ------------------------------------------------------------------ */
/*  Главная                                                            */
/* ------------------------------------------------------------------ */

export function HomePage({ onNavigate }) {
  return (
    <>
      <section className="pt-4 sm:pt-6">
        <div className="mx-auto max-w-[1720px] px-5 sm:px-8">
          <div className="relative overflow-hidden rounded-[26px] border border-white/12 bg-[#0b0c10] shadow-[0_50px_140px_-50px_rgba(0,0,0,0.95)]">
            <img
              src="/renders/hero-clean.jpg"
              alt="Архитектурная 3D-визуализация жилого комплекса в Благовещенске — студия ГРАДФОКУС"
              className="absolute inset-0 h-full w-full object-cover object-center"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(90deg, rgba(8,9,12,0.94) 0%, rgba(8,9,12,0.88) 24%, rgba(8,9,12,0.62) 42%, rgba(8,9,12,0.18) 62%, rgba(8,9,12,0) 82%)',
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#08090c]/55 via-transparent to-transparent" />

            <div className="relative flex min-h-[520px] flex-col justify-center px-6 py-14 sm:min-h-[560px] sm:px-12 lg:px-16 lg:py-20">
              <div className="max-w-2xl">
                <div className="hero-reveal" style={{ animationDelay: '0.1s' }}>
                  <Eyebrow>Студия 3D-визуализации · Благовещенск</Eyebrow>
                </div>

                <h1
                  className="hero-reveal mt-6 text-[38px] font-bold uppercase leading-[1.02] tracking-[0.01em] text-white sm:text-[56px] lg:text-[72px]"
                  style={{ animationDelay: '0.25s' }}
                >
                  <span className="block">Атмосфера</span>
                  <span className="gold-text block">ваших проектов</span>
                </h1>

                <div
                  className="hero-reveal mt-7 inline-flex max-w-full flex-wrap items-center gap-x-2.5 gap-y-2 rounded-2xl border border-amber-400/30 bg-[#0b0c10]/70 px-4 py-2.5 backdrop-blur-md sm:gap-x-4 sm:px-6 sm:py-3"
                  style={{ animationDelay: '0.45s' }}
                >
                  {[
                    { Icon: Building2, label: 'Экстерьеры' },
                    { Icon: Sofa, label: 'Интерьеры' },
                    { Icon: Film, label: '3D / AI-Анимация' },
                  ].map(({ Icon, label }, index) => (
                    <React.Fragment key={label}>
                      {index > 0 ? <span className="text-[12px] text-amber-400/40">·</span> : null}
                      <span className="flex items-center gap-1.5">
                        <Icon className="h-3.5 w-3.5 shrink-0 text-amber-400" />
                        <span className="text-[10.5px] font-medium uppercase tracking-[0.16em] text-amber-200/90 sm:text-[12px] sm:tracking-[0.18em]">
                          {label}
                        </span>
                      </span>
                    </React.Fragment>
                  ))}
                </div>

                <p
                  className="hero-reveal mt-7 text-xl font-light uppercase tracking-[0.12em] text-white sm:text-2xl sm:tracking-[0.16em]"
                  style={{ animationDelay: '0.6s' }}
                >
                  Идеи превращаем в реальность
                </p>

                <div className="hero-reveal mt-9 flex flex-wrap items-center gap-3" style={{ animationDelay: '0.75s' }}>
                  <PrimaryButton onClick={() => onNavigate('portfolio')}>
                    Смотреть портфолио
                    <ArrowRight className="h-4 w-4" />
                  </PrimaryButton>
                </div>
              </div>

              <div className="mt-12 hidden items-center gap-3 text-[11px] uppercase tracking-[0.22em] text-zinc-300/90 drop-shadow-[0_1px_8px_rgba(0,0,0,0.9)] lg:absolute lg:bottom-8 lg:right-12 lg:mt-0 lg:flex">
                <span className="h-px w-10 bg-amber-400/60" />
                Благовещенск · ДФО · 4K
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-8 sm:py-10">
        <div className="mx-auto max-w-[1720px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {STATS.map((stat) => (
              <StatCard key={stat.label} stat={stat} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-[1720px] px-5 sm:px-8">
          <div className="flex flex-col gap-6 border-t border-white/[0.08] pt-10 md:flex-row md:items-end md:justify-between">
            <SectionHead
              eyebrow="Подход студии"
              title="От чертежа до"
              accent="продающего кадра"
              text="Собственная пайплайн-модель по Archicad и DWG, кинематографичный свет и материалы, готовые к публикации на Дом.РФ. Один подрядчик на экстерьеры, интерьеры и видео."
            />
            <div className="flex flex-wrap gap-2 md:justify-end">
              {['Archicad', 'DWG', 'D5 Render', 'AI', '4K / 8K', 'B2B · ЭДО'].map((tag) => (
                <span
                  key={tag}
                  className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 text-[11px] uppercase tracking-[0.14em] text-zinc-400"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-10 grid gap-4 lg:grid-cols-3">
            {SERVICES.slice(0, 3).map((item, index) => (
              <ServicePreviewCard key={item.title} item={item} index={index} onNavigate={onNavigate} />
            ))}
          </div>

          <div className="mt-12 border-t border-white/[0.08] pt-10">
            <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <Eyebrow>Сравнение освещения</Eyebrow>
                <h2 className="mt-4 text-balance text-2xl font-bold leading-tight text-white sm:text-3xl lg:text-4xl">
                  Архитектура в разном свете: <span className="gold-text">День и Золотой час</span>
                </h2>
              </div>
              <div className="text-[10.5px] uppercase tracking-[0.18em] text-zinc-500">Один ракурс · два сценария</div>
            </div>
            <p className="mt-4 max-w-3xl text-[14.5px] leading-relaxed text-zinc-400">
              Показываем, как один и тот же ракурс работает на продажи в разное время суток: чистая дневная геометрия
              фасадов и тёплый вечерний свет с интерьерной подсветкой.
            </p>
            <div className="mx-auto mt-7 max-w-[1180px]">
              <LightingCompare />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

/* ------------------------------------------------------------------ */
/*  Лайтбокс                                                           */
/* ------------------------------------------------------------------ */

function Lightbox({ items, index, onClose, onStep }) {
  const item = items[index];
  const isOpen = index !== null && index >= 0;

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKey = (event) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowRight') onStep(1);
      if (event.key === 'ArrowLeft') onStep(-1);
    };
    window.addEventListener('keydown', onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen, onClose, onStep]);

  if (!isOpen || !item) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      onClick={onClose}
      className="fixed inset-0 z-[100] flex flex-col bg-black/95 backdrop-blur-sm"
    >
      <div className="flex items-center justify-between gap-4 border-b border-white/10 px-4 py-3 sm:px-6">
        <div className="min-w-0">
          <div className="truncate text-sm font-medium text-zinc-100">{item.title}</div>
        </div>
        <div className="flex items-center gap-2">
          <span className="hidden text-xs text-zinc-500 sm:inline">
            {index + 1} / {items.length} · Esc — закрыть
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Закрыть просмотр"
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.04] px-3.5 py-2 text-sm text-white transition hover:border-amber-400/50 hover:text-amber-300"
          >
            <X className="h-4 w-4" />
            Закрыть
          </button>
        </div>
      </div>

      <div className="relative flex flex-1 items-center justify-center overflow-hidden p-3 sm:p-8" onClick={(event) => event.stopPropagation()}>
        <button
          type="button"
          onClick={() => onStep(-1)}
          aria-label="Предыдущий рендер"
          className="absolute left-2 z-10 grid h-11 w-11 place-items-center rounded-full border border-white/15 bg-[#08090c]/80 text-white transition hover:border-amber-400/60 hover:text-amber-300 sm:left-5"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        <img
          key={item.src}
          src={item.src}
          alt={item.alt || item.title}
          className="max-h-full max-w-full rounded-xl border border-white/10 object-contain shadow-2xl"
        />

        <button
          type="button"
          onClick={() => onStep(1)}
          aria-label="Следующий рендер"
          className="absolute right-2 z-10 grid h-11 w-11 place-items-center rounded-full border border-white/15 bg-[#08090c]/80 text-white transition hover:border-amber-400/60 hover:text-amber-300 sm:right-5"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      <div className="border-t border-white/10 px-4 py-4 text-center text-[13px] font-semibold tracking-[0.04em] text-amber-400 sm:px-6 sm:text-[15px]">
        {item.title}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Портфолио                                                          */
/* ------------------------------------------------------------------ */

export function PortfolioPage({ activeCase, onOpenCase, onCloseCase }) {
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const gallery = activeCase?.gallery ?? [];

  const stepLightbox = (delta) => {
    setLightboxIndex((current) =>
      current === null || !gallery.length ? current : (current + delta + gallery.length) % gallery.length,
    );
  };

  const closeLightbox = () => setLightboxIndex(null);

  if (activeCase) {
    return (
      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-[1720px] px-5 sm:px-8">
          <button
            type="button"
            onClick={onCloseCase}
            className="mb-6 inline-flex items-center gap-2 rounded-xl border border-white/12 bg-white/[0.03] px-4 py-2 text-sm text-zinc-200 transition hover:border-amber-400/50 hover:text-amber-300"
          >
            <ArrowLeft className="h-4 w-4" />
            Все проекты
          </button>

          <div className="relative overflow-hidden rounded-3xl border border-white/[0.08] bg-[#0c0d12]/85">
            <div className="relative h-[300px] overflow-hidden sm:h-[380px] lg:h-[440px]">
              <img
                src={activeCase.hero ?? activeCase.cover}
                alt={activeCase.heroAlt || activeCase.coverAlt || activeCase.title}
                className={`h-full w-full object-cover ${activeCase.heroPosition || 'object-center'}`}
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-[#08090c]/90 via-[#08090c]/30 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 lg:p-10">
                <div className="text-[11px] uppercase tracking-[0.24em] text-amber-400">{activeCase.subtitle}</div>
                <h1 className="mt-3 text-3xl font-bold uppercase leading-tight tracking-[0.01em] text-white sm:text-4xl lg:text-5xl">
                  {activeCase.title}
                </h1>
              </div>
            </div>

            <div className="p-6 sm:p-8 lg:p-10">
              <p className="max-w-4xl text-[15px] leading-relaxed text-zinc-300">{activeCase.desc}</p>

              <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-3">
                {[
                  { Icon: MapPin, label: 'Локация', value: activeCase.location },
                  { Icon: Ruler, label: 'Масштаб', value: activeCase.area },
                  { Icon: Clock, label: 'Срок', value: activeCase.deadline },
                ].map(({ Icon, label, value }) => (
                  <div key={label} className="rounded-2xl border border-white/10 bg-[#08090c]/70 p-4 sm:p-5">
                    <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-zinc-500">
                      <Icon className="h-4 w-4 text-amber-400" />
                      {label}
                    </div>
                    <div className="mt-2 text-lg font-semibold text-white">{value}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {activeCase.video ? (
            <div className="mt-10">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                <h2 className="text-2xl font-bold text-white sm:text-3xl">Презентационный видеоролик проекта</h2>
                <div className="text-[11px] uppercase tracking-[0.18em] text-zinc-500">16:9 · 4K UHD</div>
              </div>
              <div className="mt-4 overflow-hidden rounded-2xl border border-white/10 bg-black">
                <video
                  controls
                  playsInline
                  preload="metadata"
                  poster={activeCase.video.poster}
                  className="aspect-video w-full bg-black"
                >
                  <source src={activeCase.video.src} type="video/mp4" />
                  Ваш браузер не поддерживает воспроизведение видео. Скачайте файл:
                  <a href={activeCase.video.src}>lokomotiv.mp4</a>
                </video>
              </div>
            </div>
          ) : null}

          <div className="mt-10 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <h2 className="text-2xl font-bold text-white sm:text-3xl">Галерея рендеров</h2>
            <p className="text-sm text-zinc-500">Все {gallery.length} ракурсов · клик — полноэкранный просмотр</p>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
            {gallery.map((item, index) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxIndex(index)}
                className="group overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0c0d12] text-left transition hover:border-amber-400/50"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={item.src}
                    alt={item.alt || item.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]"
                  />
                  <span className="absolute bottom-3 right-3 rounded-lg border border-white/12 bg-[#08090c]/80 p-2 text-white transition group-hover:text-amber-300">
                    <Maximize2 className="h-4 w-4" />
                  </span>
                </div>
                <div className="p-4 text-sm font-medium text-zinc-100">{item.title}</div>
              </button>
            ))}
          </div>
        </div>

        <Lightbox items={gallery} index={lightboxIndex} onClose={closeLightbox} onStep={stepLightbox} />
      </section>
    );
  }

  return (
    <section className="py-10 sm:py-14">
      <div className="mx-auto max-w-[1720px] px-5 sm:px-8">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <SectionHead
            eyebrow="Портфолио студии"
            title="Проекты в"
            accent="3D-визуализации"
            text="Каждый кейс — это точная геометрия по рабочей документации и свет, который продаёт квадратный метр."
          />
          <div className="text-[13px] text-zinc-500">Нажмите на кейс, чтобы открыть все ракурсы</div>
        </div>

        <div className="mt-9 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {CASES.map((item) => (
            <article key={item.id} className="flex flex-col">
              {item.ready ? (
                <button
                  type="button"
                  onClick={() => onOpenCase(item.id)}
                  className="group relative aspect-video w-full overflow-hidden rounded-2xl border border-white/12 bg-[#0c0d12] text-left transition duration-500 hover:border-amber-400/60"
                >
                  <img
                    src={item.cover}
                    alt={item.coverAlt || item.title}
                    loading="lazy"
                    className={`h-full w-full object-cover ${item.coverAlign ?? 'object-left'} transition duration-700 group-hover:scale-[1.02]`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#08090c]/85 via-transparent to-transparent" />
                  <span className="absolute bottom-4 left-4 rounded-lg bg-amber-400 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-[#0a0a0c]">
                    Кейс · {item.gallery.length} рендеров
                  </span>
                  <span className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-[#08090c]/85 px-3.5 py-2 text-xs font-medium text-white transition group-hover:text-amber-300">
                    Открыть кейс
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </button>
              ) : (
                <div className="relative flex aspect-video w-full flex-col items-center justify-center rounded-2xl border border-dashed border-white/12 bg-[#0b0c10]/60 p-6 text-center">
                  <Building2 className="mb-3 h-6 w-6 text-zinc-600" />
                  <span className="rounded-full border border-white/10 px-3 py-1 text-[10px] uppercase tracking-[0.16em] text-zinc-500">
                    Слот под новый проект
                  </span>
                </div>
              )}
              <div className="mt-4 text-center">
                <div className={`text-[17px] font-semibold ${item.ready ? 'text-white' : 'text-zinc-300'}`}>{item.title}</div>
                <div className="mt-1 text-[13px] text-amber-400">{item.subtitle}</div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  3D / AI-анимация                                                   */
/* ------------------------------------------------------------------ */

export function VideoPage({ onNavigate }) {
  return (
    <section className="py-10 sm:py-14">
      <div className="mx-auto max-w-[1500px] px-5 sm:px-8">
        <SectionHead
          eyebrow="3D / AI-анимация"
          title="Кинематографичные"
          accent="видеооблёты 4K"
          text="Динамика камеры, живая среда и вечерний свет. Видео собирается из той же сцены, что и рендеры, — без визуального разрыва между кадрами."
        />

        <div className="mt-9 overflow-hidden rounded-3xl border border-white/[0.08] bg-[#0c0d12]/85">
          <video
            controls
            playsInline
            preload="metadata"
            poster="/renders/3_LOKOMOTIV/lk-cover.jpg"
            className="aspect-video w-full bg-black"
          >
            <source src="/videos/lokomotiv.mp4" type="video/mp4" />
            Ваш браузер не поддерживает воспроизведение видео. Скачайте файл:
            <a href="/videos/lokomotiv.mp4">lokomotiv.mp4</a>
          </video>

          <div className="flex flex-col gap-5 border-t border-white/[0.08] p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                {['4K UHD', '16:9 · MP4', 'ЖК «Локомотив»', '«Благовещенскстрой»'].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[10px] uppercase tracking-[0.14em] text-zinc-400"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <h3 className="mt-4 text-xl font-bold text-white sm:text-2xl">Презентационный видеоролик ЖК «Локомотив»</h3>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-zinc-400">
                Полноценный презентационный 3D-фильм для строительной компании «Благовещенскстрой»: архитектура
                квартала, вечерняя подсветка фасадов, благоустройство и атмосфера комплекса.
              </p>
            </div>
            <PrimaryButton onClick={() => onNavigate('calculator')} className="shrink-0">
              <Calculator className="h-4 w-4" />
              Рассчитать видеооблёт
            </PrimaryButton>
          </div>
        </div>

        <div className="mt-6 overflow-hidden rounded-3xl border border-white/[0.08] bg-[#0c0d12]/85">
          <div className="grid gap-7 p-6 sm:p-8 lg:grid-cols-[minmax(0,320px)_1fr] lg:items-center lg:gap-10">
            <div className="mx-auto w-full max-w-[320px]">
              <video
                controls
                playsInline
                preload="metadata"
                poster="/renders/1_GOLDEN_HOUR/gh-2.jpg"
                className="aspect-[9/16] w-full rounded-2xl border border-white/10 bg-black"
              >
                <source src="/videos/golden-hour.mp4" type="video/mp4" />
                Ваш браузер не поддерживает воспроизведение видео. Скачайте файл:
                <a href="/videos/golden-hour.mp4">golden-hour.mp4</a>
              </video>
            </div>

            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-lg border border-amber-400/35 bg-amber-400/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-amber-300">
                  PRODUCTION · APEX VISION STUDIO
                </span>
                {['9:16 · MP4', 'Reels · Shorts · Telegram'].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[10px] uppercase tracking-[0.14em] text-zinc-400"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <h3 className="mt-4 text-xl font-bold text-white sm:text-2xl">Кинематографичный тизер ЖК «Золотой час»</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                Плавный 20-секундный вертикальный ролик для презентации проекта, соцсетей застройщика и мобильной
                рекламы — с живой средой, вечерним светом и атмосферой комплекса.
              </p>

              <div className="mt-5 flex flex-col gap-4 rounded-2xl border border-white/10 bg-[#08090c]/70 p-4 sm:flex-row sm:items-center sm:gap-5 sm:p-5">
                <img
                  src="/renders/apex-logo.jpg"
                  alt="APEX VISION STUDIO"
                  width="56"
                  height="56"
                  loading="lazy"
                  className="h-14 w-14 shrink-0 rounded-xl object-cover ring-1 ring-white/10"
                />
                <div>
                  <div className="text-[10px] uppercase tracking-[0.2em] text-amber-400">Партнёр по продакшну</div>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-zinc-400">
                    Кинематографичный видеопродакшн, режиссура света и AI-анимация реализованы совместно с
                    продакшн-студией APEX VISION STUDIO — доступен заказ имиджевых рекламных роликов и
                    презентационных фильмов под ключ.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {[
            { Icon: Video, title: 'Одна сцена — все форматы', text: 'Рендеры и видео собираются из одной модели: стиль и материалы совпадают.' },
            { Icon: Zap, title: 'AI-доработка среды', text: 'Люди, транспорт и растительность оживляют кадр без потери архитектурной точности.' },
            { Icon: Play, title: 'Готово к публикации', text: 'Вертикальный формат 9:16 для Reels, Shorts, Telegram и мобильных презентаций отдела продаж.' },
          ].map(({ Icon, title, text }) => (
            <div key={title} className="rounded-2xl border border-white/[0.08] bg-[#0c0d12]/80 p-6">
              <Icon className="h-6 w-6 text-amber-400" />
              <div className="mt-4 text-[15px] font-semibold text-white">{title}</div>
              <p className="mt-2 text-[13px] leading-relaxed text-zinc-400">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Направления                                                        */
/* ------------------------------------------------------------------ */

export function ServicesPage({ onNavigate }) {
  return (
    <section className="py-10 sm:py-14">
      <div className="mx-auto max-w-[1500px] px-5 sm:px-8">
        <div className="rounded-3xl border border-white/[0.08] bg-[#0c0d12]/85 p-7 text-center sm:p-10">
          <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-4 py-1.5 text-[10px] font-medium uppercase tracking-[0.2em] text-amber-300">
            <Sparkles className="h-3.5 w-3.5" />
            Направления и стоимость
          </span>
          <h1 className="mt-5 text-balance text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
            Архитектурная и интерьерная визуализация
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-[15px] leading-relaxed text-zinc-400">
            Работаем по чертежам Archicad и DWG. Фиксируем сроки и 2–3 круга правок в B2B-договоре.
          </p>
        </div>

        <div className="mt-8 space-y-6">
          {SERVICES.map((service, index) => (
            <div
              key={service.title}
              className="grid items-center gap-6 rounded-3xl border border-white/[0.08] bg-[#0c0d12]/85 p-5 sm:p-7 lg:grid-cols-12 lg:gap-8"
            >
              <div className={index % 2 === 1 ? 'lg:order-2 lg:col-span-6' : 'lg:col-span-6'}>
                <div className="text-[10px] uppercase tracking-[0.24em] text-amber-400/80">0{index + 1} / Направление</div>
                <h2 className="mt-3 text-2xl font-bold leading-tight text-white sm:text-3xl">{service.title}</h2>
                <div className="mt-4 inline-block rounded-lg border border-amber-400/30 bg-amber-400/10 px-3 py-1 text-sm font-bold text-amber-300">
                  {service.price}
                </div>
                <p className="mt-4 text-sm leading-relaxed text-zinc-400">{service.desc}</p>
                <button
                  type="button"
                  onClick={() => onNavigate('calculator')}
                  className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-amber-400 transition hover:text-amber-300"
                >
                  Рассчитать смету
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
              <div className={index % 2 === 1 ? 'lg:order-1 lg:col-span-6' : 'lg:col-span-6'}>
                <div className="overflow-hidden rounded-2xl border border-white/10">
                  <img src={service.img} alt={service.title} loading="lazy" className="h-64 w-full object-cover lg:h-72" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Для бизнеса                                                        */
/* ------------------------------------------------------------------ */

export function BusinessPage({ onNavigate }) {
  return (
    <section className="py-10 sm:py-14">
      <div className="mx-auto max-w-[1500px] px-5 sm:px-8">
        <div className="rounded-3xl border border-white/[0.08] bg-[#0c0d12]/85 p-7 text-center sm:p-10">
          <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-4 py-1.5 text-[10px] font-medium uppercase tracking-[0.2em] text-amber-300">
            <Building2 className="h-3.5 w-3.5" />
            B2B-направление
          </span>
          <h1 className="mt-5 text-balance text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
            Решения для <span className="gold-text">бизнеса</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-[15px] leading-relaxed text-zinc-400">
            Работаем в часовом поясе Благовещенска и ДФО, а также по всей России — по B2B-договору и ЭДО.
          </p>
        </div>

        <div className="mt-6 grid gap-5 lg:grid-cols-3">
          {BUSINESS_CARDS.map(({ Icon, title, points }) => (
            <article key={title} className="flex flex-col rounded-3xl border border-white/[0.08] bg-[#0c0d12]/85 p-7">
              <div className="grid h-14 w-14 place-items-center rounded-2xl border border-amber-400/30 bg-amber-400/10 text-amber-400">
                <Icon className="h-7 w-7" />
              </div>
              <h2 className="mt-6 text-xl font-semibold leading-snug text-white">{title}</h2>
              <ul className="mt-6 flex-1 space-y-3.5">
                {points.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-[13.5px] leading-relaxed text-zinc-300">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => onNavigate('calculator')}
                className="mt-7 inline-flex items-center gap-2 text-sm font-medium text-amber-400 transition hover:text-amber-300"
              >
                Рассчитать под задачу
                <ArrowRight className="h-4 w-4" />
              </button>
            </article>
          ))}
        </div>

        <div className="mt-6 rounded-3xl border border-white/[0.08] bg-[#0c0d12]/85 p-7 sm:p-9">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <h2 className="text-2xl font-bold text-white sm:text-3xl">Технические стандарты и документооборот</h2>
            <div className="text-[11px] uppercase tracking-[0.2em] text-zinc-500">Archicad · DWG · Дом.РФ · ЭДО</div>
          </div>
          <div className="mt-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {STANDARDS.map(({ Icon, title, text }) => (
              <div key={title} className="rounded-2xl border border-white/10 bg-[#08090c]/70 p-5">
                <Icon className="h-5 w-5 text-amber-400" />
                <div className="mt-3.5 text-[15px] font-semibold text-white">{title}</div>
                <p className="mt-2 text-[12.5px] leading-relaxed text-zinc-400">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Этапы работы                                                       */
/* ------------------------------------------------------------------ */

export function ProcessPage({ onNavigate }) {
  return (
    <section className="py-10 sm:py-14">
      <div className="mx-auto max-w-[1500px] px-5 sm:px-8">
        <div className="rounded-3xl border border-white/[0.08] bg-[#0c0d12]/85 p-7 text-center sm:p-10">
          <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-4 py-1.5 text-[10px] font-medium uppercase tracking-[0.2em] text-amber-300">
            Регламент студии
          </span>
          <h1 className="mt-5 text-balance text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
            Как строится работа над проектом
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-[15px] leading-relaxed text-zinc-400">
            От исходных чертежей Archicad и DWG до сдачи финальных 4K / 8K рендеров и закрывающих документов.
          </p>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {STEPS.map((item) => (
            <div
              key={item.step}
              className="group relative overflow-hidden rounded-3xl border border-white/[0.08] bg-[#0c0d12]/85 p-7 transition hover:border-amber-400/40"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="inline-block rounded-lg border border-amber-400/30 bg-amber-400/10 px-3 py-1 text-[11px] font-bold tracking-[0.08em] text-amber-300">
                    {item.step} · {item.when}
                  </div>
                  <h2 className="mt-4 text-xl font-bold leading-snug text-white">{item.title}</h2>
                </div>
                <span className="text-5xl font-bold leading-none text-white/[0.05] transition group-hover:text-amber-400/10">
                  {item.step}
                </span>
              </div>
              <p className="mt-3 text-[13.5px] leading-relaxed text-zinc-400">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 flex flex-col items-start gap-4 rounded-3xl border border-amber-400/20 bg-amber-400/[0.06] p-7 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="text-lg font-semibold text-white">Сроки фиксируются в договоре</div>
            <p className="mt-1 text-sm text-zinc-400">Стандартный кейс — 7 рабочих дней. Срочные задачи обсуждаем отдельно.</p>
          </div>
          <PrimaryButton onClick={() => onNavigate('calculator')} className="shrink-0">
            Рассчитать смету
            <ArrowRight className="h-4 w-4" />
          </PrimaryButton>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Калькулятор                                                        */
/* ------------------------------------------------------------------ */

export function CalculatorPage() {
  const [objectId, setObjectId] = useState(OBJECT_TYPES[0].id);
  const [views, setViews] = useState(6);
  const [withVideo, setWithVideo] = useState(false);
  const [copied, setCopied] = useState(false);

  const object = OBJECT_TYPES.find((item) => item.id === objectId) ?? OBJECT_TYPES[0];
  const renderCost = object.perView * views;
  const videoCost = withVideo ? VIDEO_PRICE : 0;
  const total = object.base + renderCost + videoCost;
  const deadline = withVideo ? '10–14 рабочих дней' : views >= 8 ? '10–12 рабочих дней' : '7 рабочих дней';

  const summary = useMemo(
    () =>
      [
        'Заявка · ГРАДФОКУС',
        `Объект: ${object.label}`,
        `Ракурсов: ${views}`,
        `Видеооблёт 4K: ${withVideo ? 'да' : 'нет'}`,
        `Ориентировочная стоимость: ${rub(total)}`,
        `Срок: ${deadline}`,
        `Контакт студии: ${PHONE_DISPLAY}`,
      ].join('\n'),
    [object.label, views, withVideo, total, deadline],
  );

  const handleSend = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(summary);
      } else {
        const area = document.createElement('textarea');
        area.value = summary;
        area.style.position = 'fixed';
        area.style.opacity = '0';
        document.body.appendChild(area);
        area.select();
        document.execCommand('copy');
        document.body.removeChild(area);
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 4000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section className="py-10 sm:py-14">
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <div className="rounded-3xl border border-white/[0.08] bg-[#0c0d12]/90 p-6 sm:p-9">
          <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.22em] text-amber-400">
            <Calculator className="h-4 w-4" />
            Онлайн-калькулятор сметы
          </div>
          <h1 className="mt-3 text-3xl font-bold text-white sm:text-4xl">Рассчитайте бюджет проекта</h1>
          <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
            Ориентировочная стоимость по типовому объёму. Точную смету присылаем после просмотра чертежей.
          </p>

          <div className="mt-7">
            <div className="text-[11px] uppercase tracking-[0.18em] text-zinc-500">Тип объекта</div>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {OBJECT_TYPES.map((item) => {
                const isActive = item.id === objectId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setObjectId(item.id)}
                    aria-pressed={isActive}
                    className={`rounded-2xl border p-4 text-left transition ${
                      isActive
                        ? 'border-amber-400/70 bg-amber-400/[0.10]'
                        : 'border-white/10 bg-[#08090c]/70 hover:border-white/25'
                    }`}
                  >
                    <div className={`text-sm font-semibold ${isActive ? 'text-amber-300' : 'text-white'}`}>{item.label}</div>
                    <div className="mt-1 text-[12px] leading-snug text-zinc-500">{item.hint}</div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-7">
            <div className="flex items-end justify-between gap-4">
              <div className="text-[11px] uppercase tracking-[0.18em] text-zinc-500">Количество ракурсов</div>
              <div className="text-sm font-bold text-amber-300">{views} шт.</div>
            </div>
            <input
              type="range"
              min="2"
              max="16"
              step="1"
              value={views}
              onChange={(event) => setViews(Number(event.target.value))}
              aria-label="Количество ракурсов"
              className="mt-3 h-1.5 w-full cursor-pointer appearance-none rounded-full bg-white/10 accent-amber-400"
              style={{
                backgroundImage: `linear-gradient(to right, rgb(251 191 36) 0%, rgb(251 191 36) ${
                  ((views - 2) / 14) * 100
                }%, rgba(255,255,255,0.10) ${((views - 2) / 14) * 100}%, rgba(255,255,255,0.10) 100%)`,
              }}
            />
            <div className="mt-2 flex justify-between text-[11px] text-zinc-600">
              <span>2</span>
              <span>16</span>
            </div>
          </div>

          <label className="mt-6 flex cursor-pointer items-center gap-3 rounded-2xl border border-white/10 bg-[#08090c]/70 p-4 transition hover:border-white/20">
            <input
              type="checkbox"
              checked={withVideo}
              onChange={(event) => setWithVideo(event.target.checked)}
              className="h-5 w-5 shrink-0 cursor-pointer accent-amber-400"
            />
            <span className="flex-1 text-sm text-zinc-200">
              Добавить 3D / AI-видеооблёт 4K
              <span className="ml-2 whitespace-nowrap text-amber-400/90">+ {rub(VIDEO_PRICE)}</span>
            </span>
            <Video className="h-5 w-5 shrink-0 text-amber-400/70" />
          </label>

          <div className="mt-7 rounded-2xl border border-amber-400/25 bg-[#08090c]/80 p-5 sm:p-6">
            <div className="space-y-2.5 text-[13px]">
              <div className="flex items-center justify-between gap-4 text-zinc-400">
                <span>Моделирование и сцена · {object.label}</span>
                <span className="whitespace-nowrap text-zinc-200">{rub(object.base)}</span>
              </div>
              <div className="flex items-center justify-between gap-4 text-zinc-400">
                <span>
                  Ракурсы · {views} × {rub(object.perView)}
                </span>
                <span className="whitespace-nowrap text-zinc-200">{rub(renderCost)}</span>
              </div>
              <div className="flex items-center justify-between gap-4 text-zinc-400">
                <span>Видеооблёт 4K</span>
                <span className="whitespace-nowrap text-zinc-200">{withVideo ? rub(videoCost) : '—'}</span>
              </div>
            </div>

            <div className="mt-4 flex flex-col gap-3 border-t border-white/10 pt-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <div className="text-[10px] uppercase tracking-[0.18em] text-zinc-500">Ориентировочная стоимость</div>
                <div className="mt-1 text-3xl font-bold text-amber-300 sm:text-[34px]">{rub(total)}</div>
                <div className="mt-1 text-[12px] text-zinc-500">Срок: {deadline}</div>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 text-[11px] leading-snug text-zinc-400">
                НДС не облагается · B2B-договор · ЭДО
              </div>
            </div>

            <a
              href={`${TELEGRAM_URL}?text=${encodeURIComponent(summary)}`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleSend}
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-amber-400 px-6 py-3.5 text-sm font-semibold text-[#0a0a0c] shadow-[0_14px_40px_-16px_rgba(251,191,36,0.75)] transition hover:bg-amber-300"
            >
              <Send className="h-4 w-4" />
              Отправить заявку в Telegram
            </a>
            <div className="mt-2.5 flex items-center justify-center gap-1.5 text-[11.5px] text-zinc-500">
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                  <span className="text-emerald-400/90">Смета скопирована — вставьте её в чат @apex_vision_studio</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>Смета автоматически копируется и открывается чат @apex_vision_studio</span>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Футер                                                              */
/* ------------------------------------------------------------------ */

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t border-white/[0.08] bg-[#06070a]/80 backdrop-blur">
      <div className="mx-auto max-w-[1720px] px-5 py-6 sm:px-8 sm:py-7">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
          <div className="flex items-center gap-3">
            <img
              src="/renders/logo.jpg"
              alt="Логотип студии ГРАДФОКУС"
              className="h-11 w-11 shrink-0 rounded-xl object-cover ring-1 ring-white/15"
            />
            <div>
              <div className="text-[15px] font-semibold tracking-[0.2em] text-white">ГРАДФОКУС</div>
              <div className="mt-0.5 text-[10px] uppercase tracking-[0.14em] text-amber-400">
                Архитектурная 3D-визуализация
              </div>
            </div>
          </div>

          <div className="lg:shrink-0 lg:text-right">
            <div className="text-[10px] uppercase tracking-[0.22em] text-amber-400 lg:pr-1">Контакты</div>
            <div className="mt-3 flex flex-col gap-2.5 text-[13.5px] sm:flex-row sm:flex-wrap sm:items-center lg:flex-nowrap lg:justify-end lg:gap-6">
              <a href={PHONE_HREF} className="flex items-center gap-2.5 whitespace-nowrap text-zinc-200 transition hover:text-amber-300">
                <Phone className="h-4 w-4 shrink-0 text-amber-400" />
                {PHONE_DISPLAY}
              </a>
              <a
                href={TELEGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 whitespace-nowrap text-zinc-200 transition hover:text-amber-300"
              >
                <Send className="h-4 w-4 shrink-0 text-amber-400" />
                Telegram @apex_vision_studio
              </a>
              <a
                href={`mailto:${EMAIL}`}
                className="flex items-center gap-2.5 whitespace-nowrap text-zinc-200 transition hover:text-amber-300"
              >
                <Mail className="h-4 w-4 shrink-0 text-amber-400" />
                {EMAIL}
              </a>
            </div>
          </div>
        </div>

        <div className="mt-5 flex flex-col gap-2 border-t border-white/[0.08] pt-4 text-[12px] text-zinc-300 sm:flex-row sm:items-center sm:justify-between">
          <div>© {year} ГРАДФОКУС · Архитектурная 3D-визуализация</div>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5">
            <span>Благовещенск, ДФО, РФ</span>
            <span>Рендеры 4K / 8K</span>
            <span>B2B · ЭДО</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ------------------------------------------------------------------ */
/*  Приложение                                                         */
/* ------------------------------------------------------------------ */

export default function App() {
  const [page, setPage] = useState('home');
  const [activeCaseId, setActiveCaseId] = useState(null);

  const activeCase = useMemo(
    () => CASES.find((item) => item.id === activeCaseId && item.ready) ?? null,
    [activeCaseId],
  );

  const navigate = (id) => {
    if (id === 'portfolio') setActiveCaseId(null);
    setPage(id);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const openCase = (id) => {
    setActiveCaseId(id);
    setPage('portfolio');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const closeCase = () => {
    setActiveCaseId(null);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  return (
    <div className="relative flex min-h-screen flex-col bg-[#08090c] text-zinc-200">
      <Backdrop />
      <div className="relative z-10 flex min-h-screen flex-col">
        <Header page={page} onNavigate={navigate} />

        <main className="flex-1">
          {page === 'home' && <HomePage onNavigate={navigate} />}
          {page === 'portfolio' && (
            <PortfolioPage activeCase={activeCase} onOpenCase={openCase} onCloseCase={closeCase} />
          )}
          {page === 'video' && <VideoPage onNavigate={navigate} />}
          {page === 'services' && <ServicesPage onNavigate={navigate} />}
          {page === 'business' && <BusinessPage onNavigate={navigate} />}
          {page === 'process' && <ProcessPage onNavigate={navigate} />}
          {page === 'calculator' && <CalculatorPage />}
        </main>

        <Footer />
      </div>
    </div>
  );
}
