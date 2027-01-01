import type { ReactNode, Ref } from 'react';
import { getFrameHeight, getFrameStyle, getMaxWidth } from '../helpers/layout';
import type { IframeBlockFields } from '../types';

export interface IframeContentProps {
  data: IframeBlockFields;
  /** In the editor, the frame keeps the height of the settings. */
  isEditMode?: boolean;
  /** The frame, to measure its aspect ratio. */
  iframeRef?: Ref<HTMLIFrameElement>;
  /** The label of the credit, translated by the add-on. */
  creditLabel?: ReactNode;
  className?: string;
}

/**
 * The published iFrame block, without its layout: the frame and its caption,
 * at most as wide as the `width` of the block.
 */
const IframeContent = (props: IframeContentProps) => {
  const {
    data,
    isEditMode = false,
    iframeRef,
    creditLabel = 'Credit',
    className,
  } = props;

  return (
    <figure
      className={['iframe-block', className].filter(Boolean).join(' ')}
      style={{ width: '100%', maxWidth: getMaxWidth(data.width) }}
    >
      <iframe
        ref={iframeRef}
        className="iframe-block__frame"
        src={data.src}
        title={data.title}
        height={getFrameHeight(data, isEditMode)}
        style={getFrameStyle(data)}
      />
      <figcaption className="iframe-block__caption">
        {data.title && (
          <div className="title iframe-block__title">{data.title}</div>
        )}
        {data.description && (
          <div className="description iframe-block__description">
            {data.description}
          </div>
        )}
        {data.credit?.data && (
          <div className="credit iframe-block__credit">
            {creditLabel}:
            <div dangerouslySetInnerHTML={{ __html: data.credit.data }} />
          </div>
        )}
      </figcaption>
    </figure>
  );
};

export default IframeContent;
