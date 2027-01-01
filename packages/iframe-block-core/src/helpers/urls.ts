/**
 * Whether the iFrame block may embed `url`, given the `validUrls` of the
 * block configuration. With no `validUrls`, any address is allowed.
 *
 * An address is allowed when one of the `validUrls` contains it, as the
 * Volto add-on has always checked it.
 */
export function isValidUrl(url: string, validUrls?: readonly string[] | null) {
  if (!validUrls || validUrls.length === 0) {
    return true;
  }
  return validUrls.some((pattern) => pattern.includes(url));
}
