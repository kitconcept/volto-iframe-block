# iFrame Block for Volto (@kitconcept/volto-iframe-block)

A [Volto](https://github.com/plone/volto) add-on that provides an iFrame block for embedding external pages in a [Plone](https://plone.org) page.

[![npm](https://img.shields.io/npm/v/@kitconcept/volto-iframe-block)](https://www.npmjs.com/package/@kitconcept/volto-iframe-block)
[![CI](https://github.com/kitconcept/plone-iframe-block/actions/workflows/main.yml/badge.svg)](https://github.com/kitconcept/plone-iframe-block/actions/workflows/main.yml)

For Plone Aurora, use [`@kitconcept/aurora-iframe-block`](https://www.npmjs.com/package/@kitconcept/aurora-iframe-block), which reads the same data.

## Screenshot

<img alt="Volto iFrame Block" src="https://github.com/user-attachments/assets/bda10986-2785-4a96-9c82-fcd4c45e8b87">

## Features

- **iFrame block** (`iframe`): embeds the page at a URL in an `<iframe>`, with a title for screen readers, a description and a credit, in three widths (`center`, `wide` and `full`), with a height or the aspect ratio of the frame.
- **URL allowlist**: a configurable `validUrls` list restricts the URLs that editors may embed.
- The block publishes its schema and its documentation for the [`@blocks-schema` endpoint](https://6.docs.plone.org/volto/reference/blocks-schema-endpoint.html) of Volto 19.6 and later; older versions ignore it.

## Installation

Add `@kitconcept/volto-iframe-block` to the dependencies of your project:

```shell
pnpm add @kitconcept/volto-iframe-block
```

Then add it to the add-ons of your project, in `volto.config.js`:

```js
const addons = ['@kitconcept/volto-iframe-block'];
```

Or in the `addons` list of the `package.json` of your project's policy add-on:

```json
"addons": ["@kitconcept/volto-iframe-block"]
```

## Configuration

`validUrls` restricts the URLs that editors may embed. With an empty list, the default, any URL is allowed. Otherwise, a URL is allowed when one of the `validUrls` contains the whole URL, so list the complete addresses of the pages to embed. The editor shows an error for any other URL.

```js
config.blocks.blocksConfig.iframe.validUrls = [
  'https://www.example.org/maps/embed?id=office',
];
```

## Development

This add-on is developed in the [plone-iframe-block](https://github.com/kitconcept/plone-iframe-block) repository, with a Volto app in `volto/` and a demo backend. See its README to set up the development environment.

## License

The project is licensed under the MIT license.
