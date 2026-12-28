/**
 * What: the hero block on the Home page — eyebrow text, name, and a
 * typewriter effect that cycles through `hero.titles` (types, pauses,
 * deletes, moves to the next title) plus a blinking cursor.
 * Data from: src/data/home.js (`hero`).
 * Used by: src/pages/Home.jsx.
 */
import { useState, useEffect, useRef } from "react";
import styles from "../style";
import { hero } from "../data/home";

const titles = hero.titles;

const CentreBlock = () => {
  const [titleText, setTitleText] = useState("");
  const [showCursor, setShowCursor] = useState(true);
  const [titleIndex, setTitleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const typingRef = useRef();

  useEffect(() => {
    const pauseBeforeDelete = 2000;
    const pauseBeforeNext = 2000;

    const typeTitle = () => {
      if (!deleting) {
        if (charIndex < titles[titleIndex].length) {
          setTitleText(titles[titleIndex].substring(0, charIndex + 1));
          setCharIndex((prev) => prev + 1);
          typingRef.current = setTimeout(typeTitle, 50);
        } else {
          typingRef.current = setTimeout(() => {
            setDeleting(true);
            typeTitle();
          }, pauseBeforeDelete);
        }
      } else {
        if (charIndex > 0) {
          setTitleText(titles[titleIndex].substring(0, charIndex - 1));
          setCharIndex((prev) => prev - 1);
          typingRef.current = setTimeout(typeTitle, 50);
        } else {
          setDeleting(false);
          setTitleIndex((prevIndex) => (prevIndex + 1) % titles.length);
          setCharIndex(0);
          typingRef.current = setTimeout(typeTitle, pauseBeforeNext);
        }
      }
    };

    typingRef.current = setTimeout(typeTitle, 25);

    return () => {
      if (typingRef.current) {
        clearTimeout(typingRef.current);
      }
    };
  }, [charIndex, titleIndex, deleting]);

  useEffect(() => {
    const cursorBlinkInterval = setInterval(() => {
      setShowCursor((prev) => !prev);
    }, 500);

    return () => clearInterval(cursorBlinkInterval);
  }, []);

  return (
    <section
      id="home"
      className={`relative flex items-start px-3 sm:px-0 ${styles.paddingY}`}
    >
      <div className={`${styles.flexStart} flex-col xl:px-0`}>
        <div>
          <p className="text-left font-source-code-pro font-semibold uppercase tracking-[0.25em] text-white text-sm sm:text-base mb-2 pixel-shadow">
            {hero.eyebrow}
          </p>
          <h1 className="text-left font-source-code-pro font-bold text-white md:mr-10 text-[clamp(36px,11.5vw,80px)] leading-[1.05] mb-3 sm:mb-5 pixel-shadow">
            {hero.name.first} {hero.name.last}
          </h1>
          <p className="font-source-code-pro font-normal text-white md:mr-10 md:text-[30px] text-[25px] mb-2 sm:mb-3 pixel-shadow">
            {hero.prefix}
            {titleText}
            <span style={{ opacity: showCursor ? 1 : 0 }}>|</span>
          </p>
          <p className="font-source-code-pro font-normal text-white md:mr-10 md:text-[22px] text-[18px] pixel-shadow">
            {hero.location}
          </p>
        </div>
      </div>
    </section>
  );
};

export default CentreBlock;
