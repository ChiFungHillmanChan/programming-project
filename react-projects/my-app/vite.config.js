import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // MindMapMaker is imported from ../mind-map-creater, so share one copy of React
  resolve: { dedupe: ['react', 'react-dom'] },
  server: { port: 3000, open: true, fs: { allow: ['..'] } },
  build: { outDir: 'build' },
  test: { environment: 'jsdom', globals: true, setupFiles: './src/setupTests.js' },
});
