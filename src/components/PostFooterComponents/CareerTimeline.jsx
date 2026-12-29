/**
 * What: the home post-footer's experience section: the quest log plus a link
 * to the full Experience page.
 * Data from: src/data/home.js (experienceCta); roles come via QuestLog.
 * Used by: src/components/PostFooterHome.jsx.
 */
import { Link } from "react-router-dom";
import { experienceCta } from "../../data/home";
import QuestLog from "../QuestLog";

const CareerTimeline = () => (
  <section className="mb-10 text-left">
    <QuestLog />
    <div className="text-center">
      <Link to={experienceCta.to} className="px-link">
        {experienceCta.label}
      </Link>
    </div>
  </section>
);

export default CareerTimeline;
