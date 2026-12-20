import React, { useRef, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { FiExternalLink } from "react-icons/fi";
import miegos from "../assest/results/miegos.jpg";
import lucent from "../assest/results/lucent.jpg";
import retree from "../assest/results/retree.jpg";
import outgreens from "../assest/results/outgreens.jpg";
import "./Results.css";

// `views` is the total from the "Q3 at a glance" page of each report,
// and `preview` is an image of that same page.
const RESULTS = [
  { id: "lucent", name: "Lucent", views: "264.3K", preview: lucent, file: "Lucent Q3 2026 Social Media Report.pdf" },
  { id: "outgreens", name: "Outgreens", views: "14.9K", preview: outgreens, file: "Outgreens Q3 2026 Social Media Report (1).pdf" },
  { id: "retree", name: "Retree", views: "135.5K", preview: retree, file: "retree_report_Q3.pdf" },
  { id: "miegos", name: "Miegos", views: "399.8K", preview: miegos, file: "تقرير_الربع_الثالث_ميجوس (1).pdf" },
];

const EASE = [0.22, 1, 0.36, 1];

function Results() {
  const [active, setActive] = useState(0);
  const tabRefs = useRef([]);
  const reduceMotion = useReducedMotion();
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.25 });
  const current = RESULTS[active];

  const onKeyDown = (e) => {
    const last = RESULTS.length - 1;
    const next = {
      ArrowRight: active === last ? 0 : active + 1,
      ArrowLeft: active === 0 ? last : active - 1,
      Home: 0,
      End: last,
    }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  const draw = (delay, duration) => ({
    initial: reduceMotion ? false : { pathLength: 0, opacity: 0 },
    animate: inView || reduceMotion ? { pathLength: 1, opacity: 1 } : {},
    transition: {
      pathLength: { delay, duration, ease: "easeInOut" },
      opacity: { delay, duration: 0.01 },
    },
  });

  return (
    <div className="results" id="results" ref={ref}>
      <div className="results-head">
        <h3 className="results-title">See the results</h3>
        <svg
          className="results-arrow"
          viewBox="0 0 120 84"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="results-arrow-stroke" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="110" y2="84">
              <stop stopColor="#8b5cf6" />
              <stop offset="1" stopColor="#ec4899" />
            </linearGradient>
          </defs>
          <motion.path
            d="M4 26 C 30 6, 62 8, 64 28 C 66 46, 42 46, 46 28 C 51 8, 94 10, 94 74"
            {...draw(0.2, 0.9)}
          />
          <motion.path d="M80 60 L 94 76 L 107 59" {...draw(1.05, 0.3)} />
        </svg>
      </div>

      <motion.div
        className="results-panel"
        initial={reduceMotion ? false : { opacity: 0, y: 28 }}
        animate={inView || reduceMotion ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, delay: 0.55, ease: EASE }}
      >
        <div className="results-tabs" role="tablist" aria-label="Client results" onKeyDown={onKeyDown}>
          {RESULTS.map((r, i) => (
            <button
              key={r.id}
              ref={(el) => { tabRefs.current[i] = el; }}
              type="button"
              role="tab"
              id={`result-tab-${r.id}`}
              aria-selected={i === active}
              aria-controls="result-panel"
              tabIndex={i === active ? 0 : -1}
              className={`results-tab${i === active ? " active" : ""}`}
              onClick={() => setActive(i)}
            >
              <span className="results-tab-name">{r.name}</span>
              <span className="results-tab-views">{r.views} views</span>
              {i === active && (
                <motion.span
                  className="results-tab-line"
                  layoutId="results-tab-line"
                  transition={{ duration: reduceMotion ? 0 : 0.35, ease: EASE }}
                />
              )}
            </button>
          ))}
        </div>

        <div id="result-panel" role="tabpanel" aria-labelledby={`result-tab-${current.id}`}>
          <a
            className="results-report"
            href={`/result/${encodeURIComponent(current.file)}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="results-preview">
              <AnimatePresence initial={false}>
                <motion.img
                  key={current.id}
                  src={current.preview}
                  alt={`${current.name} Q3 2026 summary: ${current.views} total views`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: reduceMotion ? 0 : 0.35 }}
                />
              </AnimatePresence>
            </span>
            <span className="results-open">
              <span>{current.name}, Q3 2026</span>
              <span className="results-open-action">
                Open full report <FiExternalLink aria-hidden="true" />
              </span>
            </span>
          </a>
        </div>
      </motion.div>
    </div>
  );
}

export default Results;
