/**
 * What: a project card. The default is a wide card (picture beside the text);
 * `compact` stacks them for the two-column "more projects" row. A project with
 * no screenshot gets an icon tile instead.
 * Data from: a single project object (see src/data/projects.js).
 * Used by: src/pages/Projects.jsx.
 */
const ProjectCard = ({ project, compact = false }) => {
  const Icon = project.icon;

  return (
    <article className="px-panel flex flex-col overflow-hidden text-left md:h-full">
      <div className={compact ? "" : "flex flex-col md:flex-row"}>
        <div
          className={`flex aspect-video items-center justify-center bg-[#0b0f1f] ${
            compact ? "w-full" : "w-full md:w-[38%] md:flex-none md:self-start"
          }`}
        >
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

        <div className="min-w-0 flex-1 p-5 sm:p-6">
          <h2 className="text-2xl leading-tight text-white">{project.title}</h2>
          <p className="mb-3 text-sm text-[#7de7eb]">{project.kind}</p>
          <p className="text-sm leading-relaxed text-white/80">{project.desc}</p>
          <p className="mt-3 text-sm text-white/70">{project.tags.join(", ")}</p>
          {project.href && (
            <a
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              className="px-link"
            >
              Code on GitHub <span aria-hidden="true">↗</span>
              <span className="sr-only"> for {project.title}</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
};

export default ProjectCard;
