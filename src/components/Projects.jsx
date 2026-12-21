import React, { useState, useMemo, useCallback, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { FiMaximize2, FiX, FiChevronDown, FiChevronLeft, FiChevronRight } from "react-icons/fi";

import so1 from "../assest/so1.jpg";
import so2 from "../assest/so2.jpg";
import so3 from "../assest/so3.png";
import so4 from "../assest/so4.png";
import so6 from "../assest/so6.jpg";
import so7 from "../assest/so7.jpg";
import so8 from "../assest/so8.png";
import so9 from "../assest/so9.png";
import so10 from "../assest/so10.jpg";
import so11 from "../assest/so11.jpg";
import so12 from "../assest/so12.png";
import so13 from "../assest/so13.jpg";
import so14 from "../assest/so14.png";
import so15 from "../assest/so15.jpg";
import so16 from "../assest/so16.jpg";
import so17 from "../assest/so17.png";
import so18 from "../assest/so18.jpg";
import so19 from "../assest/so19.jpg";
import so20 from "../assest/so20.jpg";
import so21 from "../assest/so21.png";
import so22 from "../assest/so22.png";
import so23 from "../assest/so23.jpg";
import so24 from "../assest/so24.png";
import so25 from "../assest/so25.jpg";
import so26 from "../assest/so26.jpg";
import so27 from "../assest/so27.png";
import so28 from "../assest/so28.png";
import so30 from "../assest/so30.png";
import so31 from "../assest/so31.png";
import so32 from "../assest/so32.png";
import so33 from "../assest/so33.png";
import so34 from "../assest/so34.jpg";
import so35 from "../assest/so35.jpg";
import so36 from "../assest/so36.jpg";
import so37 from "../assest/so37.jpg";
import so38 from "../assest/so38.jpg";
import so39 from "../assest/so39.jpg";
import so40 from "../assest/so40.jpg";
import so41 from "../assest/so41.jpg";
import so42 from "../assest/so42.jpg";
import so43 from "../assest/so43.png";
import so44 from "../assest/so44.png";
import so45 from "../assest/so45.png";
import so46 from "../assest/so46.jpeg";
import so47 from "../assest/so47.png";
import so48 from "../assest/so48.png";
import so49 from "../assest/so49.png";
import so50 from "../assest/so50.png";
import so51 from "../assest/so51.png";
import so52 from "../assest/so52.png";
import so53 from "../assest/so53.png";
import so54 from "../assest/so54.jpeg";
import so55 from "../assest/so55.png";
import so56 from "../assest/so56.png";
import so57 from "../assest/so57.jpg";
import so58 from "../assest/so58.jpg";
import so59 from "../assest/so59.jpg";
import so60 from "../assest/so60.png";
import so61 from "../assest/so61.png";
import so62 from "../assest/so62.png";
import so63 from "../assest/so63.png";
import so64 from "../assest/so64.png";
import so65 from "../assest/so65.png";
import so67 from "../assest/so67.png";
import so68 from "../assest/so68.png";

import "./Projects.css";

const MOTION_VIDS = Array.from({ length: 23 }, (_, i) => `/motion/Ved${i + 1}.mp4`);
const BRAND_PDFS = ["/branding/logo1.pdf", "/branding/logo2.pdf"];
const BRAND_VID = "/branding/icone.mp4";

const SOCIAL_IMGS = [
  so1, so2, so3, so4, so6, so7, so8, so9, so10,
  so11, so12, so13, so14, so15, so16, so17, so18, so19,so20,so21,so22,so23,so24,so25,so26,so27,so28,so30,
  so31, so32, so33, so34, so35, so36, so37, so38, so39, so40, so41, so42, so43, so44, so45, so46, so47, so48, so49, so50, so51, so52, so53, so54, so55, so56, so57, so58, so59, so60, so61, so62, so63, so64, so65, so67, so68
];

const ALL_PROJECTS = [
  ...MOTION_VIDS.map((src, i) => ({
    id: `m${i}`, category: "motion", type: "video", src,
  })),
  ...SOCIAL_IMGS.map((src, i) => ({
    id: `s${i}`, category: "social", type: "image", src,
  })),
  ...BRAND_PDFS.map((src, i) => ({
    id: `bp${i}`, category: "branding", type: "pdf", src,
  })),
  { id: "bv0", category: "branding", type: "video", src: BRAND_VID },
];

const TABS = ["All", "Motion", "Social", "Branding"];

const EASE = [0.22, 1, 0.36, 1];
const SPRING = { type: "spring", stiffness: 170, damping: 24, mass: 0.9 };
const VISIBLE = 3; // cards rendered on each side of the centre one

/* Shortest signed distance from the active card, wrapping round the ends. */
const offsetOf = (i, active, n) => {
  let d = i - active;
  if (d > n / 2) d -= n;
  if (d < -n / 2) d += n;
  return d;
};

/* Where a card sits in the coverflow, given its distance from the centre. */
const pose = d => {
  const a = Math.abs(d);
  const s = Math.sign(d);
  return {
    x: `${s * (a === 0 ? 0 : 64 + (a - 1) * 32)}%`,
    z: -a * 170,
    rotateY: -s * Math.min(a, 1) * 50,
    scale: a === 0 ? 1 : 0.9,
    opacity: a >= VISIBLE ? 0 : 1 - a * 0.2,
    filter: `brightness(${a === 0 ? 1 : 0.5})`,
  };
};

const INTRO = { x: "0%", z: -420, rotateY: 0, scale: 0.6, opacity: 0, filter: "brightness(0.5)" };

function CarouselCard({ proj, d, imageIndex, settled, onSelect, onOpen }) {
  const videoRef = useRef(null);
  const isCenter = d === 0;
  const a = Math.abs(d);

  // A video that leaves the centre stops playing.
  useEffect(() => {
    const v = videoRef.current;
    if (!isCenter && v && !v.paused) v.pause();
  }, [isCenter]);

  const isImage = proj.type === "image";
  const openable = isCenter && isImage;

  return (
    <div className="cf-slot" style={{ zIndex: 10 - a }}>
      <motion.div
        className={`cf-card cf-card--${proj.type}${isCenter ? " is-center" : ""}`}
        initial={settled ? { ...pose(d), opacity: 0 } : INTRO}
        animate={pose(d)}
        transition={{ ...SPRING, delay: settled ? 0 : a * 0.08 + 0.1 }}
        style={{ transformPerspective: 1300 }}
        aria-hidden={a >= VISIBLE ? true : undefined}
        {...(openable && {
          role: "button",
          tabIndex: 0,
          "aria-label": `Open image ${imageIndex + 1}`,
          onClick: e => onOpen(imageIndex, e.currentTarget),
          onKeyDown: e => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              onOpen(imageIndex, e.currentTarget);
            }
          },
        })}
      >
        {isImage && (
          <div className="cf-media">
            <img src={proj.src} alt="" loading="lazy" draggable={false} />
            {isCenter && (
              <div className="proj-overlay">
                <div className="proj-expand"><FiMaximize2 /></div>
              </div>
            )}
          </div>
        )}

        {proj.type === "video" && (
          <div className="cf-media">
            <video ref={videoRef} controls={isCenter} preload="metadata" playsInline>
              <source src={`${proj.src}#t=0.1`} type="video/mp4" />
            </video>
          </div>
        )}

        {proj.type === "pdf" && (
          <div className="cf-media cf-media--pdf">
            <iframe src={proj.src} title={proj.id} tabIndex={isCenter ? 0 : -1} />
          </div>
        )}

        <span className="proj-badge">{proj.category}</span>

        {/* Side cards: one click brings them to the centre */}
        {!isCenter && (
          <button
            className="cf-select"
            tabIndex={-1}
            aria-hidden="true"
            onClick={onSelect}
          />
        )}
      </motion.div>
    </div>
  );
}

