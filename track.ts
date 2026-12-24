import { storedBadgeVisitorId } from './visitor';

/**
 * Fires a badge analytics event to the backend (fire-and-forget)
 */
export function trackBadgeEvent(
  platformUrl: string,
  appId: string,
  event: string,
  properties?: Record<string, unknown>,
): void {
  const visitorId = storedBadgeVisitorId();
  const body = { event, ...(visitorId ? { visitor_id: visitorId } : {}), ...(properties ? { properties } : {}) };
  fetch(`${platformUrl}/api/apps/public/badge/${appId}/events`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  }).catch(() => {
    // Silently fail - analytics must never break the badge
  });
}
