/**
 * What: the Experience page: the quest log and the certifications grid.
 * Data from: src/data/experience.js (title), src/data/homeShowcase.js via
 * QuestLog, and src/data/certifications.js.
 * Used by: src/App.jsx, lazy-loaded on the /experience route.
 */
import { motion } from "framer-motion";
import { experienceContent } from "../data/experience";
import { certifications } from "../data/certifications";
import { pageFade } from "../utils/motion";
import QuestLog from "../components/QuestLog";
import CertificationCard from "../components/CertificationCard";

const Experience = () => (
  <motion.div
    {...pageFade}
    className="mx-auto w-[min(92vw,1024px)] py-8 text-left sm:py-12"
  >
    <h1 className="sr-only">{experienceContent.title}</h1>

    <h2 className="mb-5 text-4xl text-white pixel-shadow">Quest log</h2>
    <QuestLog />

    <h2 className="mb-5 mt-12 text-4xl text-white pixel-shadow">
      {certifications.heading}
    </h2>
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {certifications.items.map((cert) => (
        <CertificationCard key={cert.id} certification={cert} />
      ))}
    </div>
  </motion.div>
);

export default Experience;
