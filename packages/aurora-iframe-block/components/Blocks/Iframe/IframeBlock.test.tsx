import { fireEvent, render, screen } from '@testing-library/react';
import type { BlockEditProps, BlockViewProps } from '@plone/types';
import config from '@plone/registry';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { afterEach, describe, expect, it, vi } from 'vitest';
import IframeBlockEdit from './IframeBlockEdit';
import IframeBlockView from './IframeBlockView';

const SRC = 'https://www.example.org/embed';

const setValidUrls = (urls: string[]) => {
  (
    config.blocks.blocksConfig.iframe as unknown as { validUrls: string[] }
  ).validUrls = urls;
};

afterEach(() => setValidUrls([]));

describe('IframeBlockView', () => {
  const view = (data: Record<string, unknown>) =>
    render(<IframeBlockView {...({ data } as unknown as BlockViewProps)} />);

  it('renders nothing without a URL', () => {
    expect(view({}).container.innerHTML).toBe('');
  });

  it('embeds the page, with the caption and the credit of Volto content', () => {
    const { container } = view({
      src: SRC,
      title: 'Example',
      credit: { data: '<p>Example.org</p>' },
      width: 'center',
    });
    expect(screen.getByTitle('Example')).toHaveAttribute('src', SRC);
    expect(container.querySelector('.iframe-block')).toHaveStyle({
      maxWidth: '620px',
    });
    expect(container.querySelector('.iframe-block__credit')).toHaveTextContent(
      'Credit:Example.org',
    );
  });

  it('renders nothing for a URL that the configuration does not allow', () => {
    setValidUrls(['https://www.example.com/embed']);
    expect(view({ src: SRC, title: 'Example' }).container.innerHTML).toBe('');
  });
});

describe('IframeBlockEdit', () => {
  const edit = (data: Record<string, unknown>) => {
    const onChangeBlock = vi.fn();
    const result = render(
      <IframeBlockEdit
        {...({
          block: 'b',
          data,
          onChangeBlock,
        } as unknown as BlockEditProps)}
      />,
    );
    return { ...result, onChangeBlock };
  };

  it('saves the URL that the editor enters', () => {
    const { onChangeBlock } = edit({ '@type': 'iframe' });
    const input = screen.getByLabelText('URL of the page to embed');
    fireEvent.change(input, { target: { value: ` ${SRC} ` } });
    fireEvent.keyDown(input, { key: 'Enter' });
    expect(onChangeBlock).toHaveBeenCalledWith('b', {
      '@type': 'iframe',
      src: SRC,
    });
  });

  it('refuses a URL that the configuration does not allow', () => {
    setValidUrls(['https://www.example.com/embed']);
    const { onChangeBlock } = edit({});
    fireEvent.change(screen.getByLabelText('URL of the page to embed'), {
      target: { value: SRC },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Embed' }));
    expect(onChangeBlock).not.toHaveBeenCalled();
    expect(screen.getByRole('alert')).toHaveTextContent(
      'This URL is not allowed.',
    );
  });

  it('covers the frame, so that a click selects the block', () => {
    const { container } = edit({ src: SRC, title: 'Example' });
    expect(screen.getByTitle('Example')).toBeInTheDocument();
    expect(container.querySelector('.block-iframe__overlay')).toHaveAttribute(
      'aria-hidden',
      'true',
    );
  });

  it('keeps the height of the settings in the editor', () => {
    edit({
      src: SRC,
      title: 'Example',
      height: '300',
      preserveAspectRatio: true,
      calculatedAspectRatio: 2,
    });
    expect(screen.getByTitle('Example')).toHaveAttribute('height', '300');
  });
});

describe('docs.block.md', () => {
  it('documents the Plone block', () => {
    const docs = readFileSync(path.join(__dirname, 'docs.block.md'), 'utf-8');
    expect(docs).toMatch(/^---\nblock: iframe\n/);
    expect(docs).toContain('### Fields');
    expect(docs).toContain('"@type": "iframe"');
  });
});
