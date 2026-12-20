import React, { useEffect, useState } from "react";
import { motion, AnimatePresence, useScroll, useSpring } from "motion/react";
import { FiMenu, FiX } from "react-icons/fi";
import { useDispatch } from "react-redux";
import { setLanguage } from "../Store/Slices/LanguageSlice.jsx";
import { useSite } from "./siteContent";
import { scrollToId, ease } from "./ui";
import profile from "../Assets/profile.png";

const SECTIONS = ["home", "about", "work", "journey", "contact"];

const Navbar = () => {
  const { lang, t: site } = useSite();
  const dispatch = useDispatch();
  const t = site.nav;
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 25 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    SECTIONS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  const go = (id) => {
    setOpen(false);
    scrollToId(id);
  };
  const toggleLang = () => dispatch(setLanguage(lang === "en" ? "az" : "en"));

  return (
    <>
      <motion.div style={{ scaleX: progress }} className="fixed left-0 right-0 top-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-violet-500 via-indigo-400 to-cyan-300" />
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, ease, delay: 0.2 }}
        className="fixed inset-x-0 top-4 z-50 flex justify-center px-4"
      >
        <nav
          className={`flex w-full max-w-5xl items-center justify-between rounded-full border px-3 py-2 transition-all duration-500 ${
            scrolled ? "border-white/10 bg-[#0a0b1a]/70 shadow-[0_8px_40px_-12px_rgba(0,0,0,0.8)] backdrop-blur-xl" : "border-transparent bg-transparent"
          }`}
        >
          <button onClick={() => go("home")} aria-label="OmerTTech" className="group flex items-center rounded-full py-1 pl-1 pr-3">
            {/* The profile picture is the "O" of OmerTTech */}
            <span className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full p-[2px]">
              <span className="absolute inset-0 rounded-full bg-[conic-gradient(from_0deg,#8b5cf6,#22d3ee,#ec4899,#8b5cf6)] opacity-60 transition-transform duration-[1.5s] group-hover:rotate-180" />
              <img
                src={profile}
                alt=""
                className="relative h-full w-full rounded-full [filter:hue-rotate(38deg)_saturate(1.6)_brightness(1.05)] shadow-[0_0_6px_rgba(139,92,246,0.3)]"
              />
            </span>
            <span className="mx-display ml-[3px] text-[21px] font-semibold tracking-[0.12em] text-white">
              mer<span className="mx-gradient-text">TTech</span>
            </span>
          </button>

          <ul className="hidden items-center gap-1 md:flex">
            {SECTIONS.map((id) => (
              <li key={id}>
                <button
                  onClick={() => go(id)}
                  className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                    active === id ? "text-white" : "text-slate-400 hover:text-white"
                  }`}
                >
                  {active === id && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 -z-10 rounded-full border border-white/10 bg-white/10"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  {t[id]}
                </button>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <button
              onClick={toggleLang}
              aria-label="Change language"
              className="relative flex h-9 items-center rounded-full border border-white/10 bg-white/5 p-1 text-xs font-semibold"
            >
              {["en", "az"].map((l) => (
                <span key={l} className={`relative z-10 w-9 py-1 text-center uppercase transition-colors ${lang === l ? "text-white" : "text-slate-500"}`}>
                  {lang === l && (
                    <motion.span layoutId="lang-pill" className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-violet-500 to-indigo-500" />
                  )}
                  {l}
                </span>
              ))}
            </button>
            <button
              onClick={() => setOpen((o) => !o)}
              aria-label="Menu"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 md:hidden"
            >
              {open ? <FiX /> : <FiMenu />}
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.97 }}
            transition={{ duration: 0.35, ease }}
            className="fixed inset-x-4 top-20 z-50 rounded-3xl border border-white/10 bg-[#0a0b1a]/90 p-3 backdrop-blur-2xl md:hidden"
          >
            {SECTIONS.map((id, i) => (
              <motion.button
                key={id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                onClick={() => go(id)}
                className={`block w-full rounded-2xl px-5 py-3.5 text-left text-base font-medium ${active === id ? "bg-white/10 text-white" : "text-slate-300"}`}
              >
                {t[id]}
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
