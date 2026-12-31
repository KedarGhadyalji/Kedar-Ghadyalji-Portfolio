/**
 * What: the card for a project with a public repository: picture on top, then
 * name, description, tags and buttons. All cards in a row are the
 * same height. A project without a screenshot yet shows its icon instead.
 * Data from: a single project object (see src/data/projects.js).
 * Used by: src/pages/Projects.jsx.
 */
import ProjectLinks from "./ProjectLinks";

const ProjectCard = ({ project }) => {
  const Icon = project.icon;

  return (
    <article className="px-panel flex h-full flex-col overflow-hidden text-left">
      <div className="grid aspect-[2/1] w-full place-items-center overflow-hidden bg-[#0b0f1f]">
        {project.image ? (
          <img
            src={project.image}
            alt={`${project.title} screenshot`}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-contain"
          />
        ) : (
          Icon && <Icon aria-hidden="true" className="h-16 w-16 text-[#5ce1e6]" />
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h2 className="break-words text-2xl leading-tight text-white">
          {project.title}
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-white/80">{project.desc}</p>
        <p className="mt-auto pt-4 text-sm text-white/70">{project.tags.join(", ")}</p>
        <ProjectLinks project={project} />
      </div>
    </article>
  );
};

export default ProjectCard;
