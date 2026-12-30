/**
 * What: desktop footer bar: Resume, GitHub and LinkedIn buttons and a copy-to-
 * clipboard email button (hidden below 768px, where the same links live in
 * the Navbar's mobile pause menu instead).
 * Data from: src/data/siteConfig.js (socialMedia, contactInfo); email icon
 * from ../assets.
 * Used by: src/App.jsx.
 */
import { FaFileAlt } from "react-icons/fa";
import styles from "../style";
import { socialMedia, contactInfo } from "../data/siteConfig";
import { motion } from 'framer-motion';
import { email } from '../assets';
import useCopyToast from "../hooks/useCopyToast";
import CopyToast from "./CopyToast";

const Footer = () => {
  const { copied, copy } = useCopyToast();

  const hoverVariants = {
    hover: {
      scale: 1.1,
      transition: { duration: 0.3, ease: 'easeInOut' },
    },
  };

  return (
    <section className={`${styles.flexCenter} py-4  px-8 flex-col mt-auto`}>
      <div className="w-full flex flex-col sm:flex-row justify-between items-center ">
        {/* Resume, GitHub and LinkedIn. Hidden below 768px, where they live in
            the mobile pause menu instead. */}
        <div className="hidden sm:flex gap-3 z-10">
          {[{ label: "Resume", link: contactInfo.resumeUrl, icon: FaFileAlt }, ...socialMedia].map(
            ({ label, link, icon: Icon }) => (
              <motion.a
                key={label}
                href={link}
                target="_blank"
                rel="noopener noreferrer"
                whileHover="hover"
                variants={hoverVariants}
                className="rock-surface flex min-h-[44px] items-center gap-2 px-4 text-sm text-white pixel-shadow"
              >
                {Icon && <Icon aria-hidden="true" className="h-5 w-5" />}
                {label}
              </motion.a>
            ),
          )}
        </div>

        {/* Email — copies the address instead of relying on a mailto: link
            (unreliable across visitors without a mail client configured). */}
        <motion.div
          whileHover="hover"
          variants={hoverVariants}
          className="sm:mb-0"
        >
          <button
            type="button"
            onClick={() => copy(contactInfo.email)}
            className="flex min-h-[44px] items-center text-white rock-surface text-sm px-4 pixel-shadow"
          >
            <img src={email} alt="Email Icon" loading="lazy" decoding="async" className="w-[25px] h-[15px] mr-2" />
            {contactInfo.email}
          </button>
        </motion.div>
      </div>

      <CopyToast show={copied} message={contactInfo.copiedMessage} />
    </section>
  );
};

export default Footer;
