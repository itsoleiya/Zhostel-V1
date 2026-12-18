import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { site } from "../data/site";
import "./Chrome.css";

/** "|| book now ||" fixed tab on the right edge. */
/** Pages where the yellow side tab scrolls to the page's own form instead of hotel booking. */
const FORM_TABS: { test: RegExp; target: string; label: string }[] = [
  { test: /^\/event-packages\/?$/, target: "inquire", label: "|| unlock your date ||" },       // Salakot Quick Guide
  { test: /^\/events\/new-years-eve\/?$/, target: "reserve", label: "|| reserve your slot ||" },
];

export function BookFloat() {
  const { pathname } = useLocation();
  const tab = FORM_TABS.find((t) => t.test.test(pathname));
  // Hide the tab while the form itself is on screen (it would sit on top of the form on phones).
  const [formInView, setFormInView] = useState(false);
  useEffect(() => {
    if (!tab || !("IntersectionObserver" in window)) return;
    let io: IntersectionObserver | null = null;
    const t = setTimeout(() => {
      const el = document.getElementById(tab.target);
      if (!el) return;
      io = new IntersectionObserver(([e]) => setFormInView(e.isIntersecting), { threshold: 0.05 });
      io.observe(el);
    }, 500);
    return () => { clearTimeout(t); io?.disconnect(); setFormInView(false); };
  }, [tab]);
  if (tab) {
    if (formInView) return null;
    return (
      <div className="book-float">
        <a href={`#${tab.target}`} onClick={(e) => { e.preventDefault(); document.getElementById(tab.target)?.scrollIntoView({ behavior: "smooth", block: "start" }); }}>
          {tab.label}
        </a>
      </div>
    );
  }
  return (
    <div className="book-float">
      <a href={site.bookingUrl} target="_blank" rel="noopener noreferrer">
        || book now ||<span className="sr-only"> (opens the Cloudbeds booking page)</span>
      </a>
    </div>
  );
}

/** Arrow that appears once you scroll, as on the original. */
export function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const f = () => setShow(window.scrollY > 600);
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  return (
    <button
      type="button"
      className={`back-to-top${show ? " is-visible" : ""}`}
      onClick={() => window.scrollTo({ top: 0 })}
      tabIndex={show ? 0 : -1}
      aria-hidden={!show}
    >
      <svg viewBox="0 0 24 24" width="36" height="36" aria-hidden="true"><path d="M12 4v17M5 11l7-7 7 7" fill="none" stroke="currentColor" strokeWidth="1.4" /></svg>
      <span className="sr-only">Back to top</span>
    </button>
  );
}

/** Reveals children once they scroll into view (used for the footer help strip and amenity rows). */
export function useInView<T extends HTMLElement>(threshold = 0.2) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) { setInView(true); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setInView(true); io.disconnect(); } }, { threshold });
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return { ref, inView };
}
