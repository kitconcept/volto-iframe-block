// The data of the Volto add-on's stories: the same as the core's
// `.storybook/fixtures.ts`, which the Aurora app's Storybook uses, so the
// stories of both add-ons compare side by side. The Volto app's Storybook
// doesn't compile TypeScript outside the add-on, so the data is repeated here.

export const MAP_OF_BONN_URL =
  'https://www.openstreetmap.org/export/embed.html?bbox=7.0832%2C50.7247%2C7.1132%2C50.7407&layer=mapnik';

export const MAP_OF_BRASILIA_URL =
  'https://www.openstreetmap.org/export/embed.html?bbox=-47.8925%2C-15.8050%2C-47.8525%2C-15.7850&layer=mapnik';

export const OPENSTREETMAP_CREDIT = {
  'content-type': 'text/html',
  data: '<p>Map data © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors</p>',
  encoding: 'utf8',
};

export const MAP_OF_BONN = {
  src: MAP_OF_BONN_URL,
  title: 'Map of Bonn',
  description: 'The center of Bonn, in Germany.',
  credit: OPENSTREETMAP_CREDIT,
  width: 'wide',
  height: '450',
};

export const MAP_OF_BRASILIA = {
  src: MAP_OF_BRASILIA_URL,
  title: 'Map of Brasília',
  description: 'The Esplanada dos Ministérios, in Brasília.',
  credit: OPENSTREETMAP_CREDIT,
  width: 'center',
  height: '400',
  preserveAspectRatio: true,
  calculatedAspectRatio: 1.55,
};
