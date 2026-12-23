import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Header from "../components/Header";
import Announcement from "../components/Announcement";
import Footer from "../components/Footer";
import { Lightbox, StreetParty } from "../components/Alive";
import { BackToTop, BookFloat } from "../components/Chrome";
import { trackLinks } from "../utils/track";

/** Shared chrome for every page. Handles scroll position on navigation and #hash targets. */
export default function SiteLayout() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const id = decodeURIComponent(hash.slice(1));
      // Wait a frame so the target page has rendered.
      requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" }));
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);

  useEffect(() => {
    document.addEventListener("click", trackLinks);
    return () => document.removeEventListener("click", trackLinks);
  }, []);

  return (
    <>
      <a className="skip-link" href="#content">Skip to content</a>
      <Announcement />
      <div className="header-anchor">
        <Header />
      </div>
      <Outlet />
      <BookFloat />
      <BackToTop />
      <StreetParty />
      <Footer />
      <Lightbox />
    </>
  );
}
