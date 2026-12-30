/**
 * What: the About page: intro with photo, story, at-a-glance numbers and a
 * closing call to action. (Certifications live on the Experience page.)
 * Data from: src/data/about.js (aboutPage).
 * Used by: src/App.jsx, lazy-loaded on the /about route.
 */
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { aboutPage } from "../data/about";
import { pageFade } from "../utils/motion";

const { photo, title, intro, facts, story, glance, cta } = aboutPage;

const About = () => (
  <motion.div
    {...pageFade}
    className="mx-auto w-[min(92vw,1024px)] space-y-8 py-8 text-left sm:py-12"
  >
    <section className="px-panel flex flex-col gap-6 p-6 sm:flex-row sm:items-center sm:gap-8 sm:p-9">
      <img
        src={photo}
        alt="Kedar Ghadyalji"
        decoding="async"
        className="h-28 w-28 flex-none border-[3px] border-[#3b4176] object-cover sm:h-44 sm:w-44"
      />
      <div className="min-w-0 flex-1">
        <h1 className="text-4xl leading-tight text-white sm:text-5xl">{title}</h1>
        <p className="mt-3 text-base text-white/80 sm:text-lg">{intro}</p>
        <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-1 text-sm text-[#7de7eb]">
          {facts.map((f) => (
            <li key={f} className="flex items-center gap-2">
              <span aria-hidden="true" className="h-2 w-2 bg-[#5ce1e6]" />
              {f}
            </li>
          ))}
        </ul>
      </div>
    </section>

    <section>
      <h2 className="mb-4 text-3xl text-white pixel-shadow">{glance.heading}</h2>
      <dl className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {glance.stats.map((s) => (
          <div key={s.label} className="px-panel flex flex-col-reverse justify-end p-5 text-center">
            <dt className="mt-2 text-sm text-white/80">{s.label}</dt>
            <dd className="font-pixel text-5xl leading-none text-[#5ce1e6]">
              {s.value}
            </dd>
          </div>
        ))}
      </dl>
    </section>

    <section className="px-panel p-6 sm:p-9">
      <h2 className="mb-3 text-3xl text-white">{story.heading}</h2>
      <div className="space-y-4 text-base leading-relaxed text-white/85">
        {story.paragraphs.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>
    </section>

    <section className="px-panel p-6 sm:p-9">
      <h2 className="mb-4 text-2xl text-white">{glance.workedWithHeading}</h2>
      <ul className="grid gap-3 ss:grid-cols-3">
        {glance.logos.map((l) => {
          const BrandIcon = l.logo;
          return (
            <li
              key={l.alt}
              className="flex items-center gap-3 border-2 border-[#3b4176] bg-[#0b0f1f] p-3"
            >
              <span className="grid h-10 w-10 flex-none place-items-center">
                {BrandIcon ? (
                  <BrandIcon
                    aria-hidden="true"
                    className="h-8 w-8"
                    style={{ color: l.color }}
                  />
                ) : (
                  <img src={l.src} alt="" className="h-full w-full object-contain" />
                )}
              </span>
              <span className="text-sm text-white/85">{l.alt}</span>
            </li>
          );
        })}
      </ul>
      <Link to={glance.cta.to} className="px-link mt-2">
        {glance.cta.label}
      </Link>
    </section>

    <section className="px-panel flex flex-col items-start justify-between gap-5 p-6 sm:flex-row sm:items-center">
      <div>
        <h2 className="text-3xl text-white">{cta.title}</h2>
        <p className="mt-1 text-base text-white/80">{cta.body}</p>
      </div>
      <Link
        to={cta.to}
        className="bg-blue-gradient inline-flex min-h-[44px] flex-none items-center px-6 py-3 text-lg text-black"
      >
        {cta.label}
      </Link>
    </section>
  </motion.div>
);

export default About;
