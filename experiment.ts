import { mintBadgeVisitorId, storedBadgeVisitorId } from './visitor';

export type PopupArm = 'control' | 'prompt_box';

export interface PopupExperiment {
  arm: PopupArm;
}

const VARIANT_TIMEOUT_MS = 1000;

/** The visitor's popup arm, or null outside the test so the popup renders as today unexposed. */
export async function fetchPopupExperiment(platformUrl: string, appId: string): Promise<PopupExperiment | null> {
  const visitorId = mintBadgeVisitorId();
  if (!visitorId) return null;
  try {
    const url = `${platformUrl}/api/apps/public/badge/${appId}/popup-variant?visitor_id=${visitorId}`;
    const response = await fetch(url, { signal: AbortSignal.timeout(VARIANT_TIMEOUT_MS) });
    if (!response.ok) return null;
    const { shows_prompt_box: showsPromptBox } = await response.json();
    if (typeof showsPromptBox !== 'boolean') return null;
    return { arm: showsPromptBox ? 'prompt_box' : 'control' };
  } catch {
    return null;
  }
}

/** A platform link tagged with the arm and the visitor, so a signup or clone splits by arm and ties back to its popup. */
export function experimentUrl(platformUrl: string, path: string, arm: PopupArm, prompt = ''): string {
  const url = new URL(path, platformUrl);
  if (prompt) url.searchParams.set('prompt', prompt);
  url.searchParams.set('utm_source', 'base44_badge');
  url.searchParams.set('utm_medium', 'popup');
  url.searchParams.set('utm_campaign', 'badge-popup-prompt-box');
  url.searchParams.set('utm_content', arm);
  const visitorId = storedBadgeVisitorId();
  if (visitorId) url.searchParams.set('badge_visitor_id', visitorId);
  return url.href;
}

export function experimentProperties(experiment: PopupExperiment | null): Record<string, unknown> | undefined {
  return experiment ? { shows_prompt_box: experiment.arm === 'prompt_box' } : undefined;
}
