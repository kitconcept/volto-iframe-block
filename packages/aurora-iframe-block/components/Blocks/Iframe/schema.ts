import type { BlockSchemaArgs, JSONSchema } from '@plone/types';

/**
 * The settings of the iFrame block. Its data is the same as in
 * `@kitconcept/volto-iframe-block`: the `width` and the `credit` of Volto
 * content are shown as they are, but Plone Aurora sets the width of the block
 * with `blockWidth`, and has no rich text field to edit the credit.
 */
export function IframeBlockSchema(_args: BlockSchemaArgs = {}): JSONSchema {
  return {
    title: 'iFrame',
    fieldsets: [
      {
        id: 'default',
        title: 'Default',
        fields: [
          'src',
          'title',
          'description',
          'blockWidth',
          'height',
          'preserveAspectRatio',
        ],
      },
    ],
    properties: {
      src: {
        title: 'Source',
        widget: 'url',
      },
      title: {
        title: 'Title',
        description:
          'Provide an iFrame title for better accessibility, see WCAG 2.1',
      },
      description: {
        title: 'Description',
        widget: 'textarea',
      },
      blockWidth: {
        title: 'Block width',
        widget: 'width',
        default: 'default',
        styleField: true,
      },
      height: {
        title: 'Height',
        description:
          'Values are in Pixels (e.g. 100 or 100px) or Percent (e.g. 100%)',
      },
      preserveAspectRatio: {
        title: 'Preserve aspect ratio',
        description: 'Preserve aspect ratio based on initial width and height',
        type: 'boolean',
        default: false,
      },
    },
    required: [],
  };
}
