# iFrame Block for Plone (plone-iframe-block)

Add-ons with an iFrame block for embedding external pages in [Plone](https://plone.org) projects, for both [Volto](https://github.com/plone/volto) and [Plone Aurora](https://github.com/plone/aurora).

[![CI](https://github.com/kitconcept/plone-iframe-block/actions/workflows/main.yml/badge.svg)](https://github.com/kitconcept/plone-iframe-block/actions/workflows/main.yml)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://kitconcept.com/kitconcept-white.svg">
  <img width="300" alt="kitconcept, GmbH" src="https://kitconcept.com/kitconcept-black.svg">
</picture>

**plone-iframe-block** is a monorepo that ships three npm packages, released together in the same version.
A site installs the add-on of its frontend, Volto or Plone Aurora, which brings the shared core with it.
Both add-ons store the same block data, so a page written in one frontend shows the same in the other.

| Package | Registry | Description |
| --- | --- | --- |
| [`@kitconcept/volto-iframe-block`](https://github.com/kitconcept/plone-iframe-block/tree/main/packages/volto-iframe-block) | [npm](https://www.npmjs.com/package/@kitconcept/volto-iframe-block) | Volto add-on: the block, its settings and its editor |
| [`@kitconcept/aurora-iframe-block`](https://github.com/kitconcept/plone-iframe-block/tree/main/packages/aurora-iframe-block) | [npm](https://www.npmjs.com/package/@kitconcept/aurora-iframe-block) | Plone Aurora add-on: the block, its settings and its editor |
| [`@kitconcept/iframe-block-core`](https://github.com/kitconcept/plone-iframe-block/tree/main/packages/iframe-block-core) | [npm](https://www.npmjs.com/package/@kitconcept/iframe-block-core) | Host-neutral URL check, frame layout and view shared by both add-ons |

## Features

- **iFrame block** (`iframe`): embeds the page at a URL in an `<iframe>`, with a title for screen readers, a description and a credit, with a height or the aspect ratio of the frame.
- **URL allowlist**: a configurable `validUrls` list restricts the URLs that editors may embed.
- The block publishes its schema and its documentation for the `@blocks-schema` endpoint of Volto 19.6 and later.

No backend add-on is required.

### Screenshot

<img alt="Volto iFrame Block" src="https://github.com/user-attachments/assets/bda10986-2785-4a96-9c82-fcd4c45e8b87">

### Screencast

https://github.com/user-attachments/assets/6f5c85ca-4c09-4574-9bfa-6f1d106ba7c1

## Installation

- For **Volto**, see [`packages/volto-iframe-block/README.md`](https://github.com/kitconcept/plone-iframe-block/blob/main/packages/volto-iframe-block/README.md).
- For **Plone Aurora**, see [`packages/aurora-iframe-block/README.md`](https://github.com/kitconcept/plone-iframe-block/blob/main/packages/aurora-iframe-block/README.md).

## Development

### Repository structure

```text
plone-iframe-block/
├── backend/                     # Demo Plone backend with example content for /volto and /aurora
├── volto/                       # Volto app to develop and test @kitconcept/volto-iframe-block
├── aurora/                      # Plone Aurora app to develop and test @kitconcept/aurora-iframe-block
└── packages/
    ├── iframe-block-core/       # @kitconcept/iframe-block-core
    ├── volto-iframe-block/      # @kitconcept/volto-iframe-block
    └── aurora-iframe-block/     # @kitconcept/aurora-iframe-block
```

### Prerequisites

- [uv](https://6.docs.plone.org/install/create-project-cookieplone.html#uv)
- [Node.js 24 and pnpm](https://6.docs.plone.org/install/create-project.html#node-js) (via Corepack)
- [Make](https://6.docs.plone.org/install/create-project-cookieplone.html#make)
- [Git](https://6.docs.plone.org/install/create-project-cookieplone.html#git)
- [Docker](https://docs.docker.com/get-started/get-docker/) (optional, for acceptance tests and the local stack)

### Installation

```shell
git clone git@github.com:kitconcept/plone-iframe-block.git
cd plone-iframe-block
make install
```

You can also install each component on its own with `make backend-install`, `make volto-install`, and `make aurora-install`.

### Start developing

Start the demo backend (serves the `/volto` and `/aurora` sites on http://localhost:8080):

```shell
make backend-start
```

Then start one or both frontends in separate terminal sessions:

```shell
make volto-start    # http://localhost:3000
make aurora-start   # http://localhost:3100
```

To run the whole stack in Docker behind Traefik (`volto.plone-iframe-block.localhost` and `aurora.plone-iframe-block.localhost`), use `make stack-build` and `make stack-start`.

### Code quality and unit tests

```shell
make format    # Auto-fix formatting (backend, volto, aurora)
make lint      # Lint and type check (backend, volto, aurora)
make test      # Run unit tests (backend, volto, aurora)
make i18n      # Sync / check translations (volto, aurora)
```

### Acceptance tests

Both frontends run Playwright acceptance tests against the same acceptance backend on port 55001:

```shell
make acceptance-backend-start
make acceptance-volto-dev-start    # or make acceptance-aurora-dev-start
make acceptance-volto-test         # or make acceptance-aurora-test
```

### Storybook

The repository's Storybook is the Plone Aurora app's: it has the guides, the stories of the core and of the Aurora add-on, and shows the Volto app's Storybook, with the Volto add-on's stories, as a reference.

```shell
make storybook-start   # Both Storybooks, on http://localhost:6106
make storybook-build   # Both, composed, in .storybook-build
make storybook-test    # Every story of both: render, play functions, accessibility
```

The CI builds and tests both, and publishes them on GitHub Pages from `main`.
See "Working on this Storybook" in its guides.

Run `make help` to list all available commands.

## License

The project is licensed under the MIT license.
