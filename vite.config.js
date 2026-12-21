import { defineConfig } from 'vite'
import { svelte } from '@sveltejs/vite-plugin-svelte'

export default defineConfig({
  plugins: [svelte()],
  optimizeDeps: { exclude: ['@visuallyjs/browser-ui-svelte'] },
  build: { chunkSizeWarningLimit: 1500 }
})
