/**
 * What: canonical list of every project, plus three filtered views derived
 * from it (featuredProjects, moreProjects, shortProjects).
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

// `tier` decides how much room a project gets: "featured" (full card, also on
// the home page), "more" (smaller card) or "short" (one line).
export const projects = [
  {
    id: "wellness",
    tier: "featured",
    icon: HeartPulse,
    title: "Mental Wellness Screening and Support Platform",
    kind: "Final-year project",
    summary:
      "GAD-7 and PHQ-8 screening, stress assessment and a chat assistant.",
    desc: "A FastAPI and React app with GAD-7/PHQ-8 screening, XGBoost stress assessment with SHAP explanations, a hybrid rule-based and ML chat assistant, voice and facial-emotion analysis and care plans. Includes crisis detection, scheduled guided sessions, clinician and admin panels, rotating refresh tokens and 900+ backend tests.",
    tags: ["FastAPI", "React", "XGBoost", "SHAP"],
  },
  {
    id: "zerobucket",
    tier: "featured",
    icon: Database,
    title: "ZeroBucket",
    kind: "Library for Python, npm and Django",
    summary: "Store images in PostgreSQL, with no separate object storage.",
    desc: "Published packages that save and load images inside your PostgreSQL database. They check file content rather than trusting the extension, guard against decompression bombs, and offer sync, async and batch operations. 1.0 is at release candidate.",
    tags: ["Python", "PostgreSQL", "npm", "Django"],
    href: "https://github.com/KedarGhadyalji/ZeroBucket",
  },
  {
    id: "pj",
    tier: "featured",
    image: projectImages.pj,
    title: "Multi-Language Code Runner",
    kind: "Web app",
    summary: "Write and run code in 10 languages in the browser.",
    desc: "A Next.js, Convex and Clerk app with a Monaco editor, run history, downloads and usage statistics. Code runs on a third-party execution service. It has rate limits, account-deletion cleanup, 120+ tests and GitHub Actions CI with secret scanning and CodeQL.",
    tags: ["Next.js", "Convex", "Clerk", "Monaco"],
    href: "https://github.com/KedarGhadyalji/Multi-Language-Code-Runner",
  },
  {
    id: "spawn",
    tier: "featured",
    image: projectImages.spawn,
    title: "Git Implementation in Python",
    kind: "Command-line tool",
    summary: "Core Git commands rebuilt from scratch.",
    desc: "A CLI for init, add, commit, log, status, branch and checkout using SHA-1 hashing and zlib compression, with safe checkout, path-escape protection and atomic writes. 412 tests, including comparisons against real Git.",
    tags: ["Python", "Git"],
    href: "https://github.com/KedarGhadyalji/Spawn_Git_Clone",
  },
  {
    id: "ccv",
    tier: "more",
    image: projectImages.ccv,
    title: "CraftedCV, a resume builder",
    kind: "Web app",
    summary: "Resume builder with writing feedback and PDF export.",
    desc: "A MERN resume builder with a Python service that flags weak verbs, passive voice and keyword gaps. Optional AI suggestions have a non-AI fallback. 280+ tests.",
    tags: ["React", "Express", "MongoDB", "spaCy"],
    href: "https://github.com/KedarGhadyalji/craftedcv",
  },
  {
    id: "twaf",
    tier: "more",
    image: projectImages.twaf,
    title: "Tailwind Warning Auto-Fix",
    kind: "VS Code extension",
    summary: "Fixes Tailwind CSS warnings in one click.",
    desc: "A published extension that fixes warnings, walks you through class conflicts and can auto-fix on save. Each batch is a single undo step.",
    tags: ["TypeScript", "VS Code"],
    href: "https://github.com/KedarGhadyalji/tailwind-warning-auto-fix",
  },
  {
    id: "acv",
    tier: "short",
    title: "AnalyzedCV",
    summary:
      "Checks a resume against a job description, using Puter for sign-in, storage and AI.",
    href: "https://github.com/KedarGhadyalji/AnalyzedCV",
  },
  {
    id: "gaipa",
    tier: "short",
    title: "Genie",
    summary:
      "Mobile app (Expo, React Native) for chatting with preset or custom AI agents.",
    href: "https://github.com/KedarGhadyalji/genie-ai-pocket-agent",
  },
];

export const featuredProjects = projects.filter((p) => p.tier === "featured");
export const moreProjects = projects.filter((p) => p.tier === "more");
export const shortProjects = projects.filter((p) => p.tier === "short");
