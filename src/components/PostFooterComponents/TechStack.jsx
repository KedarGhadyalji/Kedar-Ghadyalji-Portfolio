/**
 * What: the tech stack as a game inventory: square slots, and a text box that
 * says where the selected item was used.
 * Data from: src/data/home.js (techStack).
 * Used by: src/components/PostFooterHome.jsx.
 */
import { useState } from "react";
import { techStack } from "../../data/home";

const TechStack = () => {
  const [selected, setSelected] = useState(techStack.items[0]);

  return (
    <section className="mb-14 text-left">
      <h2 className="text-3xl text-white pixel-shadow sm:text-4xl">
        {techStack.heading}
      </h2>
      <p className="mb-4 text-base text-white/80">{techStack.subtitle}</p>

      <div className="px-panel p-4">
        <ul className="grid grid-cols-3 gap-2 xs:grid-cols-4 ss:grid-cols-6 md:grid-cols-8">
          {techStack.items.map((item) => {
            const active = item.name === selected.name;
            return (
              <li key={item.name}>
                <button
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelected(item)}
                  className={`flex aspect-square w-full flex-col items-center justify-center gap-2 border-[3px] bg-[#0b0f1f] p-1 text-center text-xs text-white ${
                    active ? "border-[#5ce1e6]" : "border-[#2a2f55] hover:border-[#8f98b8]"
                  }`}
                >
                  {/* White tile so dark logos (GitHub, Vercel) stay visible. The radius
                      is arbitrary because the theme's rounded-* classes are square. */}
                  <span className="grid h-11 w-11 place-items-center rounded-[12px] bg-white p-2">
                    <img
                      src={item.logo}
                      alt=""
                      className={`h-full w-full ${item.darken ? "brightness-[0.65] saturate-150" : ""}`}
                    />
                  </span>
                  <span className="leading-tight">{item.name}</span>
                </button>
              </li>
            );
          })}
        </ul>
        <p
          aria-live="polite"
          className="mt-4 border-t-[3px] border-[#3b4176] pt-4 text-base text-white/85"
        >
          <span className="text-[#7de7eb]">{selected.name}:</span> {selected.where}
        </p>
      </div>
    </section>
  );
};

export default TechStack;
