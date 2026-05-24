import { defineConfig } from 'vite'//viteはアプリを動かすためのエンジン
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
//pluginsはViteの機能を拡張するためのもの。今回はReactとTailwind CSSを使う.
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),  // ← これを追加
  ],
})

