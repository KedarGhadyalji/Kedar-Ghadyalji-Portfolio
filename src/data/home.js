/**
 * What: all home-page content — hero copy, post-footer intro, "What I Do"
 * cards, tech-stack inventory, section-divider banners, contact band, and the
 * closing links.
 * Data from: hardcoded copy below; icons from react-icons/lucide-react.
 * Used by: src/pages/Home.jsx and the components under
 * src/components/PostFooterComponents/ (CentreBlock, AboutCapabilities,
 * TechStack, SectionDivider, KeepExploring) — each imports the one export it
 * needs from this file.
 */
import {
  SiCplusplus,
  SiPython,
  SiDatabricks,
  SiReact,
  SiJavascript,
  SiTypescript,
  SiTailwindcss,
  SiMongodb,
  SiGit,
  SiGithub,
  SiPostman,
  SiVercel,
  SiHtml5,
} from "react-icons/si";
import { FaCode, FaJava, FaCss3Alt } from "react-icons/fa";
import { TbBrandCSharp } from "react-icons/tb";
import { Server, Zap, BrainCircuit, ShieldAlert } from "lucide-react";

// Hero (CentreBlock). `titles` rotate in the typing animation; `name.nick` is
// the highlighted nickname shown in quotes. The component renders `prefix + title`,
// so the article (a/an) lives inside each title to read correctly before
// vowel-initial words ("an Audio…", "an Embedded…").
export const hero = {
  eyebrow: "Hello, I'm",
  name: { first: "KEDAR", last: "GHADYALJI" },
  prefix: "I am",
  location: "B.Tech AI & Data Science student in Mumbai",
  titles: [
    " an AI Engineer",
    " a Full-Stack Developer",
    // " a Game Developer",
    // " a Game Designer",
  ],
};

// "View full experience" link below the career timeline — bridges the
// home post-footer's Experience section to the full Experience page.
export const experienceCta = {
  label: "View full experience",
  to: "/experience",
};

// "View projects in detail" link below the featured-work list — bridges
// the home post-footer's Projects section to the full Projects page.
export const projectsCta = {
  label: "View projects in detail",
  to: "/projects",
};

// Post-footer intro band (AboutCapabilities).
export const aboutIntro = {
  title: "I build web apps, developer tools and ML features.",
  body: "B.Tech student in Artificial Intelligence and Data Science at K J Somaiya Institute of Technology, with two software internships behind me.",
  ctaLabel: "More about me",
  ctaTo: "/about",
};

// "What I Do" list on the home page. Each line names something actually built.
export const whatIDo = {
  heading: "What I do",
  cards: [
    {
      title: "Full-stack apps",
      description:
        "A MERN resume builder, a Next.js code runner and a FastAPI + React screening platform.",
      logo: Server,
    },
    {
      title: "ML features",
      description:
        "XGBoost stress assessment with SHAP explanations, a hybrid chat assistant and LLM features with a non-LLM fallback.",
      logo: BrainCircuit,
    },
    {
      title: "Developer tools",
      description:
        "A VS Code extension, a Git implementation in Python and the ZeroBucket image storage packages.",
      logo: Zap,
    },
    {
      title: "Testing and security",
      description:
        "900+ backend tests on one project, rotating refresh tokens, rate limits and content-based upload checks.",
      logo: ShieldAlert,
    },
  ],
};

// Tech stack, grouped by discipline (mirrors the "What I Do" areas).
// To add a tool: import its logo at the top of this file, then drop a
// { name, logo, where } object into the right group's `items` array.
// `where` is the text shown in the hover tooltip (where the skill was used).

export const techStack = {
  heading: "Inventory",
  subtitle: "Pick an item to see where I used it.",
  items: [
    {
      name: "C",
      logo: FaCode,
      color: "#A8B9CC",
      where:
        "Coursework and a C bootcamp.",
    },
    {
      name: "C++",
      logo: SiCplusplus,
      color: "#00599C",
      where:
        "Data structures and algorithms practice.",
    },
    {
      name: "C#",
      logo: TbBrandCSharp,
      color: "#239120",
      where:
        "A C# masterclass, and one of the languages in my code runner.",
    },
    {
      name: "Java",
      logo: FaJava,
      color: "#007396",
      where:
        "Java coursework, and one of the languages in my code runner.",
    },
    {
      name: "Python",
      logo: SiPython,
      color: "#3776AB",
      where:
        "Git implementation, ZeroBucket, the resume analyser and the screening platform.",
    },
    {
      name: "SQL",
      logo: SiDatabricks,
      color: "#4479A1",
      where:
        "ZeroBucket stores images in PostgreSQL.",
    },
    {
      name: "React Native",
      logo: SiReact,
      color: "#61DAFB",
      where:
        "Genie, a mobile AI agent app.",
    },
    {
      name: "React",
      logo: SiReact,
      color: "#61DAFB",
      where:
        "The resume builder, the screening platform and this portfolio.",
    },
    {
      name: "JavaScript",
      logo: SiJavascript,
      color: "#F7DF1E",
      where:
        "The MERN resume builder and this portfolio.",
    },
    {
      name: "TypeScript",
      logo: SiTypescript,
      color: "#3178C6",
      where:
        "The Tailwind auto-fix extension and AnalyzedCV.",
    },
    {
      name: "HTML",
      logo: SiHtml5,
      color: "#E34F26",
      where:
        "Every web project here.",
    },
    {
      name: "CSS",
      logo: FaCss3Alt,
      color: "#1572B6",
      where:
        "Every web project here.",
    },
    {
      name: "Tailwind CSS",
      logo: SiTailwindcss,
      color: "#06B6D4",
      where:
        "This portfolio, and a VS Code extension that fixes its warnings.",
    },
    {
      name: "MongoDB",
      logo: SiMongodb,
      color: "#47A248",
      where:
        "The resume builder.",
    },
    {
      name: "Git",
      logo: SiGit,
      color: "#F05032",
      where:
        "I rebuilt its core commands in Python.",
    },
    {
      name: "GitHub",
      logo: SiGithub,
      color: "#181717",
      where:
        "My projects, with GitHub Actions CI on the code runner.",
    },
    {
      name: "Postman",
      logo: SiPostman,
      color: "#FF6C37",
      where:
        "Testing REST APIs.",
    },
    {
      name: "Vercel",
      logo: SiVercel,
      color: "#000000",
      where:
        "Hosting this portfolio.",
    },
  ],
};

// Game-HUD banners that split the home post-footer into four "levels", in the
// natural first-visit reading order (who I am → what I've done → what I've
// built → reach out). `level`/`total` drive the LEVEL 0N label, the N / TOTAL
// counter, and how far the segmented meter fills. Rendered by
// SectionDivider.jsx, laid out in PostFooterHome.jsx.
export const sectionDividers = {
  about: { level: 1, total: 4, eyebrow: "Who I Am", title: "About Me" },
  experience: {
    level: 2,
    total: 4,
    eyebrow: "The Work I've Done",
    title: "My Experience",
  },
  projects: {
    level: 3,
    total: 4,
    eyebrow: "Selected Work",
    title: "My Projects",
  },
  contact: {
    level: 4,
    total: 4,
    eyebrow: "Let's Connect",
    title: "Contact Me",
  },
};

// Closing contact band: the one button on the home page.
export const contactBand = {
  heading: "Let's work together",
  body: "I am open to software engineering roles and internships.",
  ctaLabel: "Get in touch",
  ctaTo: "/contact",
};

// Plain links under the contact band.
export const keepExploring = [
  { title: "About me", to: "/about" },
  { title: "Experience", to: "/experience" },
  { title: "Projects", to: "/projects" },
];
