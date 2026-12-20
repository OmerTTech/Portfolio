import React, { useEffect, useRef, useState } from "react";
import { motion, useInView, useMotionValue, useSpring, animate } from "motion/react";

export const ease = [0.22, 1, 0.36, 1];

// Fades and lifts children into view once.
export const Reveal = ({ children, delay = 0, y = 40, className = "", as = "div" }) => {
  const Comp = motion[as] || motion.div;
  return (
    <Comp
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.9, delay, ease }}
    >
      {children}
    </Comp>
  );
};

// Splits text into words that rise in one after another. The parent must
// drive the "show" variant (whileInView on the parent), because the words
// themselves sit inside overflow-hidden masks and never "intersect".
export const WordsReveal = ({ text, className = "", delay = 0 }) => (
  <span className={className}>
    {text.split(" ").map((word, i) => (
      <span key={i} className="inline-block overflow-hidden align-bottom pb-[0.12em] -mb-[0.12em]">
        <motion.span
          className={`inline-block ${className}`}
          variants={{ hidden: { y: "110%" }, show: { y: 0, transition: { duration: 0.9, delay: delay + i * 0.07, ease } } }}
        >
          {word}&nbsp;
        </motion.span>
      </span>
    ))}
  </span>
);

export const SectionHeading = ({ eyebrow, title, accent, center = false }) => (
  <div className={`mb-14 ${center ? "text-center flex flex-col items-center" : ""}`}>
    <Reveal>
      <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-violet-200/90">
        <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-violet-400 to-cyan-300" />
        {eyebrow}
      </span>
    </Reveal>
    <motion.h2
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-60px" }}
      className="mx-display mt-5 text-4xl font-bold leading-[1.05] sm:text-5xl md:text-6xl"
    >
      <WordsReveal text={title} />
      <WordsReveal text={accent} className="mx-gradient-text" delay={0.15} />
    </motion.h2>
  </div>
);

// Card with a light that follows the cursor.
export const SpotlightCard = ({ children, className = "", ...rest }) => {
  const ref = useRef(null);
  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect();
    ref.current.style.setProperty("--mx", `${e.clientX - r.left}px`);
    ref.current.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  return (
    <div ref={ref} onMouseMove={onMove} className={`mx-card mx-spotlight ${className}`} {...rest}>
      {children}
    </div>
  );
};

// Element that is gently pulled toward the cursor.
export const Magnetic = ({ children, strength = 0.35, className = "" }) => {
  const ref = useRef(null);
  const x = useSpring(useMotionValue(0), { stiffness: 200, damping: 15, mass: 0.3 });
  const y = useSpring(useMotionValue(0), { stiffness: 200, damping: 15, mass: 0.3 });
  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * strength);
    y.set((e.clientY - (r.top + r.height / 2)) * strength);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };
  return (
    <motion.div ref={ref} onMouseMove={onMove} onMouseLeave={reset} style={{ x, y }} className={`inline-block ${className}`}>
      {children}
    </motion.div>
  );
};

// Counts from 0 to value when scrolled into view.
export const CountUp = ({ value, suffix = "" }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [display, setDisplay] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, value, {
      duration: 1.8,
      ease,
      onUpdate: (v) => setDisplay(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, value]);
  return (
    <span ref={ref}>
      {display}
      {suffix}
    </span>
  );
};

// 3D tilt on hover.
export const Tilt = ({ children, className = "", max = 10 }) => {
  const ref = useRef(null);
  const rx = useSpring(0, { stiffness: 150, damping: 15 });
  const ry = useSpring(0, { stiffness: 150, damping: 15 });
  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    ry.set(px * max * 2);
    rx.set(-py * max * 2);
  };
  const reset = () => {
    rx.set(0);
    ry.set(0);
  };
  return (
    <div style={{ perspective: 1000 }} className={className}>
      <motion.div
        ref={ref}
        onMouseMove={onMove}
        onMouseLeave={reset}
        style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
        className="h-full w-full"
      >
        {children}
      </motion.div>
    </div>
  );
};

export const scrollToId = (id) => {
  const el = document.getElementById(id);
  if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - (id === "home" ? 0 : 80), behavior: "smooth" });
};
