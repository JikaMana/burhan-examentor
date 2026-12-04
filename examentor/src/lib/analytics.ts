type Params = Record<string, string | number | boolean>;

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    plausible?: (event: string, options?: { props?: Params }) => void;
  }
}

/**
 * Sends an event the analytics script on the page
 */
export function track(event: string, params: Params = {}): void {
  try {
    window.gtag?.("event", event, params);
  } catch {
    /* analytics must never break the page */
  }
  if (import.meta.env.DEV) console.debug("[track]", event, params);
}
