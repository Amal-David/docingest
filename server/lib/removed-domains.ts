import { canonicalDomain } from './url-canonicalization';

/**
 * Domains taken down after a copyright complaint. Crawl and save are public
 * endpoints, so deleting the stored files alone would let anyone re-add them.
 */
const REMOVED_DOMAINS = new Set([
  'counterstrike.fandom.com', // Google removal notice, Lumen 106130002
]);

export const REMOVED_DOMAIN_ERROR = 'This domain was removed following a copyright complaint and cannot be added.';

/** Accepts a bare domain or a full URL. */
export function isRemovedDomain(domainOrUrl: string): boolean {
  return REMOVED_DOMAINS.has(canonicalDomain(domainOrUrl).toLowerCase());
}
