import type { ConfigType } from '@plone/registry';
import installBlocks from './config/blocks';

export { isValidUrl } from '@kitconcept/iframe-block-core';
export type { IframeBlockFields } from '@kitconcept/iframe-block-core';

/**
 * Plone Aurora add-on with the iFrame block (`iframe`). Its data is the same
 * as in `@kitconcept/volto-iframe-block`, so the content of a Volto site
 * shows as it is.
 */
export default function install(config: ConfigType) {
  installBlocks(config);

  return config;
}
