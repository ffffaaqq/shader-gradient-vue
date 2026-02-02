import { defineConfig } from 'vite'
import { resolve } from 'path'
import veauryVitePlugins from 'veaury/vite/index.js'
import dts from 'vite-plugin-dts'

export default defineConfig({
  plugins: [
    veauryVitePlugins({
      type: 'vue',
    }),
    dts({
      include: ['src/index.ts', 'src/*.vue'],
      outDir: 'dist',
    }),
  ],
  build: {
    lib: {
      entry: resolve(__dirname, 'src/index.ts'),
      name: 'ShaderGradientVue',
      fileName: 'shader-gradient-vue',
    },
    rollupOptions: {
      external: ['vue'],
      output: {
        globals: {
          vue: 'Vue',
        },
      },
    },
  },
})
