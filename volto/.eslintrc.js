const fs = require('fs');
const projectRootPath = __dirname;
const { AddonRegistry } = require('@plone/registry/addon-registry');

let coreLocation;
if (fs.existsSync(`${projectRootPath}/core`))
  coreLocation = `${projectRootPath}/core`;
else if (fs.existsSync(`${projectRootPath}/../../core`))
  coreLocation = `${projectRootPath}/../../core`;

const { registry } = AddonRegistry.init(`${coreLocation}/packages/volto`);

// Extends ESlint configuration for adding the aliases to `src` directories in Volto addons
const addonAliases = Object.keys(registry.packages).map((o) => [
  o,
  registry.packages[o].modulePath,
]);

// Volto's barrel files, which pull in all of Volto: import the modules
// directly.
const BARREL_FILES = [
  '@plone/volto/components',
  '@plone/volto/helpers',
  '@plone/volto/actions',
].map((name) => ({
  name,
  message:
    'Importing from barrel files is not allowed. Please use direct imports of the modules instead.',
}));

// Storybook's and Testing Library's test helpers, which moved between
// Storybook versions.
const STORYBOOK_TEST_HELPERS = [
  'storybook/test',
  '@storybook/test',
  '@storybook/jest',
  '@storybook/testing-library',
  '@testing-library/dom',
  '@testing-library/react',
  '@testing-library/user-event',
].map((name) => ({
  name,
  message:
    "Import `expect` and `fn` from the package's `.storybook/test` module, and take `canvas` and `userEvent` from the play function's context.",
}));

module.exports = {
  extends: `${coreLocation}/packages/volto/.eslintrc`,
  rules: {
    'import/no-unresolved': 1,
    'import/named': 'error',
    'react/jsx-filename-extension': [1, { extensions: ['.tsx', '.jsx'] }],
    'no-restricted-imports': ['error', ...BARREL_FILES],
    'react/jsx-key': [2, { checkFragmentShorthand: true }],
  },
  overrides: [
    {
      // Stories import Storybook's test helpers from their package's
      // `.storybook/test` module only, so their play functions survive a
      // Storybook upgrade: see "Working on this Storybook", in the guides of
      // the Aurora app's Storybook.
      files: ['**/*.stories.@(js|jsx|ts|tsx)'],
      rules: {
        'no-restricted-imports': [
          'error',
          ...BARREL_FILES,
          ...STORYBOOK_TEST_HELPERS,
        ],
      },
    },
  ],
  settings: {
    'import/resolver': {
      alias: {
        map: [
          ['@plone/volto', `${coreLocation}/packages/volto/src`],
          ['@plone/volto-slate', `${coreLocation}/packages/volto-slate/src`],
          ['@plone/registry', `${coreLocation}/packages/registry/src`],
          [
            '@kitconcept/iframe-block-core',
            `${projectRootPath}/../packages/iframe-block-core/src`,
          ],
          [
            '@kitconcept/volto-iframe-block',
            `${projectRootPath}/../packages/volto-iframe-block/src`,
          ],
          ...addonAliases,
        ],
        extensions: ['.js', '.jsx', '.ts', '.tsx', '.json'],
      },
    },
  },
};
