/** The widths of the iFrame block in Volto, by the id saved in `width`. */
export type IframeWidth = 'center' | 'wide' | 'full';

/** A rich text value, as Volto's `richtext` widget saves it. */
export interface RichText {
  'content-type'?: string;
  data?: string;
  encoding?: string;
}

/** The data of the iFrame block (`iframe`). */
export interface IframeBlockFields {
  /** The address of the embedded page. */
  src?: string;
  /** The title of the frame, read by screen readers, and of the caption. */
  title?: string;
  description?: string;
  credit?: RichText;
  width?: IframeWidth | string;
  /** In pixels (`500` or `500px`) or as a percentage (`100%`). */
  height?: string;
  preserveAspectRatio?: boolean;
  /** The width divided by the height, measured by the editor. */
  calculatedAspectRatio?: number;
  align?: string;
}
