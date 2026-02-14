import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import { resolve } from 'path'

export default defineConfig({
  plugins: [
    tailwindcss(),
  ],
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        practiCa_7: resolve(__dirname, 'pages/practiCa_7.html'),
        contact: resolve(__dirname, 'pages/contact.html'),
        
        /*javascrip*/
        estructuras: resolve(__dirname, 'pages/estructuras.html'),

      }
    }
  }
})