function Coverflow({ items, active, onChange, onOpen, imageIndexById }) {
  const n = items.length;
  const [settled, setSettled] = useState(false);
  const panned = useRef(false);

  useEffect(() => {
    const t = setTimeout(() => setSettled(true), 900);
    return () => clearTimeout(t);
  }, []);

  const go = useCallback(step => onChange((active + step + n * 10) % n), [active, n, onChange]);

  const onKeyDown = e => {
    if (e.target !== e.currentTarget) return; // let the centre card / video handle their own keys
    if (e.key === "ArrowRight") { e.preventDefault(); go(1); }
    else if (e.key === "ArrowLeft") { e.preventDefault(); go(-1); }
  };

  const onPanStart = e => {
    // Scrubbing a video or scrolling a PDF is not a swipe.
    panned.current = !(e.target instanceof Element && e.target.closest("video, iframe"));
  };

  const onPanEnd = (e, info) => {
    if (!panned.current) return;
    const swipe = info.offset.x + info.velocity.x * 0.15;
    const steps = Math.max(-4, Math.min(4, Math.round(-swipe / 140)));
    if (steps !== 0) go(steps);
    setTimeout(() => { panned.current = false; }, 0);
  };

  if (n === 0) {
    return <p className="proj-empty">No items in this category.</p>;
  }

  return (
    <div className="coverflow">
      <motion.div
        className="cf-stage"
        role="region"
        aria-roledescription="carousel"
        aria-label="Projects carousel"
        tabIndex={0}
        onKeyDown={onKeyDown}
        onPanStart={onPanStart}
        onPanEnd={onPanEnd}
        onClickCapture={e => {
          if (panned.current) { e.stopPropagation(); e.preventDefault(); }
        }}
      >
        {items.map((proj, i) => {
          const d = offsetOf(i, active, n);
          if (Math.abs(d) > VISIBLE) return null;
          return (
            <CarouselCard
              key={proj.id}
              proj={proj}
              d={d}
              settled={settled}
              imageIndex={imageIndexById.get(proj.id)}
              onSelect={() => onChange(i)}
              onOpen={onOpen}
            />
          );
        })}
      </motion.div>

      <div className="cf-controls">
        <button className="cf-arrow" aria-label="Previous project" onClick={() => go(-1)} disabled={n < 2}>
          <FiChevronLeft />
        </button>
        <div className="cf-progress" aria-hidden="true">
          <motion.span
            className="cf-progress-fill"
            animate={{ scaleX: (active + 1) / n }}
            transition={{ type: "spring", stiffness: 200, damping: 30 }}
          />
        </div>
        <span className="cf-counter" data-testid="carousel-counter" aria-live="polite">
          {active + 1} / {n}
        </span>
        <button className="cf-arrow" aria-label="Next project" onClick={() => go(1)} disabled={n < 2}>
          <FiChevronRight />
        </button>
      </div>
    </div>
  );
}

