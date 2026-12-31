import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');

  return {
    plugins: [react()],
    base: '/',
    build: {
      outDir: 'dist',
      assetsDir: 'assets',
      sourcemap: false,
      rollupOptions: {
        output: {
          manualChunks: undefined,
        },
      },
    },
    server: {
      port: 5173,
      proxy: {
        '/barecks-api': {
          target: 'http://localhost',
          changeOrigin: true,
          rewrite: (path) =>
            path.replace(
              /^\/barecks-api/,
              '/barecks-php-website/barecks-php-website/barecks-php-backend'
            ),
        },
      },
    },
    preview: {
      port: 4173,
    },
    define: {
      'import.meta.env.VITE_API_URL': JSON.stringify(
        env.VITE_API_URL || process.env.VITE_API_URL || ''
      ),
    },
  };
});