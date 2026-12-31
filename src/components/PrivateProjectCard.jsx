/**
 * What: the card for a project whose repository is private: a wide, gold-edged
 * card with a lock label. It has no code button; a "Live site" button appears
 * if the project has a `live` address.
 * Data from: a single project object with `private: true` (see
 * src/data/projects.js).
 * Used by: src/pages/Projects.jsx.
 */
import { Lock } from "lucide-react";
import ProjectLinks from "./ProjectLinks";

const PrivateProjectCard = ({ project }) => {
  const Icon = project.icon;

  return (
    <article className="flex flex-col border-[3px] border-dashed border-[#ffd166] bg-[#0d0f22]/90 text-left shadow-[6px_6px_0_rgba(4,4,14,0.55)] md:flex-row">
      <div className="grid aspect-[2/1] w-full place-items-center overflow-hidden bg-[#0b0f1f] md:w-[38%] md:flex-none md:self-center">
        {project.image ? (
          <img
            src={project.image}
            alt={`${project.title} screenshot`}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-contain"
          />
        ) : (
          Icon && <Icon aria-hidden="true" className="h-16 w-16 text-[#ffd166]" />
        )}
      </div>

      <div className="min-w-0 flex-1 p-5 sm:p-6">
        <p className="mb-3 flex items-center gap-2 text-sm text-[#ffd166]">
          <Lock aria-hidden="true" className="h-4 w-4" />
          Private repository
        </p>
        <h3 className="break-words text-2xl leading-tight text-white">
          {project.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-white/80">{project.desc}</p>
        <p className="mt-4 text-sm text-white/70">{project.tags.join(", ")}</p>
        <ProjectLinks project={project} />
      </div>
    </article>
  );
};

export default PrivateProjectCard;
