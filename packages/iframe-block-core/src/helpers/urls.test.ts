import { describe, expect, it } from 'vitest';
import { isValidUrl } from './urls';

describe('isValidUrl', () => {
  it.each([undefined, null, []])('allows any URL with validUrls %j', (urls) => {
    expect(isValidUrl('https://www.example.org/', urls)).toBe(true);
  });

  it('allows a URL that one of the validUrls contains', () => {
    const validUrls = ['https://www.example.org/maps/embed?id=1'];
    expect(
      isValidUrl('https://www.example.org/maps/embed?id=1', validUrls),
    ).toBe(true);
    expect(isValidUrl('https://www.example.org/maps', validUrls)).toBe(true);
  });

  it('refuses any other URL', () => {
    expect(
      isValidUrl('https://www.example.com/', ['https://www.example.org/']),
    ).toBe(false);
  });
});
