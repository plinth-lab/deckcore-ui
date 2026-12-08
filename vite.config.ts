import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [vue(), tailwindcss()],
  build: {
    outDir: resolve(__dirname, 'dist'),
    emptyOutDir: true,
    lib: {
      entry: resolve(__dirname, 'src/ui/library.ts'),
      name: 'DeckCoreUI',
      formats: ['es', 'umd'],
      fileName: (format) => (format === 'es' ? 'deckcore-ui.es.js' : 'deckcore-ui.umd.cjs'),
      cssFileName: 'deckcore-ui'
    },
    rollupOptions: {
      external: [
        'vue',
        'reka-ui',
        'lucide-vue-next',
        '@tanstack/vue-virtual',
        'codemirror',
        '@codemirror/state',
        '@codemirror/view',
        '@codemirror/language',
        '@codemirror/lang-sql'
      ],
      output: {
        globals: {
          vue: 'Vue',
          'reka-ui': 'RekaUI',
          'lucide-vue-next': 'LucideVueNext',
          '@tanstack/vue-virtual': 'TanStackVueVirtual'
        }
      }
    }
  }
})
