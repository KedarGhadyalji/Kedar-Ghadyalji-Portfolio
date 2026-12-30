/**
 * What: the Projects page: a grid of equal cards, then the link to GitHub.
 * Data from: src/data/projects.js and src/data/siteConfig.js (GitHub link).
 * Used by: src/App.jsx, lazy-loaded on the /projects route.
 */
import { motion } from "framer-motion";
import ProjectCard from "../components/ProjectCard";
import { projectsPageHeader, projects } from "../data/projects";
import { socialMedia } from "../data/siteConfig";
import { pageFade } from "../utils/motion";

const githubProfile = socialMedia.find((s) => s.label === "GitHub")?.link;

const Projects = () => (
  <motion.div
    {...pageFade}
    className="mx-auto w-[min(92vw,1100px)] py-8 text-left sm:py-12"
  >
    <header className="mb-8 max-w-2xl">
      <h1 className="mb-2 text-4xl text-white pixel-shadow sm:text-5xl">
        {projectsPageHeader.heading}
      </h1>
      <p className="text-base text-white/80 pixel-shadow">
        {projectsPageHeader.intro}
      </p>
    </header>

    <div className="grid gap-6 ss:grid-cols-2 md:grid-cols-3">
      {projects.map((project) => (
        <ProjectCard key={project.id} project={project} />
      ))}
    </div>

    <div className="mt-10 flex justify-center">
      <a
        href={githubProfile}
        target="_blank"
        rel="noopener noreferrer"
        className="bg-blue-gradient inline-flex min-h-[44px] items-center gap-2 px-7 py-3 text-lg text-black"
      >
        All my repositories <span aria-hidden="true">↗</span>
      </a>
    </div>
  </motion.div>
);

export default Projects;
