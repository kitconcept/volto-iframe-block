import type { Meta, StoryObj } from '@storybook/react-vite';
import type { JSX } from 'react';
import type { IframeBlockFields } from '@kitconcept/iframe-block-core';
import {
  MAP_OF_BONN,
  MAP_OF_BONN_URL,
  MAP_OF_BRASILIA,
  NOT_ALLOWED_URL,
  VALID_URLS,
  withBlock,
  withValidUrls,
} from '../../../.storybook/fixtures';
import { expect, fn, waitFor } from '../../../.storybook/test';
import IframeBlockEdit from './IframeBlockEdit';

type Data = IframeBlockFields & { '@type'?: string };
type Props = {
  block: string;
  data: Data;
  onChangeBlock: (block: string, data: Data) => void;
};

// Aurora passes more props, which the editor doesn't read.
const Edit = IframeBlockEdit as unknown as (props: Props) => JSX.Element;

/**
 * The iFrame block in the page editor. Without a URL, it asks for one, and
 * checks it against the block's `validUrls`. With one, it shows the frame,
 * under a layer that keeps it from taking the clicks that select the block.
 * The other fields are in the block's settings.
 */
const meta = {
  title: 'Edit/Blocks/Iframe',
  component: Edit,
  decorators: [withValidUrls, withBlock],
  parameters: { layout: 'fullscreen' },
  tags: ['autodocs'],
  args: {
    block: 'story-block',
    data: { '@type': 'iframe' },
    onChangeBlock: fn(),
  },
} satisfies Meta<typeof Edit>;

export default meta;
type Story = StoryObj<typeof meta>;

/** A new block asks for the URL of the page to embed. */
export const Empty: Story = {
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole('textbox', { name: 'URL of the page to embed' }),
    ).toBeVisible();
    await expect(canvas.getByRole('button', { name: 'Embed' })).toBeDisabled();
  },
};

/** <kbd>Enter</kbd>, or **Embed**, saves the URL in the block. */
export const EmbedAUrl: Story = {
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.type(
      canvas.getByRole('textbox', { name: 'URL of the page to embed' }),
      MAP_OF_BONN_URL,
    );
    await userEvent.click(canvas.getByRole('button', { name: 'Embed' }));
    await expect(args.onChangeBlock).toHaveBeenCalledWith('story-block', {
      '@type': 'iframe',
      src: MAP_OF_BONN_URL,
    });
  },
};

/** A URL that `validUrls` doesn't allow isn't saved. */
export const NotAllowedUrl: Story = {
  parameters: { validUrls: VALID_URLS },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.type(
      canvas.getByRole('textbox', { name: 'URL of the page to embed' }),
      `${NOT_ALLOWED_URL}{Enter}`,
    );
    await expect(canvas.getByRole('alert')).toHaveTextContent(
      'This URL is not allowed.',
    );
    await expect(args.onChangeBlock).not.toHaveBeenCalled();
  },
};

/** The frame, under the layer that takes its clicks. */
export const WithUrl: Story = {
  args: { data: { '@type': 'iframe', ...MAP_OF_BONN } },
  play: async ({ canvas }) => {
    await expect(canvas.getByTitle('Map of Bonn')).toBeVisible();
  },
};

/**
 * With **Preserve aspect ratio**, the editor measures the frame, and saves
 * its ratio for the published frame.
 */
export const KeepsAspectRatio: Story = {
  args: {
    data: {
      '@type': 'iframe',
      ...MAP_OF_BRASILIA,
      calculatedAspectRatio: undefined,
    },
  },
  play: async ({ args }) => {
    // The editor measures the frame once it is on the page.
    await waitFor(() =>
      expect(args.onChangeBlock).toHaveBeenCalledWith(
        'story-block',
        expect.objectContaining({
          calculatedAspectRatio: expect.any(Number),
        }),
      ),
    );
  },
};

/** A saved URL that `validUrls` no longer allows. */
export const SavedUrlNotAllowed: Story = {
  args: { data: { '@type': 'iframe', ...MAP_OF_BONN, src: NOT_ALLOWED_URL } },
  parameters: { validUrls: VALID_URLS },
  play: async ({ canvas }) => {
    await expect(canvas.getByText('This URL is not allowed.')).toBeVisible();
  },
};
