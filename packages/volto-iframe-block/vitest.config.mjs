import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const voltoDir = path.resolve(__dirname, '../../volto/core/packages/volto');

// Stylesheets and icons are imported by the block configuration; the unit
// tests only need their paths, so they are replaced with empty modules.
const assetStub = {
  name: 'asset-stub',
  enforce: 'pre',
  transform(code, id) {
    if (/\.(svg|scss|css)$/.test(id)) {
      return { code: 'export default "";', map: null };
    }
    return null;
  },
};

// Volto's webpack also looks up bare imports (react-intl, react-redux, ...) in
// Volto's own node_modules. pnpm does not expose them to this package, so fall
// back to resolving them from Volto, as webpack does.
const resolveFromVolto = {
  name: 'resolve-from-volto',
  enforce: 'pre',
  async resolveId(source, importer, options) {
    if (
      !importer ||
      source.startsWith('.') ||
      source.startsWith('\0') ||
      path.isAbsolute(source) ||
      importer.startsWith(voltoDir)
    ) {
      return null;
    }
    const resolved = await this.resolve(source, importer, {
      ...options,
      skipSelf: true,
    });
    if (resolved) {
      return resolved;
    }
    return this.resolve(source, path.join(voltoDir, 'package.json'), {
      ...options,
      skipSelf: true,
    });
  },
};

// This package lives in `packages/`, outside the Volto app in `volto/`, so Vite
// finds no workspace above it and serves only this package's files. Allow the
// whole repository: the Volto app (Volto in `volto/core`, `node_modules`) and
// the other packages.
const server = {
  fs: {
    allow: [path.resolve(__dirname, '../..')],
  },
};

export default ({
  plugins: [assetStub, resolveFromVolto],
  server,
  esbuild: {
    jsx: 'automatic',
  },
  resolve: {
    alias: {
      '@plone/volto': path.join(voltoDir, 'src'),
      '@kitconcept/volto-iframe-block': path.resolve(__dirname, 'src'),
      // The core is tested from its source, so the tests need no build of it.
      '@kitconcept/iframe-block-core/styles.css': path.resolve(
        __dirname,
        '../iframe-block-core/src/styles.css',
      ),
      '@kitconcept/iframe-block-core': path.resolve(
        __dirname,
        '../iframe-block-core/src/index.ts',
      ),
    },
  },
  test: {
    globals: true,
    environment: 'node',
    include: ['src/**/*.test.{js,jsx,ts,tsx}'],
  },
});
