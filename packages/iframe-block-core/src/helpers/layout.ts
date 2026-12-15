import type { CSSProperties } from 'react';
import type { IframeBlockFields, IframeWidth } from '../types';

/** The largest width of the embed, by the `width` of the block. */
export const IFRAME_WIDTHS: Record<IframeWidth, string> = {
  center: '620px',
  wide: '940px',
  full: '1440px',
};

/** The block's defaults, for data that skipped the settings form. */
export const IFRAME_BLOCK_DEFAULTS = {
  width: 'wide' as IframeWidth,
  preserveAspectRatio: false,
};

/** The largest width of the embed, or `undefined` for no limit. */
export function getMaxWidth(width?: string): string | undefined {
  return width && width in IFRAME_WIDTHS
    ? IFRAME_WIDTHS[width as IframeWidth]
    : undefined;
}

/** Whether the frame keeps the aspect ratio that the editor measured. */
export function keepsAspectRatio(data: IframeBlockFields) {
  return !!(data.preserveAspectRatio && data.calculatedAspectRatio);
}

/**
 * The `height` attribute of the frame. A published frame that keeps its
 * aspect ratio takes its height from it; the editor keeps the height of the
 * settings, to measure the ratio from it.
 */
export function getFrameHeight(data: IframeBlockFields, isEditMode = false) {
  return keepsAspectRatio(data) && !isEditMode ? 'auto' : data.height;
}

/** The style of the frame: its aspect ratio, when it keeps one. */
export function getFrameStyle(data: IframeBlockFields): CSSProperties {
  return keepsAspectRatio(data)
    ? { aspectRatio: String(data.calculatedAspectRatio) }
    : {};
}

/**
 * The aspect ratio of an element on the page, its width divided by its
 * height, or `undefined` while it has no size.
 */
export function measureAspectRatio(element: Element): number | undefined {
  const { width, height } = element.getBoundingClientRect();
  return width > 0 && height > 0 ? width / height : undefined;
}
