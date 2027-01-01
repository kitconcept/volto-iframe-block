import { describe, expect, it } from 'vitest';
import {
  getFrameHeight,
  getFrameStyle,
  getMaxWidth,
  measureAspectRatio,
} from './layout';

describe('getMaxWidth', () => {
  it.each([
    ['center', '620px'],
    ['wide', '940px'],
    ['full', '1440px'],
  ])('limits a %s block to %s', (width, max) => {
    expect(getMaxWidth(width)).toBe(max);
  });

  it.each([undefined, '', 'layout'])('sets no limit for %j', (width) => {
    expect(getMaxWidth(width)).toBeUndefined();
  });
});

describe('the aspect ratio of the frame', () => {
  const keeping = {
    height: '300',
    preserveAspectRatio: true,
    calculatedAspectRatio: 1.5,
  };

  it('takes the height of the settings without a ratio', () => {
    expect(getFrameHeight({ height: '300' })).toBe('300');
    expect(
      getFrameHeight({ ...keeping, calculatedAspectRatio: undefined }),
    ).toBe('300');
    expect(getFrameStyle({ height: '300' })).toEqual({});
  });

  it('takes its height from the ratio once published', () => {
    expect(getFrameHeight(keeping)).toBe('auto');
    expect(getFrameStyle(keeping)).toEqual({ aspectRatio: '1.5' });
  });

  it('keeps the height of the settings in the editor, to measure the ratio', () => {
    expect(getFrameHeight(keeping, true)).toBe('300');
  });

  it('measures the ratio of an element with a size', () => {
    const element = (width: number, height: number) =>
      ({
        getBoundingClientRect: () => ({ width, height }),
      }) as Element;
    expect(measureAspectRatio(element(300, 200))).toBe(1.5);
    expect(measureAspectRatio(element(0, 0))).toBeUndefined();
  });
});
