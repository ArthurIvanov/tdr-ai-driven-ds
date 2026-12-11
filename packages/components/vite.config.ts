import { defineConfig } from 'vite';
import { resolve } from 'node:path';
import dts from 'vite-plugin-dts';

export default defineConfig({
  build: {
    lib: {
      entry: resolve(__dirname, 'src/index.ts'),
      formats: ['es'],
      fileName: 'index',
    },
    rollupOptions: {
      external: [
        'react',
        'react-dom',
        'react/jsx-runtime',
        '@tdr/icons',
        '@tdr/foundation',
        '@tdr/utils',
      ],
      output: {
        assetFileNames: 'assets/[name][extname]',
      },
    },
    cssCodeSplit: true,
    sourcemap: true,
    emptyOutDir: true,
  },
  plugins: [
    dts({
      include: ['src'],
      exclude: ['src/**/*.stories.*', 'src/**/*.test.*'],
      insertTypesEntry: true,
    }),
  ],
});
