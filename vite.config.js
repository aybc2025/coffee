import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import { VitePWA } from 'vite-plugin-pwa';
import { BASE } from './src/config/constants.js';

const CSP = [
  "default-src 'none'", "script-src 'self'", "style-src 'self'", "font-src 'self'", "img-src 'self'",
  "connect-src 'self'", "manifest-src 'self'", "worker-src 'self'", "base-uri 'none'", "form-action 'none'",
].join('; ');

// Only in builds: the dev server needs inline scripts.
const contentSecurityPolicy = {
  name: 'content-security-policy',
  apply: 'build',
  transformIndexHtml: () => [
    { tag: 'meta', attrs: { 'http-equiv': 'Content-Security-Policy', content: CSP }, injectTo: 'head-prepend' },
  ],
};

export default defineConfig({
  base: BASE,
  build: { assetsInlineLimit: 0 },
  plugins: [
    react(),
    contentSecurityPolicy,
    VitePWA({
      registerType: 'prompt',
      injectRegister: null,
      includeAssets: ['icons/favicon-32.png', 'icons/apple-touch-icon.png'],
      workbox: { cacheId: 'coffee', globPatterns: ['**/*.{js,css,html,woff2,png,svg,mp3}'], cleanupOutdatedCaches: true },
      manifest: {
        id: `${BASE}app`, // Must differ from start_url. See README, "Installing".
        start_url: BASE,
        scope: BASE,
        name: 'משמרת בוקר',
        short_name: 'משמרת בוקר',
        description: 'משחק קפה נגד השעון',
        lang: 'he',
        dir: 'rtl',
        display: 'standalone',
        orientation: 'portrait',
        theme_color: '#4c2f1c',
        background_color: '#6f4d33',
        icons: [
          { src: 'icons/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
          { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
          { src: 'icons/icon-512-maskable.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
    }),
  ],
});
