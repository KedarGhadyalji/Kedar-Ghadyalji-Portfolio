/**
 * What: work experience shown as a game quest log: one window, one entry per
 * role, each marked as completed.
 * Data from: src/data/homeShowcase.js (careerTimeline).
 * Used by: src/pages/Experience.jsx and the home post-footer
 * (PostFooterComponents/CareerTimeline.jsx).
 */
import { careerTimeline } from "../data/homeShowcase";
import Bullet from "./Bullet";

const QuestLog = () => (
  <ol className="px-panel divide-y-[3px] divide-[#3b4176] text-left">
    {careerTimeline.map((job) => (
      <li key={job.id} className="p-5 sm:p-6">
        <div className="flex items-start gap-4">
          <img
            src={job.logo}
            alt=""
            className="h-10 w-10 flex-none border-2 border-[#3b4176] bg-[#0b0f1f] object-contain p-1"
          />
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4">
              <h3 className="text-2xl leading-tight text-white">{job.company}</h3>
              <p className="text-sm text-white/70">{job.period}</p>
            </div>
            <p className="text-sm text-[#7de7eb]">{job.subtitle}</p>
          </div>
        </div>
        <ul className="mt-4 space-y-2 text-sm text-white/85 sm:text-base">
          {job.bullets.map((b) => (
            <li key={b} className="flex gap-3">
              <span aria-hidden="true" className="flex-none text-emerald-300">
                ✓
              </span>
              <span>
                <Bullet text={b} />
              </span>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm text-white/70">Used: {job.tags.join(", ")}</p>
      </li>
    ))}
  </ol>
);

export default QuestLog;
