import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    host: '127.0.0.1',
    port: 5173,
    open: false,
    watch: {
      // Windows иногда блокирует файлы в public/media (открыты в другой программе),
      // и chokidar падает с EBUSY, унося за собой dev-сервер. Опрос через stat
      // не держит хэндлы и не падает на заблокированных файлах.
      usePolling: true,
      interval: 500,
    },
  },
})
