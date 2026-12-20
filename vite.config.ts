import { defineConfig } from 'vite'

export default defineConfig({
  // Images and the icon of the prebuilt game.
  publicDir: 'sdk/public',
  resolve: { dedupe: ['three'] },
  server: {
    open: true,
    // Editors can truncate a shader before writing it. Don't cache the empty file.
    watch: { awaitWriteFinish: { stabilityThreshold: 220, pollInterval: 40 } },
  },
})
