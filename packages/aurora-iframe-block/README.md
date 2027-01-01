# iFrame Block for Plone Aurora (@kitconcept/aurora-iframe-block)

A [Plone Aurora](https://github.com/plone/aurora) add-on with an iFrame block for embedding external pages in a [Plone](https://plone.org) page.

[![npm](https://img.shields.io/npm/v/@kitconcept/aurora-iframe-block)](https://www.npmjs.com/package/@kitconcept/aurora-iframe-block)
[![CI](https://github.com/kitconcept/plone-iframe-block/actions/workflows/main.yml/badge.svg)](https://github.com/kitconcept/plone-iframe-block/actions/workflows/main.yml)

The block keeps the data of the Volto add-on, [`@kitconcept/volto-iframe-block`](https://www.npmjs.com/package/@kitconcept/volto-iframe-block): the iFrame blocks of a Volto site show as they are.

## Features

- **iFrame block** (`iframe`, in the `common` category): embeds the page at a URL in an `<iframe>`, with a title for screen readers and a description, the width of Plone Aurora's blocks, and a height or the aspect ratio of the frame.
- **URL allowlist**: a configurable `validUrls` list restricts the URLs that editors may embed.
- The `credit` and the `width` of Volto content are shown. Plone Aurora has no rich text field yet, so the credit can't be edited there.

## Installation

Add the add-on to the dependencies of your Plone Aurora app:

```shell
pnpm add @kitconcept/aurora-iframe-block
```

Then register it in the `registry.config.ts` of your app:

```ts
import { addons } from '@plone/aurora/registry.config';

addons.push('@kitconcept/aurora-iframe-block');

export { addons };
```

It needs `@plone/aurora` 1.0.0-alpha.37 or later.

## Configuration

`validUrls` restricts the URLs that editors may embed. With an empty list, the default, any URL is allowed. Otherwise, a URL is allowed when one of the `validUrls` contains the whole URL, so list the complete addresses of the pages to embed. The editor refuses any other URL, and the view shows nothing for it.

```ts
config.blocks.blocksConfig.iframe.validUrls = [
  'https://www.example.org/maps/embed?id=office',
];
```

## Development

This add-on is developed in the [plone-iframe-block](https://github.com/kitconcept/plone-iframe-block) repository, with a Plone Aurora app in `aurora/` and a demo backend. See its README to set up the development environment.
To see the add-on's stories, run `make storybook-start` in `aurora/`, or in the repository's root to see them next to the Volto add-on's.

## License

The project is licensed under the MIT license.
