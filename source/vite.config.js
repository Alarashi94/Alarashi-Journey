import { defineConfig } from 'vite';
import preact from '@preact/preset-vite';
import { VitePWA } from 'vite-plugin-pwa';
import { readFileSync } from 'node:fs';

const pkg = JSON.parse(readFileSync(new URL('./package.json', import.meta.url), 'utf8'));

export default defineConfig({
  define: { __APP_VERSION__: JSON.stringify(pkg.version) },
  base: './', // works at https://<user>.github.io/<repo>/ and at a domain root
  plugins: [
    preact(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.svg', 'apple-touch-icon.png'],
      manifest: {
        name: 'Alarashi Journey', short_name: 'Alarashi', // display names only; start_url/scope (the PWA identity) are unchanged description: 'Track your food. Build your habits. Level up.',
        start_url: './', scope: './', display: 'standalone', orientation: 'portrait',
        background_color: '#17120F', theme_color: '#17120F', categories: ['health', 'food', 'lifestyle'],
        icons: [
          { src: 'icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icon-512.png', sizes: '512x512', type: 'image/png' },
          { src: 'icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' }
        ],
        shortcuts: [
          { name: 'Scan barcode', short_name: 'Scan', url: './#scan', icons: [{ src: 'sc-scan.png', sizes: '96x96', type: 'image/png' }] },
          { name: 'Quick entry', short_name: 'Quick', url: './#quick', icons: [{ src: 'sc-quick.png', sizes: '96x96', type: 'image/png' }] },
          { name: 'Add food', short_name: 'Add', url: './#add', icons: [{ src: 'sc-add.png', sizes: '96x96', type: 'image/png' }] }
        ]
      },
      workbox: { globPatterns: ['**/*.{js,css,html,svg,png,woff2,txt}'], navigateFallback: 'index.html', cleanupOutdatedCaches: true }
    })
  ],
  test: { environment: 'node' }
});
