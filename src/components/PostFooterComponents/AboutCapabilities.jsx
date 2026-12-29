/**
 * What: two home post-footer sections: the About intro panel and the
 * "What I do" list.
 * Data from: src/data/home.js (aboutIntro, whatIDo); photo from
 * /public/Kedar.png.
 * Used by: src/components/PostFooterHome.jsx.
 */
import { Link } from "react-router-dom";
import { aboutIntro, whatIDo } from "../../data/home";
import Kedar from "/Kedar.png";

const AboutCapabilities = () => (
  <>
    <section className="px-panel mb-10 flex flex-col items-start gap-5 p-6 text-left sm:flex-row sm:items-center sm:gap-6 sm:p-9">
      <img
        src={Kedar}
        alt="Kedar Ghadyalji"
        loading="lazy"
        decoding="async"
        className="h-28 w-28 flex-none border-[3px] border-[#3b4176] object-cover sm:h-44 sm:w-44"
      />
      <div className="flex-1">
        <h2 className="text-3xl leading-tight text-white sm:text-4xl">
          {aboutIntro.title}
        </h2>
        <p className="mt-2 text-base text-white/80 sm:text-lg">{aboutIntro.body}</p>
        <Link to={aboutIntro.ctaTo} className="px-link">
          {aboutIntro.ctaLabel}
        </Link>
      </div>
    </section>

    <section className="mb-10 text-left">
      <h2 className="mb-4 text-3xl text-white pixel-shadow sm:text-4xl">
        {whatIDo.heading}
      </h2>
      <ul className="px-panel grid gap-x-8 gap-y-6 p-6 sm:grid-cols-2">
        {whatIDo.cards.map((item) => {
          const Icon = item.logo;
          return (
            <li key={item.title} className="flex gap-4">
              <Icon aria-hidden="true" className="h-7 w-7 flex-none text-[#5ce1e6]" />
              <div>
                <h3 className="text-xl leading-tight text-white">{item.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-white/80">
                  {item.description}
                </p>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  </>
);

export default AboutCapabilities;
