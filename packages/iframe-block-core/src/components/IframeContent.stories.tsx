import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  MAP_OF_BONN,
  MAP_OF_BRASILIA,
  OPENSTREETMAP_CREDIT,
} from '../../.storybook/fixtures';
import { expect } from '../../.storybook/test';
import IframeContent from './IframeContent';
import '../styles.css';

/**
 * The published iFrame block, in both add-ons: the frame and its caption,
 * at most as wide as the `width` of the block. Each add-on puts it in its
 * block, which centers it on the page.
 */
const meta = {
  title: 'Components/IframeContent',
  component: IframeContent,
  decorators: [
    (Story) => (
      <div style={{ width: 1000, maxWidth: '100%' }}>
        <Story />
      </div>
    ),
  ],
  tags: ['autodocs'],
  args: {
    data: MAP_OF_BONN,
  },
  argTypes: {
    creditLabel: { control: 'text' },
  },
} satisfies Meta<typeof IframeContent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas }) => {
    // The title of the block names the frame for screen readers.
    const frame = canvas.getByTitle('Map of Bonn');
    await expect(frame).toHaveAttribute('height', '450');
    await expect(
      canvas.getByText('The center of Bonn, in Germany.'),
    ).toBeVisible();
    await expect(
      canvas.getByRole('link', { name: 'OpenStreetMap' }),
    ).toBeVisible();
  },
};

/** The `width` of the block sets the largest width of the frame: 620px. */
export const CenterWidth: Story = {
  args: { data: { ...MAP_OF_BONN, width: 'center' } },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('figure')).toHaveStyle({ maxWidth: '620px' });
  },
};

/** 1440px, or the width of the page when it is narrower. */
export const FullWidth: Story = {
  args: { data: { ...MAP_OF_BONN, width: 'full' } },
};

/** A frame of 250px, instead of 450px. */
export const CustomHeight: Story = {
  args: { data: { ...MAP_OF_BONN, height: '250' } },
};

/**
 * With `preserveAspectRatio`, the published frame takes the aspect ratio that
 * the editor measured, instead of the height of the settings: it grows and
 * shrinks with the page.
 */
export const KeepsAspectRatio: Story = {
  args: { data: MAP_OF_BRASILIA },
  play: async ({ canvas }) => {
    const frame = canvas.getByTitle('Map of Brasília');
    await expect(frame).toHaveAttribute('height', 'auto');
    await expect(frame).toHaveStyle({ aspectRatio: '1.55' });
  },
};

/**
 * In the editor, a frame that keeps its aspect ratio has the height of the
 * settings, so that the editor measures the ratio from it.
 */
export const KeepsAspectRatioInTheEditor: Story = {
  args: { data: MAP_OF_BRASILIA, isEditMode: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByTitle('Map of Brasília')).toHaveAttribute(
      'height',
      '400',
    );
  },
};

/** The title is the whole caption. */
export const TitleOnly: Story = {
  args: {
    data: {
      src: MAP_OF_BONN.src,
      title: MAP_OF_BONN.title,
      width: 'wide',
      height: '450',
    },
  },
};

/** Each add-on translates the label of the credit. */
export const TranslatedCreditLabel: Story = {
  args: {
    data: { ...MAP_OF_BONN, credit: OPENSTREETMAP_CREDIT },
    creditLabel: 'Crédito',
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByText(/Crédito/)).toBeVisible();
  },
};
