import { createBrowserRouter } from "react-router-dom";
import SiteLayout from "../layouts/SiteLayout";
import Home from "../pages/Home";
import About from "../pages/About";
import Rooms from "../pages/Rooms";
import Events from "../pages/Events";
import Gallery from "../pages/Gallery";
import Contact from "../pages/Contact";
import { Suspense } from "react";
import { lazyWithReload } from "../utils/lazyWithReload";
import RouteError from "../pages/RouteError";

// The blog carries all 92 posts (~600 KB), so it loads only when visited.
const Blog = lazyWithReload(() => import("../pages/Blog"));
const Post = lazyWithReload(() => import("../pages/Post"));
// Careers pages carry the Supabase client, so they load only when visited.
const Careers = lazyWithReload(() => import("../pages/Careers"));
const CareersAdmin = lazyWithReload(() => import("../pages/CareersAdmin"));
const EventPackages = lazyWithReload(() => import("../pages/EventPackages"));
const EventInquiriesAdmin = lazyWithReload(() => import("../pages/EventInquiries"));
const NewYearsEve = lazyWithReload(() => import("../pages/NewYearsEve"));
const ReservationsAdmin = lazyWithReload(() => import("../pages/ReservationsAdmin"));
const wrap = (el: React.ReactNode) => <Suspense fallback={<div className="route-loading" role="status">Loading…</div>}>{el}</Suspense>;
import NotFound from "../pages/NotFound";
import OurStory from "../pages/OurStory";
import ZStreet from "../pages/ZStreet";
import WhatsOn from "../pages/WhatsOn";
import EatDrink from "../pages/EatDrink";

/** URLs match the WordPress site, so existing links and search results keep working. */
export const router = createBrowserRouter([
  // HR dashboard: no public header/footer, not linked anywhere, noindex.
  { path: "/careers/admin", element: wrap(<CareersAdmin />), errorElement: <RouteError /> },
  { path: "/event-packages/admin", element: wrap(<EventInquiriesAdmin />), errorElement: <RouteError /> },
  { path: "/events/new-years-eve/admin", element: wrap(<ReservationsAdmin />), errorElement: <RouteError /> },
  {
    element: <SiteLayout />,
    errorElement: <RouteError />,
    children: [
      {
        // Errors inside a page render here, keeping the header, menu and footer.
        errorElement: <RouteError />,
        children: [
      { path: "/", element: <Home /> },
      { path: "/about-z", element: <About /> },
      { path: "/our-story", element: <OurStory /> },
      { path: "/z-street", element: <ZStreet /> },
      { path: "/whats-on", element: <WhatsOn /> },
      { path: "/eat-and-drink", element: <EatDrink /> },
      { path: "/venues", element: <EatDrink /> },
      { path: "/rooms-and-services", element: <Rooms /> },
      { path: "/events-and-activities", element: <Events /> },
      { path: "/gallery", element: <Gallery /> },
      { path: "/contact-us", element: <Contact /> },
      { path: "/careers", element: wrap(<Careers />) },
      { path: "/event-packages", element: wrap(<EventPackages />) },
      { path: "/events/new-years-eve", element: wrap(<NewYearsEve />) },
      { path: "/blog", element: wrap(<Blog />) },
      { path: "/blog/page/:page", element: wrap(<Blog />) },
      { path: "/blog/topic/:topic", element: wrap(<Blog />) },
      { path: "/blog/topic/:topic/page/:page", element: wrap(<Blog />) },
      { path: "/:slug", element: wrap(<Post />) },
      { path: "*", element: <NotFound /> },
        ],
      },
    ],
  },
], { basename: import.meta.env.BASE_URL.replace(/\/$/, "") || "/" });
