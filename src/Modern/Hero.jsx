import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { TypeAnimation } from "react-type-animation";
import { FiArrowRight, FiArrowDown, FiGithub, FiLinkedin, FiInstagram, FiMapPin } from "react-icons/fi";
import { SiReact, SiTypescript, SiElectron, SiNodedotjs } from "react-icons/si";
import { useSite } from "./siteContent";
import { Magnetic, scrollToId, ease } from "./ui";
import photo from "../Assets/HeaderBlob/OmerTTech.png";

const chips = [
  { icon: SiReact, label: "React", color: "#61dafb", pos: "left-[-8%] top-[18%]", d: 0 },
  { icon: SiTypescript, label: "TypeScript", color: "#3178c6", pos: "right-[-10%] top-[30%]", d: 1.2 },
  { icon: SiElectron, label: "Electron", color: "#9feaf9", pos: "left-[-4%] bottom-[16%]", d: 2.1 },
  { icon: SiNodedotjs, label: "Node.js", color: "#5fa04e", pos: "right-[-4%] bottom-[8%]", d: 0.6 },
];

const Hero = () => {
  const { lang, t: site, shared } = useSite();
  const t = site.hero;
  const socials = shared.socials;
  const roleSequence = (t.roles || []).filter(Boolean).flatMap((r) => [r, 1800]);
  // Scroll effects follow the hero's own height, not fixed pixels: on phones the
  // hero is much taller (photo above the text), so a fixed 500px fade hid the
  // name and buttons before they were even read.
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const yText = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const yPhoto = useTransform(scrollYProgress, [0, 1], [0, -50]);
  const fade = useTransform(scrollYProgress, [0, 0.6, 0.95], [1, 1, 0]);
  const fadeHint = useTransform(scrollYProgress, [0, 0.25], [1, 0]);

  const item = (i) => ({
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 1, delay: 0.35 + i * 0.12, ease },
  });

  return (
    <section ref={heroRef} id="home" className="relative flex min-h-[100svh] items-center px-5 pb-20 pt-32 sm:px-8">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-14 lg:grid-cols-[1.15fr_0.85fr]">
        <motion.div style={{ y: yText, opacity: fade }} className="order-2 lg:order-1">
          <motion.div {...item(0)} className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-emerald-400/20 bg-emerald-400/[0.07] px-4 py-2 text-sm text-emerald-200">
            <span className="mx-pulse" />
            {t.badge}
          </motion.div>

          <motion.p {...item(1)} className="text-lg text-slate-400 sm:text-xl">
            {t.hi}
          </motion.p>
          <motion.h1 {...item(2)} className="mx-display mt-4 pt-[0.12em] text-[2.9rem] font-bold leading-[1.05] sm:text-7xl lg:text-[5.4rem]">
            <span className="mx-gradient-text">{t.name}</span>
          </motion.h1>

          <motion.div {...item(3)} className="mx-display mt-5 h-10 text-2xl font-medium text-slate-200 sm:text-3xl">
            <TypeAnimation key={`${lang}-${roleSequence.join("|")}`} sequence={roleSequence.length ? roleSequence : [""]} repeat={Infinity} speed={45} deletionSpeed={65} cursor />
          </motion.div>

          <motion.p {...item(4)} className="mt-6 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg">
            {t.lead}
          </motion.p>

          <motion.div {...item(5)} className="mt-9 flex flex-wrap items-center gap-4">
            <Magnetic>
              <button onClick={() => scrollToId("work")} className="mx-btn-primary group">
                {t.ctaWork}
                <FiArrowRight className="transition-transform group-hover:translate-x-1" />
              </button>
            </Magnetic>
            <Magnetic>
              <button onClick={() => scrollToId("contact")} className="mx-btn-ghost">
                {t.ctaContact}
              </button>
            </Magnetic>
          </motion.div>

          <motion.div {...item(6)} className="mt-10 flex items-center gap-5 text-slate-400">
            {[
              [FiLinkedin, socials.linkedin, "LinkedIn"],
              [FiGithub, socials.github, "GitHub"],
              [FiInstagram, socials.instagram, "Instagram"],
            ].map(([Icon, href, label]) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-lg transition-all hover:-translate-y-1 hover:border-violet-400/50 hover:text-white hover:shadow-[0_8px_30px_-8px_rgba(139,92,246,0.8)]"
              >
                <Icon />
              </a>
            ))}
            <span className="ml-2 hidden items-center gap-2 text-sm sm:flex">
              <FiMapPin className="text-violet-300" /> {t.location}
            </span>
          </motion.div>
        </motion.div>

        <motion.div
          style={{ y: yPhoto }}
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.3, ease, delay: 0.3 }}
          className="relative order-1 mx-auto w-[260px] sm:w-[340px] lg:order-2 lg:w-[400px]"
        >
          <div className="mx-ring aspect-square">
            <div className="relative h-full w-full overflow-hidden rounded-full bg-gradient-to-b from-[#1c1840] via-[#121433] to-[#0a0b1a]">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(139,92,246,0.45),transparent_60%)]" />
              <img src={photo} alt="Omer Tapdiqov" className="absolute bottom-0 left-1/2 h-[96%] -translate-x-1/2 object-contain drop-shadow-[0_20px_40px_rgba(0,0,0,0.6)]" />
            </div>
          </div>
          {chips.map(({ icon: Icon, label, color, pos, d }) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1, y: [0, -12, 0] }}
              transition={{
                opacity: { delay: 1 + d * 0.2, duration: 0.6 },
                scale: { delay: 1 + d * 0.2, duration: 0.6 },
                y: { duration: 4, repeat: Infinity, ease: "easeInOut", delay: d },
              }}
              className={`absolute ${pos} flex items-center gap-2 rounded-2xl border border-white/10 bg-[#0d0f24]/80 px-3.5 py-2.5 text-sm font-medium shadow-[0_10px_40px_-10px_rgba(0,0,0,0.8)]`}
            >
              <Icon style={{ color }} className="text-lg" />
              <span className="hidden sm:inline">{label}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <motion.button
        onClick={() => scrollToId("about")}
        style={{ opacity: fadeHint }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-xs uppercase tracking-[0.3em] text-slate-500 sm:flex"
      >
        {t.scroll}
        <motion.span animate={{ y: [0, 8, 0] }} transition={{ duration: 1.6, repeat: Infinity }} className="flex h-10 w-6 justify-center rounded-full border border-white/20 pt-2">
          <FiArrowDown className="text-[10px]" />
        </motion.span>
      </motion.button>
    </section>
  );
};

export default Hero;
