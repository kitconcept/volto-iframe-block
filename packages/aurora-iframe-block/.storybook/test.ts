/**
 * The one module the stories import Storybook's test helpers from.
 *
 * A play function takes `canvas` and `userEvent` from its context, and only
 * imports `expect` and `fn`, and `waitFor` for what happens after the story
 * renders, from here. Storybook moved its test helpers between major
 * versions (`@storybook/jest` and `@storybook/testing-library` in 7,
 * `@storybook/test` in 8, `storybook/test` from 9): when it moves them again,
 * this file changes, and the stories don't. ESLint forbids importing them
 * anywhere else in a story.
 */
// Import, then export: Storybook replaces `storybook/test` imports with the
// preview's own copy of the module, and its rewrite breaks on a re-export
// (`export … from`).
import { expect, fn, waitFor } from 'storybook/test';

export { expect, fn, waitFor };
