import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'
import { brotliCompressSync, constants } from 'node:zlib'
import { localWorkspacePlugin } from './server/vite-api.mjs'
import { literalAdminEnvironment } from './server/environment.mjs'

function precompressBundles() {
  return {
    name: 'precompress-bundles',
    apply: 'build',
    generateBundle: {
      order: 'post',
      handler(_, bundle) {
        for (const output of Object.values(bundle)) {
          if (!/\.(?:js|css)$/.test(output.fileName)) continue
          const source = output.type === 'chunk' ? output.code : output.source
          const bytes = typeof source === 'string' ? Buffer.from(source) : source
          if (bytes.length < 1024) continue
          const compressed = brotliCompressSync(bytes, { params: { [constants.BROTLI_PARAM_QUALITY]: 5 } })
          this.emitFile({ type: 'asset', fileName: `${output.fileName}.br`, source: compressed })
        }
      },
    },
  }
}

// Both local commands start their own public data service. Administrator writes
// remain disabled until the user configures real credentials in .env.
export default defineConfig(({ mode }) => ({
  plugins: [react(), precompressBundles(), localWorkspacePlugin({ ...loadEnv(mode, process.cwd(), ''), ...literalAdminEnvironment(process.cwd(), mode), ...process.env }, process.cwd())],
  build: { manifest: true },
  server: {
    watch: { ignored: ['**/storage/**', '**/.tmp/spoorthi-qa/**'] },
  },
}))
