import config from '@plone/registry';
import type { Decorator } from '@storybook/react-vite';
import type { CSSProperties } from 'react';

export * from '../../iframe-block-core/.storybook/fixtures';

/**
 * The widths of Aurora's `width` widget, as the block takes them from the
 * theme: the block's content is at most `--block-width` wide.
 */
const BLOCK_WIDTHS: Record<string, string> = {
  narrow: 'var(--narrow-container-width)',
  default: 'var(--default-container-width)',
  layout: 'var(--layout-container-width)',
  full: '100%',
};

type BlockArgs = {
  data?: { '@type'?: string; styles?: { blockWidth?: string } };
};

/**
 * Renders the story as a block of a page, as Aurora does: in `.app-slot` and
 * `.content-area`, where a theme sets its tokens and the add-on's content
 * styles apply, in the stack of blocks, and in the block's own element, at
 * most as wide as its `blockWidth`. A paragraph follows the block, as on a
 * page.
 */
export const withBlock: Decorator = (Story, { args }) => {
  const data = (args as BlockArgs).data ?? {};
  const blockWidth = data.styles?.blockWidth ?? 'default';
  return (
    <div className="app-slot">
      <div className="content-area">
        <div className="slate-editor">
          <div
            className={`block block-${data['@type'] ?? 'iframe'}`}
            data-style-block-width={blockWidth}
            style={{ '--block-width': BLOCK_WIDTHS[blockWidth] } as CSSProperties}
          >
            <div className="block-inner-container">
              <Story />
            </div>
          </div>
          <p className="slate-p">
            The next block. The frame is at most as wide as the width of the
            iFrame block, and the block at most as wide as its width in
            Aurora.
          </p>
        </div>
      </div>
    </div>
  );
};

/**
 * Sets the block's `validUrls` in the registry for the story, from its
 * `validUrls` parameter: none, any URL, by default.
 */
export const withValidUrls: Decorator = (Story, { parameters }) => {
  const iframe = config.blocks.blocksConfig.iframe as unknown as {
    validUrls: string[];
  };
  iframe.validUrls = (parameters.validUrls as string[] | undefined) ?? [];
  return <Story />;
};
