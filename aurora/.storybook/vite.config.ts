import { fileURLToPath } from 'node:url';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite';

const core = (path: string) =>
  fileURLToPath(
    new URL(`../../packages/iframe-block-core/${path}`, import.meta.url),
  );

const ADDON = '@kitconcept/aurora-iframe-block';

/**
 * The Plone packages that the add-on's stories load, through the add-on: the
 * app doesn't depend on them. They ship their source, which Vite compiles
 * with the stories instead of pre-bundling it, so their own dependencies are
 * only pre-bundled when they're listed, as Plone Aurora's Vite plugin lists
 * them in the app. Otherwise Vite serves the CommonJS among them as it is,
 * and the stories fail to load.
 */
const PLONE_DEPS = [
  '@plone/registry',
  '@plone/icons > @react-aria/utils',
  '@plone/icons > @react-spectrum/utils',
  '@plone/icons > clsx',
].map((entry) => `${ADDON} > ${entry}`);

/**
 * The Vite configuration of the Storybook, instead of the app's
 * `vite.config.ts`: the app's plugins build a React Router app, which a
 * Storybook isn't.
 */
export default defineConfig({
  plugins: [tailwindcss()],
  optimizeDeps: {
    include: PLONE_DEPS,
  },
  resolve: {
    alias: [
      // The core's stories import its source, so the Aurora add-on's stories
      // do too, instead of its build: one copy of the core in the Storybook,
      // which reloads when the core changes, without building it.
      {
        find: /^@kitconcept\/iframe-block-core$/,
        replacement: core('src/index.ts'),
      },
      {
        find: /^@kitconcept\/iframe-block-core\/styles\.css$/,
        replacement: core('src/styles.css'),
      },
    ],
    // Resolve these from this app, wherever the importing file is. The
    // packages in `../packages` don't install Storybook: this app does, and
    // its Storybook builds their stories and guides. And
    // `../packages/iframe-block-core` is shared with the Volto app, so its
    // `node_modules` holds the React of the last app installed: always use
    // the React of this app, as the app's `vite.config.ts` does.
    dedupe: ['react', 'react-dom', 'storybook', '@storybook/addon-docs'],
  },
});
