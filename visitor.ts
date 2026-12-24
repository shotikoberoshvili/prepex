const STORAGE_KEY = 'base44_badge_visitor';

/** The browser's badge visitor id once a cloneable app's popup has opened here; null before that or with storage blocked. */
export function storedBadgeVisitorId(): string | null {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

/** One random id per browser, kept on the app's origin, so the test counts visitors rather than popup opens. */
export function mintBadgeVisitorId(): string | null {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) return stored;
    const id = crypto.randomUUID();
    localStorage.setItem(STORAGE_KEY, id);
    return id;
  } catch {
    return null;
  }
}
