/**
 * What: content for the About page (intro, story, stats and the closing
 * call to action).
 * Data from: hardcoded copy in this file; the icon comes from react-icons,
 * logos from ./companyLogos, and the hero photo from /public/Kedar.png.
 * Used by: src/pages/About.jsx (the only consumer of `aboutPage`).
 */
import { SiLeetcode } from "react-icons/si";
import Kedar from "/Kedar.png";
import { companyLogos } from "./companyLogos";

export const aboutPage = {
  photo: Kedar,
  title: "About me",
  intro:
    "I build full-stack web apps, developer tools and ML features, and I write tests for them.",
  facts: ["Mumbai, India", "Open to opportunities"],

  story: {
    heading: "My story",
    paragraphs: [
      "I am studying Artificial Intelligence and Data Science at K J Somaiya Institute of Technology (CGPI 8.62). My final-year project is a mental wellness screening and support platform built with FastAPI, React and XGBoost.",
      "Outside coursework I publish things other people can install: ZeroBucket for Python, npm and Django, and a VS Code extension that fixes Tailwind CSS warnings. I also rebuilt core Git in Python to understand how it works.",
    ],
  },

  // Every number here can be checked against the resume or a public repo.
  glance: {
    heading: "At a glance",
    stats: [
      { value: "225+", label: "LeetCode problems" },
      { value: "1850+", label: "GitHub Commits" },
      { value: "3", label: "ZeroBucket packages" },
      { value: "1", label: "VS Code extension" },
    ],
    workedWithHeading: "Where I have worked and practised",
    logos: [
      { logo: SiLeetcode, color: "#FFA116", alt: "LeetCode" },
      { src: companyLogos.CSI, alt: "Cyber Secured India" },
      { src: companyLogos.Claidroid, alt: "Claidroid Technologies" },
    ],
    cta: { label: "See my experience", to: "/experience" },
  },

  cta: {
    title: "Have a role in mind?",
    body: "I am looking for software engineering work.",
    label: "Get in touch",
    to: "/contact",
  },
};
