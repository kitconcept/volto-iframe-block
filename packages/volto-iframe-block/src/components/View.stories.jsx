import React from 'react';
import Wrapper from '@plone/volto/storybook';
import config from '@plone/volto/registry';
import IframeView from './View';
import { MAP_OF_BONN, MAP_OF_BRASILIA } from '../../.storybook/fixtures';

/**
 * Renders the story in Volto's page, as a block of the page's content, with
 * the block's `validUrls` from the story's `validUrls` parameter: none, any
 * URL, by default.
 */
const withPage = (Story, { args, parameters }) => {
  config.blocks.blocksConfig.iframe.validUrls = parameters.validUrls ?? [];
  return (
    <Wrapper anonymous>
      <div id="page-document" className="ui container">
        <Story {...args} />
      </div>
    </Wrapper>
  );
};

const meta = {
  title: 'Public/Blocks/Iframe',
  component: IframeView,
  decorators: [withPage],
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: `
The iFrame block on a page: an external page in a frame, with its caption.
The stories have the names and the data of the Plone Aurora add-on's, in the
repository's Storybook.

- **Source**: the URL of the page, checked against the block's \`validUrls\`.
- **Title**: names the frame for screen readers, and starts the caption.
- **Description** and **Credit**: the rest of the caption.
- **Block width**: the largest width of the frame, 620px, 940px or 1440px.
- **Height**, and **Preserve aspect ratio**, which keeps the ratio of the
  frame in the editor when the page is narrower.
        `,
      },
    },
  },
  tags: ['autodocs'],
  args: {
    data: MAP_OF_BONN,
  },
};

export default meta;

export const Default = {};

export const CenterWidth = {
  args: { data: { ...MAP_OF_BONN, width: 'center' } },
};

export const FullWidth = {
  args: { data: { ...MAP_OF_BONN, width: 'full' } },
};

export const CustomHeight = {
  args: { data: { ...MAP_OF_BONN, height: '250' } },
};

export const KeepsAspectRatio = {
  args: { data: MAP_OF_BRASILIA },
};

export const TitleOnly = {
  args: {
    data: {
      src: MAP_OF_BONN.src,
      title: MAP_OF_BONN.title,
      width: 'wide',
      height: '450',
    },
  },
};

/** The maps are in `validUrls`: the block shows them. */
export const AllowedUrl = {
  parameters: { validUrls: [MAP_OF_BONN.src, MAP_OF_BRASILIA.src] },
};