const slide = {
  enter: dir => ({ x: dir * 140, opacity: 0, scale: 0.96 }),
  center: { x: 0, opacity: 1, scale: 1 },
  exit: dir => ({ x: dir * -140, opacity: 0, scale: 0.96 }),
};

function Projects() {
  const [tab, setTab] = useState("All");
  const [active, setActive] = useState(0);
  const [lightbox, setLightbox] = useState(null); // { index, dir, origin }
  const [showMore, setShowMore] = useState(false);
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.08 });
  const openerRef = useRef(null);
  const closeRef = useRef(null);

  const filtered = useMemo(
    () => (tab === "All" ? ALL_PROJECTS : ALL_PROJECTS.filter(p => p.category === tab.toLowerCase())),
    [tab]
  );

  const images = useMemo(() => filtered.filter(p => p.type === "image"), [filtered]);
  const imageIndexById = useMemo(
    () => new Map(images.map((p, i) => [p.id, i])),
    [images]
  );
  const count = images.length;

  const changeTab = t => {
    setTab(t);
    setActive(0);
  };

  const openLightbox = (index, el) => {
    openerRef.current = el;
    const r = el.getBoundingClientRect();
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    // Start the preview where the card sits, so it grows out of it.
    const origin = {
      x: r.left + r.width / 2 - vw / 2,
      y: r.top + r.height / 2 - vh / 2,
      scale: Math.max(0.2, r.width / Math.min(vw * 0.92, 1000)),
    };
    setLightbox({ index, dir: 0, origin });
  };

  const closeLightbox = useCallback(() => setLightbox(null), []);

  const nav = useCallback(
    dir => setLightbox(lb => lb && { ...lb, dir, index: (lb.index + dir + count) % count }),
    [count]
  );

  // Keep the carousel on whatever image the lightbox is showing.
  const lightboxId = lightbox ? images[lightbox.index]?.id : null;
  useEffect(() => {
    if (!lightboxId) return;
    const i = filtered.findIndex(p => p.id === lightboxId);
    if (i !== -1) setActive(i);
  }, [lightboxId, filtered]);

  const isOpen = lightbox !== null;

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKey = e => {
      if (e.key === "Escape") closeLightbox();
      else if (e.key === "ArrowRight") nav(1);
      else if (e.key === "ArrowLeft") nav(-1);
    };
    window.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      // The centre card may have changed while the lightbox was open: focus whichever is there now.
      const target = document.querySelector(".cf-card.is-center[role='button']") || openerRef.current;
      target?.focus?.({ preventScroll: true });
    };
  }, [isOpen, nav, closeLightbox]);

  return (
    <section id="projects" className="projects" ref={ref}>
      <div className="section-header">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="section-tag">Portfolio</p>
          <h2 className="section-title">
            My <span>Creative Work</span>
          </h2>
        </motion.div>
      </div>

      <div className="projects-inner">

        {/* Featured main video */}
        <motion.div
          className="main-video-wrap"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <video
            className="main-video"
            controls
            preload="metadata"
          >
            <source src="/motion/Main.mp4" type="video/mp4" />
          </video>
          <span className="main-video-label">Featured Work</span>
        </motion.div>

        {/* See More button */}
        {!showMore && (
          <motion.div
            className="see-more-wrap"
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <button className="btn-see-more" onClick={() => setShowMore(true)}>
              See More
              <FiChevronDown className="see-more-icon" />
            </button>
          </motion.div>
        )}

        {/* Tabs + carousel revealed on click */}
        <AnimatePresence>
          {showMore && (
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.55, ease: EASE }}
            >
              {/* Filter tabs — the active pill slides between them */}
              <div className="filter-row" role="tablist" aria-label="Filter projects">
                {TABS.map(t => (
                  <button
                    key={t}
                    role="tab"
                    aria-selected={tab === t}
                    className={`filter-btn${tab === t ? " active" : ""}`}
                    onClick={() => changeTab(t)}
                  >
                    {tab === t && (
                      <motion.span
                        layoutId="filter-pill"
                        className="filter-pill"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      />
                    )}
                    <span className="filter-label">{t}</span>
                  </button>
                ))}
              </div>

              {/* Re-mounting on tab change replays the fly-in */}
              <Coverflow
                key={tab}
                items={filtered}
                active={active}
                onChange={setActive}
                onOpen={openLightbox}
                imageIndexById={imageIndexById}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && images[lightbox.index] && (
          <motion.div
            className="lightbox"
            role="dialog"
            aria-modal="true"
            aria-label="Image preview"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={closeLightbox}
          >
            <button
              ref={closeRef}
              className="lightbox-close"
              onClick={closeLightbox}
              aria-label="Close preview"
            >
              <FiX />
            </button>

            {count > 1 && (
              <button
                className="lightbox-nav lightbox-nav--prev"
                aria-label="Previous image"
                onClick={e => { e.stopPropagation(); nav(-1); }}
              >
                <FiChevronLeft />
              </button>
            )}

            <motion.div
              className="lightbox-content"
              initial={{ ...lightbox.origin, opacity: 0 }}
              animate={{ x: 0, y: 0, scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0, transition: { duration: 0.2 } }}
              transition={{ type: "spring", stiffness: 240, damping: 28 }}
              onClick={e => e.stopPropagation()}
            >
              <AnimatePresence initial={false} custom={lightbox.dir} mode="popLayout">
                <motion.img
                  key={images[lightbox.index].id}
                  src={images[lightbox.index].src}
                  alt={`Project ${lightbox.index + 1} of ${count}`}
                  custom={lightbox.dir}
                  variants={slide}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.4, ease: EASE }}
                  drag={count > 1 ? "x" : false}
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.5}
                  onDragEnd={(e, info) => {
                    if (info.offset.x < -80) nav(1);
                    else if (info.offset.x > 80) nav(-1);
                  }}
                  draggable={false}
                />
              </AnimatePresence>
            </motion.div>

            {count > 1 && (
              <button
                className="lightbox-nav lightbox-nav--next"
                aria-label="Next image"
                onClick={e => { e.stopPropagation(); nav(1); }}
              >
                <FiChevronRight />
              </button>
            )}

            <span className="lightbox-counter" data-testid="lightbox-counter" aria-live="polite">
              {lightbox.index + 1} / {count}
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

export default Projects;
