/// <reference types="vitest" />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tsconfigPaths from 'vite-tsconfig-paths';

export default defineConfig({
  plugins: [react(), tsconfigPaths()],
  server: {
    port: 3000,
    open: true,
  },
  build: {
    // emptyOutDir: true,
    outDir: './build',
    sourcemap: false,
  },
  test: {
    environment: 'jsdom',
    globals: true,
    testTimeout: 50000,
    setupFiles: './src/config/setupTests.ts',
    coverage: {
      provider: 'v8',
      reporter: ['text', 'lcov', 'json', 'clover', 'html'],
      reportsDirectory: './coverage',
      all: true,
      include: ['src/components/**', 'src/pages/**', 'src/utils/**'],
      exclude: [
        '**/type.{ts,tsx}',
        '**/types.{ts,tsx}',
        '**/styles.{ts,tsx}',
        '**/**.test.{ts,tsx}',
        '**/utilsTestes/**',
      ],
    },
  },
});
