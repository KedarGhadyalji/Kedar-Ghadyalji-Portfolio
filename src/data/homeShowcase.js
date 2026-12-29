/**
 * What: the career timeline and the "featured work" project list shared by
 * the home post-footer (compact versions) and the Experience page (full
 * versions).
 * Data from: careerTimeline is hand-written below (no other canonical
 * source exists for it); featuredWork is re-exported from src/data/projects.js
 * rather than duplicated, so the two lists can never drift out of sync.
 * Used by: src/components/PostFooterComponents/CareerTimeline.jsx and
 * FeaturedWork.jsx (home post-footer), and src/pages/Experience.jsx.
 *
 * In a bullet, wrap a stat in {curly braces} to render it as a highlighted chip,
 * e.g. "Trained ML models on {20K+ samples} via Bash pipelines".
 */

import { companyLogos } from "./companyLogos";
import { featuredProjects } from "./projects";
export const careerTimeline = [
  {
    id: "csi",
    company: "Cyber Secured India",
    logo: companyLogos.CSI,
    subtitle: "Research and Innovation Intern",
    bullets: [
      "Built the core mechanics, interactive modules and progress tracking for a Learning Management System.",
      "Added two-mode sign-in, evaluation tools, discussion forums and automatic certificate generation.",
      "Improved mobile layout, performance and UI stability across the platform.",
    ],
    tags: ["React", "TypeScript", "MongoDB"],
    period: "Jan 2026 - Apr 2026",
  },
  {
    id: "claidroid",
    company: "Claidroid Technologies",
    logo: companyLogos.Claidroid,
    subtitle: "Full-Stack Developer Intern, GenAI",
    bullets: [
      "Built an applicant tracking system with a resume builder on the MERN stack.",
      "Used the Gemini API to parse resumes, evaluate profiles and write feedback.",
      "Built the input forms and SCSS layouts.",
    ],
    tags: ["MongoDB", "Express", "React", "Node.js"],
    period: "Dec 2025 - Jan 2026",
  },
];

// featuredWork: re-exported from src/data/projects.js (featuredProjects),
// not duplicated — see the file header above for why.
export const featuredWork = featuredProjects;
