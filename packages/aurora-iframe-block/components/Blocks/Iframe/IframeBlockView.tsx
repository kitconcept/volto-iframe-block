import type { BlockViewProps } from '@plone/types';
import config from '@plone/registry';
import { useTranslation } from 'react-i18next';
import { IframeContent, isValidUrl } from '@kitconcept/iframe-block-core';
import type { IframeBlockFields } from '@kitconcept/iframe-block-core';

/** The URLs that the block configuration allows, if it limits them. */
export const getValidUrls = () =>
  (config.blocks?.blocksConfig?.iframe as { validUrls?: string[] } | undefined)
    ?.validUrls;

/**
 * The published iFrame block. Renders nothing without a URL, or with a URL
 * that the block configuration does not allow.
 */
const IframeBlockView = (props: BlockViewProps) => {
  const data = (props.data ?? {}) as IframeBlockFields;
  const { t } = useTranslation();
  if (!data.src || !isValidUrl(data.src, getValidUrls())) {
    return null;
  }
  return (
    <div className="block-iframe__frame">
      <IframeContent
        data={data}
        creditLabel={t('iframeBlock.credit', { defaultValue: 'Credit' })}
      />
    </div>
  );
};

export default IframeBlockView;
