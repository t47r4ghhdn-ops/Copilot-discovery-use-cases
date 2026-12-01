import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'
import { viteSingleFile } from 'vite-plugin-singlefile'

// `vite build --mode share` produces one self-contained HTML file for easy sharing.
export default defineConfig(({ mode, command }) => {
  const env = { ...loadEnv(mode, process.cwd()), ...process.env }
  if (command === 'build' && mode !== 'share') {
    const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i
    if (!uuid.test(env.VITE_ENTRA_CLIENT_ID ?? '') || !uuid.test(env.VITE_ENTRA_TENANT_ID ?? '')) {
      throw new Error('Hosted builds require valid VITE_ENTRA_CLIENT_ID and VITE_ENTRA_TENANT_ID. Use build:share for an offline build.')
    }
  }
  return {
  plugins: mode === 'share' ? [react(), viteSingleFile()] : [react()],
  build: mode === 'share' ? { outDir: 'share', emptyOutDir: true, copyPublicDir: false } : undefined,
  }
})
