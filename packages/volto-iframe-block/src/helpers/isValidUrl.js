import config from '@plone/volto/registry';
import { isValidUrl as isAllowedUrl } from '@kitconcept/iframe-block-core';
import { defineMessages } from 'react-intl';

/**
 * Error messages for displaying toast notifications when an invalid URL
 * is submitted.
 */
export const toastError = defineMessages({
  Title: {
    id: 'Error',
    defaultMessage: 'Error',
  },
  Content: {
    id: 'Invalid url',
    defaultMessage: 'This URL is not allowed.',
  },
});

/**
 * Whether the iFrame block may embed `url`, given the `validUrls` of its
 * block configuration.
 */
export function isValidUrl(url) {
  return isAllowedUrl(url, config.blocks.blocksConfig.iframe?.validUrls);
}
