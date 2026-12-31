import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'

// The app is served from https://<account>.github.io/gimbal-trainer/
export default defineConfig({
  base: '/gimbal-trainer/',
  plugins: [
    react(),
    VitePWA({
      // "prompt" so an update never reloads the app in the middle of something.
      registerType: 'prompt',
      includeAssets: ['icon.svg'],
      manifest: {
        name: 'Gimbal Trainer',
        short_name: 'Gimbal',
        description: 'Learn the Hohem MT3 Pro with the Canon R5, offline.',
        display: 'standalone',
        orientation: 'portrait',
        background_color: '#f5f0ea',
        theme_color: '#f5f0ea',
        icons: [
          { src: 'icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icon-512.png', sizes: '512x512', type: 'image/png' },
          { src: 'icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,png,webp,woff2,mp4,webm,glb}'],
        maximumFileSizeToCacheInBytes: 12 * 1024 * 1024,
      },
    }),
  ],
})
