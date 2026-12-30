/**
 * What: one project card: picture on top, then name, description, tags and the
 * repository link. All cards in a row are the same height. A project without a
 * screenshot yet shows its icon instead.
 * Data from: a single project object (see src/data/projects.js).
 * Used by: src/pages/Projects.jsx.
 */
const ProjectCard = ({ project }) => {
  const Icon = project.icon;

  return (
    <article className="px-panel flex h-full flex-col overflow-hidden text-left">
      <div className="grid aspect-video w-full place-items-center overflow-hidden bg-[#0b0f1f]">
        {project.image ? (
          <img
            src={project.image}
            alt={`${project.title} screenshot`}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover"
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
        {project.href ? (
          <a
            href={project.href}
            target="_blank"
            rel="noopener noreferrer"
            className="px-link self-start"
          >
            Code on GitHub <span aria-hidden="true">↗</span>
            <span className="sr-only"> for {project.title}</span>
          </a>
        ) : (
          <p className="flex min-h-[44px] items-center text-sm text-white/70">
            Final-year academic project
          </p>
        )}
      </div>
    </article>
  );
};

export default ProjectCard;
