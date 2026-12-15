import { render } from '@testing-library/react';
import { axe } from 'jest-axe';
import type { BlockEditProps, BlockViewProps } from '@plone/types';
import { describe, expect, it, vi } from 'vitest';
import IframeBlockEdit from './components/Blocks/Iframe/IframeBlockEdit';
import IframeBlockView from './components/Blocks/Iframe/IframeBlockView';

const data = {
  src: 'https://www.example.org/embed',
  title: 'Example',
  description: 'A description',
  credit: { data: '<p>Example.org</p>' },
};

describe('accessibility', () => {
  it('names the published frame', async () => {
    const { container } = render(
      <IframeBlockView {...({ data } as unknown as BlockViewProps)} />,
    );
    expect((await axe(container, { iframes: false })).violations).toEqual([]);
  });

  it.each([
    ['without a URL', {}],
    ['with a URL', data],
  ])('labels the editor %s', async (_name, blockData) => {
    const { container } = render(
      <IframeBlockEdit
        {...({
          block: 'b',
          data: blockData,
          onChangeBlock: vi.fn(),
        } as unknown as BlockEditProps)}
      />,
    );
    expect((await axe(container, { iframes: false })).violations).toEqual([]);
  });
});
