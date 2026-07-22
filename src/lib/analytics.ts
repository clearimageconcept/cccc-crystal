// Lightweight analytics dispatcher. Fires to window.dataLayer (GTM/GA4) and
// window.gtag when present, and always logs to console so events are
// measurable even before an analytics tag is installed on Vercel.
type EventProps = Record<string, string | number | boolean | undefined | null>;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    plausible?: (event: string, opts?: { props?: EventProps }) => void;
  }
}

export function track(event: string, props: EventProps = {}) {
  if (typeof window === "undefined") return;
  const payload = { event, ...props, ts: Date.now() };
  try {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push(payload);
    if (typeof window.gtag === "function") {
      window.gtag("event", event, props as Record<string, unknown>);
    }
    if (typeof window.plausible === "function") {
      window.plausible(event, { props });
    }
    // eslint-disable-next-line no-console
    console.debug("[analytics]", event, props);
  } catch {
    /* noop */
  }
}

export const trackCta = (label: string, location: string) =>
  track("cta_click", { label, location });

export const trackFieldFocus = (field: string, form: string) =>
  track("form_field_focus", { field, form });

export const trackWaitlistSubmit = (status: "success" | "error" | "attempt", meta?: EventProps) =>
  track("waitlist_submit", { status, ...meta });
