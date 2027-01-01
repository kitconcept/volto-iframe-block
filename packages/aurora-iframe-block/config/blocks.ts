import type { ConfigType } from '@plone/registry';
import type { BlockConfigBase } from '@plone/types';
import IframeBlockInfo from '../components/Blocks/Iframe';

export default function install(config: ConfigType) {
  // A void Plone block: an external page in a frame, with no inline text.
  config.blocks.blocksConfig.iframe = {
    ...IframeBlockInfo,
    // A copy, so that a project can add URLs to its own list.
    validUrls: [...IframeBlockInfo.validUrls],
  } as unknown as BlockConfigBase;

  return config;
}
