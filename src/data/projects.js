/**
 * What: canonical list of every project, plus the featured ones shown on
 * the home page.
 * Data from: hardcoded project entries below; images from ./projectImages.
 * Used by: src/pages/Projects.jsx and, through src/data/homeShowcase.js, the
 * home page. This is the only place project data lives.
 */
import { HeartPulse, Database } from "lucide-react";
import { projectImages } from "./projectImages";

// Visible header for the Projects page.
export const projectsPageHeader = {
  heading: "Projects",
  intro: "Apps, libraries and tools I have built, mostly open source.",
};

// Put a deployed address in `live` to show a "Live site" button; leave it ""
// to hide the button.
//
// `title` is the GitHub repository name. Public projects share one card. For a
// private repository set `private: true` and leave out `href`. `featured` ones also appear on the home page. A screenshot
// is picked up from src/assets/Projects by name; until then `icon` is shown.
export const projects = [
  {
    id: "wellness",
    title: "Mental Wellness Screening Platform",
    live: "",
    private: true,
    featured: true,
    image: projectImages.wellness,
    icon: HeartPulse,
    desc: "FastAPI and React app with GAD-7/PHQ-8 screening, XGBoost stress assessment explained with SHAP, and a chat assistant. 900+ backend tests.",
    tags: ["FastAPI", "React", "XGBoost"],
  },
  {
    id: "zerobucket",
    title: "ZeroBucket",
    live: "",
    featured: true,
    image: projectImages.zerobucket,
    icon: Database,
    desc: "Python, npm and Django packages that store images in PostgreSQL, with content checks and protection against decompression bombs.",
    tags: ["Python", "PostgreSQL", "Django"],
    href: "https://github.com/KedarGhadyalji/ZeroBucket",
  },
  {
    id: "pj",
    title: "Multi-Language-Code-Runner",
    live: "",
    featured: true,
    image: projectImages.pj,
    desc: "Run code in 10 languages from the browser, with a Monaco editor, run history and rate limits. 120+ tests.",
    tags: ["Next.js", "Convex", "Clerk"],
    href: "https://github.com/KedarGhadyalji/Multi-Language-Code-Runner",
  },
  {
    id: "spawn",
    title: "Spawn_Git_Clone",
    live: "",
    featured: true,
    image: projectImages.spawn,
    desc: "Core Git commands rebuilt in Python with SHA-1 hashing and zlib compression. 412 tests, including comparisons with real Git.",
    tags: ["Python", "Git"],
    href: "https://github.com/KedarGhadyalji/Spawn_Git_Clone",
  },
  {
    id: "ccv",
    title: "craftedcv",
    live: "",
    image: projectImages.ccv,
    desc: "MERN resume builder with PDF export and a Python service that flags weak verbs, passive voice and keyword gaps.",
    tags: ["React", "Express", "MongoDB"],
    href: "https://github.com/KedarGhadyalji/craftedcv",
  },
  {
    id: "twaf",
    title: "tailwind-warning-auto-fix",
    live: "",
    image: projectImages.twaf,
    desc: "Published VS Code extension that fixes Tailwind CSS warnings in one click and guides you through class conflicts.",
    tags: ["TypeScript", "VS Code"],
    href: "https://github.com/KedarGhadyalji/tailwind-warning-auto-fix",
  },
  {
    id: "acv",
    title: "AnalyzedCV",
    live: "",
    image: projectImages.acv,
    desc: "Checks a resume against a job description, using Puter for sign-in, storage and AI.",
    tags: ["React Router", "TypeScript", "Puter"],
    href: "https://github.com/KedarGhadyalji/AnalyzedCV",
  },
  {
    id: "gaipa",
    title: "genie-ai-pocket-agent",
    live: "",
    image: projectImages.gaipa,
    desc: "Mobile app for chatting with preset or custom AI agents.",
    tags: ["Expo", "React Native", "Firebase"],
    href: "https://github.com/KedarGhadyalji/genie-ai-pocket-agent",
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
