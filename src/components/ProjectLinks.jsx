/**
 * What: the buttons under a project. "Live site" shows only when the project
 * has a `live` address, "Code on GitHub" only when it has an `href`. With
 * neither, nothing is drawn.
 * Data from: a single project object (see src/data/projects.js).
 * Used by: ProjectCard, PrivateProjectCard and
 * PostFooterComponents/FeaturedWork.
 */
const ProjectLinks = ({ project }) => {
  const links = [
    { label: "Live site", url: project.live },
    { label: "Code on GitHub", url: project.href },
  ].filter((l) => l.url);

  if (!links.length) return null;

  return (
    <div className="flex flex-wrap gap-x-3">
      {links.map((l) => (
        <a
          key={l.label}
          href={l.url}
          target="_blank"
          rel="noopener noreferrer"
          className="px-link"
        >
          {l.label} <span aria-hidden="true">↗</span>
          <span className="sr-only"> for {project.title}</span>
        </a>
      ))}
    </div>
  );
};

export default ProjectLinks;
