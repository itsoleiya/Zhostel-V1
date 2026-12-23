/**
 * Google Analytics events (property G-JG8RYR79D1, set up in index.html). Page views are automatic.
 * Never pass names, emails, phone numbers or message text here.
 */
type EventName = "book_now_click" | "phone_click" | "email_click" | "nye_reservation_request" | "event_inquiry" | "contact_message" | "job_application";
type Gtag = (command: "event", name: EventName, params?: Record<string, string | number>) => void;

export function track(name: EventName, params?: Record<string, string | number>) {
  try { (window as unknown as { gtag?: Gtag }).gtag?.("event", name, params); } catch { /* analytics must never break the page */ }
}

/** One listener for every booking, phone and email link on the site. */
export function trackLinks(e: MouseEvent) {
  const a = e.target instanceof Element ? e.target.closest<HTMLAnchorElement>("a[href]") : null;
  if (!a) return;
  const page = window.location.pathname;
  if (a.hostname === "hotels.cloudbeds.com") track("book_now_click", { page, link_text: (a.textContent ?? "").replace(/\s+/g, " ").trim().slice(0, 60) });
  else if (a.protocol === "tel:") track("phone_click", { page });
  else if (a.protocol === "mailto:") track("email_click", { page });
}
