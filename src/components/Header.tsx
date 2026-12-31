import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { nye } from "../data/nye";
import { navGroups, navPrimary, site } from "../data/site";
import { venues } from "../data/venues";
import { assetUrl } from "../utils/assets";
import { Facebook, Instagram, Youtube } from "./Icons";
import "./Header.css";

const LOGO = "/wp-content/uploads/2019/03/Yellow-_-Black-Logo-300x300.png";
const isExternal = (to: string) => /^https?:\/\//.test(to);

function NavLink({ to, children, className, current }: { to: string; children: React.ReactNode; className?: string; current?: boolean }) {
  if (isExternal(to)) return <a className={className} href={to} target="_blank" rel="noopener noreferrer">{children}</a>;
  return <Link className={className} to={to} aria-current={current ? "page" : undefined}>{children}</Link>;
}

/** Top bar: Z logo, main links, Menu and Book. Menu opens one panel with every page, grouped, and the three venues. */
export default function Header() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);
  const { pathname, hash } = useLocation();

  useEffect(() => setOpen(false), [pathname, hash]);
  useEffect(() => { if (panelRef.current) panelRef.current.inert = !open; }, [open]);
  useEffect(() => {
    const f = () => setSolid(window.scrollY > 90);
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  useEffect(() => {
    if (!open) return;
    panelRef.current?.querySelector<HTMLElement>("a, button")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setOpen(false); btnRef.current?.focus(); }
      if (e.key === "Tab" && panelRef.current) {
        const items = Array.from(panelRef.current.querySelectorAll<HTMLElement>("a, button"));
        const i = items.indexOf(document.activeElement as HTMLElement);
        if (e.shiftKey && i === 0) { e.preventDefault(); items[items.length - 1].focus(); }
        if (!e.shiftKey && i === items.length - 1) { e.preventDefault(); items[0].focus(); }
      }
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [open]);

  const isCurrent = (to: string) => to !== "/" && !to.includes("#") && pathname.startsWith(to.split("?")[0]);

  return (
    <header className={`znav${solid || open ? " is-solid" : ""}${open ? " is-open" : ""}`}>
      <div className="znav__bar">
        <Link className="znav__brand" to="/" aria-label="Z Hostel home">
          <img src={assetUrl(LOGO)} alt="" width="44" height="44" />
          <span>Z Hostel</span>
        </Link>
        <nav className="znav__links" aria-label="Main">
          {navPrimary.map((l) => (
            <NavLink key={l.to} to={l.to} current={isCurrent(l.to)}>{l.label}</NavLink>
          ))}
        </nav>
        <div className="znav__actions">
          <a className="znav__book" href={site.bookingUrl} target="_blank" rel="noopener noreferrer">Book a bed<span className="sr-only"> (opens the booking page)</span></a>
          <button ref={btnRef} type="button" className="znav__menu" aria-expanded={open} aria-controls="site-menu" onClick={() => setOpen((o) => !o)}>
            <span className="znav__burger" aria-hidden="true"><span /><span /><span /></span>
            <span className="znav__menu-label">{open ? "Close" : "Menu"}</span>
          </button>
        </div>
      </div>

      <div id="site-menu" ref={panelRef} className={`zmenu${open ? " is-open" : ""}`} role="dialog" aria-modal="true" aria-label="Site menu" aria-hidden={!open}>
        <div className="zmenu__inner">
          <div className="zmenu__groups">
            {navGroups.map((g) => (
              <div key={g.title} className="zmenu__group">
                <h2>{g.title}</h2>
                <ul>
                  {g.links.filter((l) => l.to !== nye.path || Date.now() < Date.parse(nye.endsAt)).map((l) => <li key={l.to}><NavLink to={l.to} current={isCurrent(l.to)}>{l.label}</NavLink></li>)}
                </ul>
              </div>
            ))}
          </div>
          <div className="zmenu__venues" aria-label="Three floors of Z">
            <p className="zmenu__kicker">Three floors of Z</p>
            {venues.map((v) => (
              <Link key={v.id} className="zmenu__venue" to={`/eat-and-drink/#${v.id}`}>
                <img src={assetUrl(v.images[0].src.replace("-1600", "-800"))} alt="" loading="lazy" />
                <span>
                  <b>{v.name}{v.tag && <em>{v.tag}</em>}</b>
                  <small>{v.floor}</small>
                </span>
              </Link>
            ))}
          </div>
          <div className="zmenu__foot">
            <span>5660 Don Pedro St., Poblacion, Makati</span>
            <a href={`tel:${site.phones[1].tel}`}>{site.phones[1].label}</a>
            <span className="zmenu__social">
              <a href={site.social.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook"><Facebook size={18} /></a>
              <a href={site.social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram"><Instagram size={18} /></a>
              <a href={site.social.youtube} target="_blank" rel="noopener noreferrer" aria-label="YouTube"><Youtube size={18} /></a>
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}
