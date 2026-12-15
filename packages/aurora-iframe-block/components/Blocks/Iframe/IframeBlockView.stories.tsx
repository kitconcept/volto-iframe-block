import type { Meta, StoryObj } from '@storybook/react-vite';
import type { JSX } from 'react';
import type { IframeBlockFields } from '@kitconcept/iframe-block-core';
import {
  MAP_OF_BONN,
  MAP_OF_BRASILIA,
  VALID_URLS,
  withBlock,
  withValidUrls,
} from '../../../.storybook/fixtures';
import { expect } from '../../../.storybook/test';
import IframeBlockView from './IframeBlockView';

type Data = IframeBlockFields & {
  '@type'?: string;
  styles?: { blockWidth?: string };
};

// Aurora passes more props, which the view doesn't read.
const View = IframeBlockView as unknown as (props: {
  data: Data;
}) => JSX.Element;

/**
 * The iFrame block on a page: an external page in a frame, with its caption.
 * The stories have the names and the data of the Volto add-on's.
 */
const meta = {
  title: 'Public/Blocks/Iframe',
  component: View,
  decorators: [withValidUrls, withBlock],
  parameters: { layout: 'fullscreen' },
  tags: ['autodocs'],
  args: {
    data: {
      '@type': 'iframe',
      ...MAP_OF_BONN,
      styles: { blockWidth: 'layout' },
    },
  },
} satisfies Meta<typeof View>;

export default meta;
type Story = StoryObj<typeof meta>;

const withData = (data: Data) => ({ data: { ...meta.args.data, ...data } });

export const Default: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByTitle('Map of Bonn')).toBeVisible();
    await expect(canvas.getByText(/Credit/)).toBeVisible();
    await expect(
      canvas.getByRole('link', { name: 'OpenStreetMap' }),
    ).toBeVisible();
  },
};

export const CenterWidth: Story = { args: withData({ width: 'center' }) };

export const FullWidth: Story = {
  args: withData({ width: 'full', styles: { blockWidth: 'full' } }),
};

export const CustomHeight: Story = { args: withData({ height: '250' }) };

export const KeepsAspectRatio: Story = {
  args: withData(MAP_OF_BRASILIA),
};

export const TitleOnly: Story = {
  args: {
    data: {
      '@type': 'iframe',
      src: MAP_OF_BONN.src,
      title: MAP_OF_BONN.title,
      height: '450',
      styles: { blockWidth: 'layout' },
    },
  },
};

/** The maps are in `validUrls`: the block shows them. */
export const AllowedUrl: Story = {
  parameters: { validUrls: VALID_URLS },
  play: async ({ canvas }) => {
    await expect(canvas.getByTitle('Map of Bonn')).toBeVisible();
  },
};
