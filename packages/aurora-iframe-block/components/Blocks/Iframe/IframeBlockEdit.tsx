import type { BlockEditProps } from '@plone/types';
import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { useTranslation } from 'react-i18next';
import {
  IframeContent,
  isValidUrl,
  measureAspectRatio,
} from '@kitconcept/iframe-block-core';
import type { IframeBlockFields } from '@kitconcept/iframe-block-core';
import { getValidUrls } from './IframeBlockView';

/**
 * The iFrame block in the editor. Without a URL, it asks for one, and checks
 * it against the URLs that the block configuration allows. With one, a layer
 * over the frame keeps it from taking the clicks that select the block.
 */
const IframeBlockEdit = (props: BlockEditProps) => {
  const { block, onChangeBlock } = props;
  const data = (props.data ?? {}) as IframeBlockFields;
  const { t } = useTranslation();
  const [url, setUrl] = useState('');
  const [refused, setRefused] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  // With `preserveAspectRatio`, the published frame keeps the ratio of the
  // frame in the editor, with the height of the settings.
  useEffect(() => {
    if (!data.preserveAspectRatio || !iframeRef.current) return;
    const ratio = measureAspectRatio(iframeRef.current);
    if (ratio && ratio !== data.calculatedAspectRatio) {
      onChangeBlock(block, { ...data, calculatedAspectRatio: ratio });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data.preserveAspectRatio, data.src, data.height, data.width]);

  const submit = () => {
    const src = url.trim();
    if (!src) return;
    if (!isValidUrl(src, getValidUrls())) {
      setRefused(true);
      return;
    }
    setRefused(false);
    onChangeBlock(block, { ...data, src });
  };

  // The page editor handles the keys itself: keep them for the field. The
  // block is inside the form of the page, so it can't have a form of its own.
  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    event.stopPropagation();
    if (event.key === 'Enter') {
      event.preventDefault();
      submit();
    }
  };

  if (!data.src) {
    return (
      <div className="block-iframe__frame block-iframe__empty">
        <label className="block-iframe__label">
          <span>
            {t('iframeBlock.urlLabel', {
              defaultValue: 'URL of the page to embed',
            })}
          </span>
          <input
            type="url"
            className="block-iframe__input"
            value={url}
            placeholder="https://"
            onChange={(event) => setUrl(event.target.value)}
            onKeyDown={onKeyDown}
            onClick={(event) => event.stopPropagation()}
          />
        </label>
        <button
          type="button"
          className="block-iframe__submit"
          disabled={!url.trim()}
          onClick={(event) => {
            event.stopPropagation();
            submit();
          }}
        >
          {t('iframeBlock.embed', { defaultValue: 'Embed' })}
        </button>
        {refused && (
          <p className="block-iframe__error" role="alert">
            {t('iframeBlock.notAllowed', {
              defaultValue: 'This URL is not allowed.',
            })}
          </p>
        )}
      </div>
    );
  }

  if (!isValidUrl(data.src, getValidUrls())) {
    return (
      <div className="block-iframe__frame block-iframe__empty">
        <p className="block-iframe__error">
          {t('iframeBlock.notAllowed', {
            defaultValue: 'This URL is not allowed.',
          })}
        </p>
      </div>
    );
  }

  return (
    <div className="block-iframe__frame block-iframe__frame--edit">
      <IframeContent
        data={data}
        isEditMode
        iframeRef={iframeRef}
        creditLabel={t('iframeBlock.credit', { defaultValue: 'Credit' })}
      />
      <div className="block-iframe__overlay" aria-hidden="true" />
    </div>
  );
};

export default IframeBlockEdit;
