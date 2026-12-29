/**
 * What: the last band of the home post-footer: the contact button and plain
 * links to the other pages.
 * Data from: src/data/home.js (contactBand, keepExploring).
 * Used by: src/components/PostFooterHome.jsx.
 */
import { Link } from "react-router-dom";
import { contactBand, keepExploring } from "../../data/home";

const KeepExploring = () => (
  <section className="mb-10 text-center">
    <h2 className="text-3xl text-white pixel-shadow sm:text-4xl">
      {contactBand.heading}
    </h2>
    <p className="mx-auto mt-3 max-w-xl text-base text-white/80 sm:text-lg">
      {contactBand.body}
    </p>
    <Link
      to={contactBand.ctaTo}
      className="bg-blue-gradient mt-6 inline-flex min-h-[44px] items-center px-7 py-3 text-lg text-black"
    >
      {contactBand.ctaLabel}
    </Link>
    <ul className="mt-6 flex flex-wrap justify-center gap-x-8">
      {keepExploring.map((l) => (
        <li key={l.to}>
          <Link to={l.to} className="px-link">
            {l.title}
          </Link>
        </li>
      ))}
    </ul>
  </section>
);

export default KeepExploring;
