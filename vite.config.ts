import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// 라이브러리 빌드: dist/index.js + dist/billit-design-system.css (+ 폰트)
export default defineConfig({
  plugins: [react()],
  build: {
    lib: { entry: 'src/index.ts', formats: ['es'], fileName: 'index', cssFileName: 'billit-design-system' },
    rollupOptions: { external: ['react', 'react-dom', 'react/jsx-runtime'] },
  },
})
