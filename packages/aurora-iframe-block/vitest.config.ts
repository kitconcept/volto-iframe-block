import path from 'node:path';
import { defineConfig } from 'vitest/config';

const coreDir = path.resolve(__dirname, '../iframe-block-core');

export default defineConfig({
  resolve: {
    // `iframe-block-core` is shared with the Volto app, and its `node_modules`
    // holds the React of the last app installed. Use the React of this one.
    dedupe: ['react', 'react-dom'],
    alias: {
      // The core is tested from its source, so the tests need no build of it.
      '@kitconcept/iframe-block-core/styles.css': path.join(
        coreDir,
        'src/styles.css',
      ),
      '@kitconcept/iframe-block-core': path.join(coreDir, 'src/index.ts'),
    },
  },
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './setupTesting.ts',
    exclude: ['**/node_modules/**'],
  },
});
