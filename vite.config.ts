/// <reference types="vitest/config" />
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { VitePWA } from 'vite-plugin-pwa'
import { defineConfig } from 'vite'

export default defineConfig({
  base: './',
  plugins: [
    react(), tailwindcss(),
    // Installable app that keeps working offline after the first visit (AI generation still needs internet).
    VitePWA({
      registerType: 'autoUpdate',
      manifest: {
        name: 'ATSS AI Academic Engine', short_name: 'ATSS Engine', description: 'Lesson plans, diary, worksheets and exams for Al-Tarbiyyah School System',
        theme_color: '#111111', background_color: '#ffffff', display: 'standalone', start_url: './', scope: './',
        icons: [{ src: 'icon-192.png', sizes: '192x192', type: 'image/png' }, { src: 'icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' }],
      },
      workbox: { globPatterns: ['**/*.{js,css,html,jpg,png,woff,woff2}'], maximumFileSizeToCacheInBytes: 6 * 1024 * 1024, navigateFallback: 'index.html' },
    }),
  ],
  test: { environment: 'jsdom', setupFiles: ['./src/test/setup.ts'], globals: true },
})
