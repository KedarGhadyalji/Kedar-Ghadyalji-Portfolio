/**
 * What: the featured projects on the home post-footer, one row each.
 * Data from: src/data/homeShowcase.js (featuredWork) and src/data/home.js
 * (projectsCta).
 * Used by: src/components/PostFooterHome.jsx.
 */
import { Link } from "react-router-dom";
import { featuredWork } from "../../data/homeShowcase";
import { projectsCta } from "../../data/home";

const FeaturedWork = () => (
  <section className="mb-10 text-left">
    <ul className="px-panel divide-y-[3px] divide-[#3b4176]">
      {featuredWork.map((p) => {
        const Icon = p.icon;
        return (
          <li key={p.id} className="flex items-start gap-4 p-4 sm:p-5">
            <div className="grid aspect-video w-20 flex-none place-items-center overflow-hidden border-2 border-[#3b4176] bg-[#0b0f1f] sm:w-28">
              {p.image ? (
                <img
                  src={p.image}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              ) : (
                Icon && <Icon aria-hidden="true" className="h-7 w-7 text-[#5ce1e6]" />
              )}
            </div>
            <div className="min-w-0 flex-1">
              <h3 className="break-words text-xl leading-tight text-white">{p.title}</h3>
              <p className="mt-1 text-sm text-white/80">{p.desc}</p>
              {p.private && (
                <p className="mt-2 text-sm text-[#ffd166]">Private repository</p>
              )}
              {p.href && (
                <a
                  href={p.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-link"
                >
                  Code on GitHub <span aria-hidden="true">↗</span>
                  <span className="sr-only"> for {p.title}</span>
                </a>
              )}
            </div>
          </li>
        );
      })}
    </ul>
    <div className="text-center">
      <Link to={projectsCta.to} className="px-link">
        {projectsCta.label}
      </Link>
    </div>
  </section>
);

export default FeaturedWork;
