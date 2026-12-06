import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import path from 'path'

// https://vitejs.dev/config/
export default defineConfig({
  base: '/',
  plugins: [vue()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  css: {
    preprocessorOptions: {
      scss: {
        api: 'modern-compiler',
        additionalData: (content, filename) => {
          if (filename.includes('/src/styles/')) {
            return content
          }
          return `@use "@/styles/globalVariables" as *;\n${content}`
        },
      },
    },
  },
})
