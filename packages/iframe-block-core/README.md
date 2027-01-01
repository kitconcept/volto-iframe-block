# `@kitconcept/iframe-block-core`

The host-neutral parts of the iFrame block, shared by [`@kitconcept/volto-iframe-block`](https://www.npmjs.com/package/@kitconcept/volto-iframe-block) and [`@kitconcept/aurora-iframe-block`](https://www.npmjs.com/package/@kitconcept/aurora-iframe-block): the check of the allowed URLs, the layout of the frame and the published content of the block.

It depends on React only, and on nothing of Volto or Plone Aurora. The add-ons register the block, its settings and its editor; this package draws what is inside it.

```ts
import {
  IframeContent,
  isValidUrl,
  measureAspectRatio,
} from '@kitconcept/iframe-block-core';
import '@kitconcept/iframe-block-core/styles.css';
```

- `isValidUrl(url, validUrls)`: whether the block may embed `url`. With no `validUrls`, any address is allowed; otherwise, one of them has to contain it.
- `IframeContent`: the frame and its caption (title, description and credit), at most as wide as the `width` of the block (`center`, `wide` or `full`).
- `getFrameHeight`, `getFrameStyle` and `measureAspectRatio`: the height of the frame, and the aspect ratio it keeps when `preserveAspectRatio` is set.
