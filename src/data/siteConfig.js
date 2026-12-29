/**
 * What: site-wide configuration — navbar name, contact info, nav
 * links, social links, per-route background profiles, and
 * per-route SEO metadata (title + description).
 * Data from: hardcoded below; background images from src/assets, icons from react-icons.
 * Used by: src/components/Navbar.jsx (siteName, navLinks, socialMedia),
 * src/components/Footer.jsx (socialMedia, contactInfo), src/App.jsx
 * (pageConfig, pageMeta, location), and src/data/contact.js (contactInfo).
 */
// Page background images, one per route (see pageConfig below).
import mountainsBG from "../assets/mountainsBG.gif";
import mario_coder from "../assets/mario_coder.gif"
import skybg from "../assets/skybg.gif";
import coder from "../assets/coder.gif";
import nature from "../assets/nature.gif"
import snow_city from "../assets/snow_city.gif"

// Social link icons.
import { FaLinkedin, FaInstagram, FaTwitter } from "react-icons/fa";
import { SiGithub } from "react-icons/si";

// Name shown in the navbar.
export const siteName = "Kedar Ghadyalji";

// Contact details used by the footer and contact page.
export const contactInfo = {
  email: "kedarghadyalji@gmail.com",
  resumeUrl: "/Kedar_Ghadyalji_Resume.pdf",
  copiedMessage: "Email copied to clipboard!",
};

// Shown in the home page post-footer.
export const location = "Mumbai, India";

// Navbar links. `id` is the route path segment (e.g. "about" -> /about).
export const navLinks = [
  { id: "home", title: "Home" },
  { id: "about", title: "About" },
  { id: "experience", title: "Experience" },
  { id: "projects", title: "Projects" },
  { id: "contact", title: "Contact" },
];

// Social links shown in the Footer (desktop) and the Navbar's mobile pause
// menu. `icon` is a react-icons component (rendered directly, not used as an
// <img src>); `label` provides the accessible name for these icon-only links.
export const socialMedia = [
  {
    id: "social-media-1",
    icon: SiGithub,
    label: "GitHub",
    link: "https://github.com/KedarGhadyalji",
  },
  {
    id: "social-media-2",
    icon: FaLinkedin,
    label: "LinkedIn",
    link: "https://www.linkedin.com/in/kedar-ghadyalji-98b7a6341",
  },
  {
    id: "social-media-3",
    icon: FaInstagram,
    label: "Instagram",
    link: "https://www.instagram.com/_kedar_ghadyalji_?igsh=MTJ0cjU2NDdjdDkyNw",
  },
  {
    id: "social-media-4",
    icon: FaTwitter,
    label: "Twitter",
    link: "https://x.com/kedarghadyalji?t=FmvbXvlo0zHJhsuLMV-0sA&s=09",
  },
];

// Per-route background image + overlay/darken settings, read by App.jsx via
// pageConfig[location.pathname], falling back to DEFAULT_PAGE.
export const DEFAULT_PAGE = {
  background: mountainsBG,
  isHome: false,
};

export const pageConfig = {
  "/": { background: coder, isHome: true },
  "/home": { background: mario_coder, isHome: true },
  "/about": {
    background: nature,
    darken: 0.6,
    isHome: false,
  },
  "/experience": {
    background: snow_city,
    darken: 0.5,
    isHome: false,
  },
  "/projects": {
    background: mountainsBG,
    darken: 0.5,
    isHome: false,
  },
  "/contact": { background: skybg, darken: 0.4, isHome: false },
};

// Per-route <title> and meta description, applied client-side on navigation
// (see hooks/useDocumentMeta.js) and mirrored as static defaults in index.html
// for the very first paint. Keep each description under ~160 characters.
const SITE_TITLE = "Kedar Ghadyalji";

export const DEFAULT_META = {
  title: `${SITE_TITLE} — AI Engineer & Full-Stack Developer`,
  description:
    "Kedar Ghadyalji builds full-stack web apps, developer tools and ML features. B.Tech AI & Data Science student in Mumbai.",
};

export const NOT_FOUND_META = {
  title: `Page Not Found — ${SITE_TITLE}`,
  description: "The page you're looking for doesn't exist.",
};

export const pageMeta = {
  "/": DEFAULT_META,
  "/home": DEFAULT_META,
  "/about": {
    title: `About — ${SITE_TITLE}`,
    description:
      "About Kedar Ghadyalji: what he builds, how he tests it, and what he is studying.",
  },
  "/experience": {
    title: `Experience — ${SITE_TITLE}`,
    description:
      "Internships at Cyber Secured India and Claidroid Technologies, plus certifications.",
  },
  "/projects": {
    title: `Projects — ${SITE_TITLE}`,
    description:
      "A mental wellness screening platform, the ZeroBucket image storage library, a code runner, Git in Python and more.",
  },
  "/contact": {
    title: `Contact — ${SITE_TITLE}`,
    description:
      "Send Kedar Ghadyalji a message about a job, an internship or an open-source project.",
  },
};
