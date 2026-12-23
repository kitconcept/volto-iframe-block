import React from 'react';
import type { BlockConfigBase } from '@plone/types';
import { WindowedIcon } from '@plone/icons';
import IframeBlockView from './IframeBlockView';
import { IframeBlockSchema } from './schema';

const IframeBlockInfo = {
  id: 'iframe',
  title: 'iFrame',
  category: 'common',
  view: IframeBlockView,
  edit: React.lazy(() => import('./IframeBlockEdit')),
  blockSchema: IframeBlockSchema,
  icon: WindowedIcon,
  /**
   * The URLs that editors may embed. With none, any URL is allowed;
   * otherwise, one of them has to contain the whole URL.
   */
  validUrls: [] as string[],
} satisfies Partial<BlockConfigBase> & { validUrls: string[] };

export default IframeBlockInfo;
