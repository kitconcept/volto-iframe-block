// The data of the stories of both Storybooks: the maps of the demo site's
// iFrames page. The Volto add-on's stories use the same, so the stories of
// both add-ons compare side by side.
import type { IframeBlockFields } from '../src/types';

export const MAP_OF_BONN_URL =
  'https://www.openstreetmap.org/export/embed.html?bbox=7.0832%2C50.7247%2C7.1132%2C50.7407&layer=mapnik';

export const MAP_OF_BRASILIA_URL =
  'https://www.openstreetmap.org/export/embed.html?bbox=-47.8925%2C-15.8050%2C-47.8525%2C-15.7850&layer=mapnik';

/** The credit, as Volto's rich text widget saves it. */
export const OPENSTREETMAP_CREDIT = {
  'content-type': 'text/html',
  data: '<p>Map data © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors</p>',
  encoding: 'utf8',
};

/** A wide map, with every field of the caption. */
export const MAP_OF_BONN: IframeBlockFields = {
  src: MAP_OF_BONN_URL,
  title: 'Map of Bonn',
  description: 'The center of Bonn, in Germany.',
  credit: OPENSTREETMAP_CREDIT,
  width: 'wide',
  height: '450',
};

/** A centered map, which keeps the aspect ratio the editor measured. */
export const MAP_OF_BRASILIA: IframeBlockFields = {
  src: MAP_OF_BRASILIA_URL,
  title: 'Map of Brasília',
  description: 'The Esplanada dos Ministérios, in Brasília.',
  credit: OPENSTREETMAP_CREDIT,
  width: 'center',
  height: '400',
  preserveAspectRatio: true,
  calculatedAspectRatio: 1.55,
};

/**
 * A `validUrls` that allows the maps: the URL check allows a URL when one of
 * the entries contains it whole. See "Allowed URLs" in the guides.
 */
export const VALID_URLS = [MAP_OF_BONN_URL, MAP_OF_BRASILIA_URL];

/** A URL that `VALID_URLS` doesn't allow. */
export const NOT_ALLOWED_URL = 'https://example.com/';
