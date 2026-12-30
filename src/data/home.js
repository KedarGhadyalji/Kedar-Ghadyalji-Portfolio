/**
 * What: all home-page content — hero copy, post-footer intro, "What I Do"
 * cards, tech-stack inventory, section-divider banners, contact band, and the
 * closing links.
 * Data from: hardcoded copy below; icons from lucide-react, technology
 * logos from the devicon package.
 * Used by: src/pages/Home.jsx and the components under
 * src/components/PostFooterComponents/ (CentreBlock, AboutCapabilities,
 * TechStack, SectionDivider, KeepExploring) — each imports the one export it
 * needs from this file.
 */
import { Server, BrainCircuit, Code2, ShieldCheck } from "lucide-react";
import cLogo from "devicon/icons/c/c-original.svg";
import cplusplusLogo from "devicon/icons/cplusplus/cplusplus-original.svg";
import csharpLogo from "devicon/icons/csharp/csharp-original.svg";
import javaLogo from "devicon/icons/java/java-original.svg";
import pythonLogo from "devicon/icons/python/python-original.svg";
import javascriptLogo from "devicon/icons/javascript/javascript-original.svg";
import typescriptLogo from "devicon/icons/typescript/typescript-original.svg";
import html5Logo from "devicon/icons/html5/html5-original.svg";
import css3Logo from "devicon/icons/css3/css3-original.svg";
import reactLogo from "devicon/icons/react/react-original.svg";
import nextjsLogo from "devicon/icons/nextjs/nextjs-original.svg";
import nodejsLogo from "devicon/icons/nodejs/nodejs-original.svg";
import expressLogo from "devicon/icons/express/express-original.svg";
import fastapiLogo from "devicon/icons/fastapi/fastapi-original.svg";
import tailwindcssLogo from "devicon/icons/tailwindcss/tailwindcss-original.svg";
import mongodbLogo from "devicon/icons/mongodb/mongodb-original.svg";
import mysqlLogo from "devicon/icons/mysql/mysql-original.svg";
import postgresqlLogo from "devicon/icons/postgresql/postgresql-original.svg";
import gitLogo from "devicon/icons/git/git-original.svg";
import githubLogo from "devicon/icons/github/github-original.svg";
import postmanLogo from "devicon/icons/postman/postman-original.svg";
import vercelLogo from "devicon/icons/vercel/vercel-original.svg";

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
    " a Data Scientist",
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

// "What I Do" list on the home page.
export const whatIDo = {
  heading: "What I do",
  cards: [
    {
      title: "Full-stack development",
      description:
        "Building web applications end to end: responsive interfaces, REST APIs, authentication and database design.",
      logo: Server,
    },
    {
      title: "Data science and machine learning",
      description:
        "Cleaning and exploring data, training and explaining models, and adding AI features to products.",
      logo: BrainCircuit,
    },
    {
      title: "Software engineering",
      description:
        "Writing reusable tools and libraries, grounded in data structures, algorithms and object-oriented design.",
      logo: Code2,
    },
    {
      title: "Testing and security",
      description:
        "Automated tests, input validation, rate limiting and CI pipelines that keep software reliable.",
      logo: ShieldCheck,
    },
  ],
};

// Tech stack shown as the inventory. To add a tool: import its logo from
// devicon at the top of this file, then add a { name, logo, where } object.
// `where` is the text shown when the item is selected; `darken` deepens a pale
// logo so it shows up on its light tile.
export const techStack = {
  heading: "Inventory",
  subtitle: "Pick an item to see where I used it.",
  items: [
    {
      name: "C",
      logo: cLogo,
      darken: true,
      where: "Coursework and a C bootcamp.",
    },
    {
      name: "C++",
      logo: cplusplusLogo,
      where: "Data structures and algorithms practice.",
    },
    {
      name: "C#",
      logo: csharpLogo,
      where: "A C# masterclass, and one of the languages in my code runner.",
    },
    {
      name: "Java",
      logo: javaLogo,
      where: "Java coursework, and one of the languages in my code runner.",
    },
    {
      name: "Python",
      logo: pythonLogo,
      where: "My Git implementation, ZeroBucket, the resume analyser and the screening platform.",
    },
    {
      name: "JavaScript",
      logo: javascriptLogo,
      where: "The MERN resume builder and this portfolio.",
    },
    {
      name: "TypeScript",
      logo: typescriptLogo,
      where: "The Tailwind auto-fix extension and AnalyzedCV.",
    },
    {
      name: "HTML",
      logo: html5Logo,
      where: "Every web project here.",
    },
    {
      name: "CSS",
      logo: css3Logo,
      where: "Every web project here.",
    },
    {
      name: "React",
      logo: reactLogo,
      darken: true,
      where: "The resume builder, the screening platform and this portfolio.",
    },
    {
      name: "React Native",
      logo: reactLogo,
      darken: true,
      where: "Genie, a mobile AI agent app.",
    },
    {
      name: "Next.js",
      logo: nextjsLogo,
      where: "The multi-language code runner.",
    },
    {
      name: "Node.js",
      logo: nodejsLogo,
      where: "Backends for MERN applications.",
    },
    {
      name: "Express",
      logo: expressLogo,
      where: "The resume builder API.",
    },
    {
      name: "FastAPI",
      logo: fastapiLogo,
      where: "The mental wellness screening platform.",
    },
    {
      name: "Tailwind CSS",
      logo: tailwindcssLogo,
      where: "This portfolio, and a VS Code extension that fixes its warnings.",
    },
    {
      name: "MongoDB",
      logo: mongodbLogo,
      where: "The resume builder.",
    },
    {
      name: "MySQL",
      logo: mysqlLogo,
      where: "A MySQL bootcamp covering SQL from basics to advanced queries.",
    },
    {
      name: "PostgreSQL",
      logo: postgresqlLogo,
      where: "ZeroBucket stores images in it.",
    },
    {
      name: "Git",
      logo: gitLogo,
      where: "Daily version control. I also rebuilt its core commands in Python.",
    },
    {
      name: "GitHub",
      logo: githubLogo,
      where: "My projects, with GitHub Actions CI on the code runner.",
    },
    {
      name: "Postman",
      logo: postmanLogo,
      where: "Testing REST APIs.",
    },
    {
      name: "Vercel",
      logo: vercelLogo,
      where: "Hosting this portfolio.",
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
