import { defineConfig } from 'vite';
import tsconfigPaths from 'vite-tsconfig-paths';
import path from 'path';

// https://vitejs.dev/config/
export default defineConfig({
  resolve: {
    alias: {
      '@': path.resolve('src/*'),
      '@components/*': path.resolve('src/components/*'),
      '@assets/*': path.resolve('src/assets/*'),
      '@services/*': path.resolve('src/services/*'),
      '@utils/*': path.resolve('src/utility/*'),
      '@hooks/*': path.resolve('src/hooks/*'),
      '@store/*': path.resolve('src/store/*'),
      '@api/*': path.resolve('src/api/*'),
      '@src/*': path.resolve('src/*'),
    },
  },
  plugins: [tsconfigPaths()],
  server: {
    host: true,
    port: 5173,
    proxy: {
      '/foo': 'http://localhost:5173',
      '/api': {
        target: 'http://10.242.107.104',
        changeOrigin: true,
        secure: false,
        // ws: true,
      },
    },
  },
  preview: {
    host: true,
    port: 5173,
  },
});
