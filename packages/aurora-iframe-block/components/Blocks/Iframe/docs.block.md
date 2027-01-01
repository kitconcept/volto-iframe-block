---
block: iframe
title: iFrame
---

Embeds an external web page in the content with an `<iframe>`. Editors enter the URL of the page, and the block only shows URLs allowed by the `validUrls` of the block configuration.

The data is the same as in the Volto add-on, `@kitconcept/volto-iframe-block`.

### Fields

- `src`: the URL of the page to embed. Required for the block to show anything.
- `title`: the title of the `<iframe>`, used by screen readers, and shown below the embed. Recommended.
- `description`: a text shown below the embed.
- `credit`: a rich text shown below the embed, stored as an object whose `data` key holds the HTML. Plone Aurora shows it, but has no field to edit it.
- `blockWidth`: the width of the block in the page.
- `width`: the largest width of the embed in Volto content: `center`, `wide` or `full`.
- `height`: the height of the embed in pixels (for example `500` or `500px`) or as a percentage (for example `100%`).
- `preserveAspectRatio`: `true` to keep the aspect ratio of the embed, measured in the editor from its width and height. Defaults to `false`.
- `calculatedAspectRatio`: the width divided by the height, written by the editor when `preserveAspectRatio` is `true`.

### Example

```json
{
  "@type": "iframe",
  "src": "https://www.example.org/maps/embed",
  "title": "Office location map",
  "description": "The main office, on the ground floor.",
  "blockWidth": "default",
  "height": "480px"
}
```
