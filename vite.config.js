import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { createHtmlPlugin } from 'vite-plugin-html'
import path from 'path'
import { fileURLToPath } from 'url'

// Fix __dirname in ES Modules
const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

export default defineConfig({
  plugins: [
    react(),
    createHtmlPlugin({
      inject: {
        data: {
          title: 'HunterDigital.tv - Music Distribution & Digital Media Services',
          description:
            'Professional music distribution, digital marketing, and media services for artists worldwide.',
          keywords:
            'music distribution, digital media, artist services, music marketing, streaming platforms',
          ogImage: '/images/og-image.jpg',
        },
      },
    }),
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['lucide-react'], // external libs split
        },
      },
    },
  },
  server: {
    port: 3000,
    open: true,
  },
})
