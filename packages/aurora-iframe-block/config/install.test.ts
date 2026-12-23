import { describe, expect, it } from 'vitest';
import type { ConfigType } from '@plone/registry';
import type { JSONSchema } from '@plone/types';
import { IframeBlockSchema } from '../components/Blocks/Iframe/schema';
import install from '../index';

const installed = () =>
  install({ blocks: { blocksConfig: {} } } as unknown as ConfigType);

describe('install', () => {
  it('registers iframe as a Plone block with the Volto add-on id', () => {
    const block = installed().blocks.blocksConfig.iframe;
    expect(block.id).toBe('iframe');
    expect(block.category).toBe('common');
    expect(block.view).toBeDefined();
    expect(block.edit).toBeDefined();
    expect(block.blockSchema).toBe(IframeBlockSchema);
  });

  it('allows any URL, with a list of its own', () => {
    const first = installed().blocks.blocksConfig.iframe as unknown as {
      validUrls: string[];
    };
    const second = installed().blocks.blocksConfig.iframe as unknown as {
      validUrls: string[];
    };
    expect(first.validUrls).toEqual([]);
    expect(first.validUrls).not.toBe(second.validUrls);
  });

  it('declares the width of the block as its only style field', () => {
    const schema = IframeBlockSchema() as JSONSchema;
    const styleFields = Object.entries(schema.properties)
      .filter(
        ([, property]) => (property as { styleField?: boolean }).styleField,
      )
      .map(([name]) => name);
    expect(styleFields).toEqual(['blockWidth']);
  });
});
