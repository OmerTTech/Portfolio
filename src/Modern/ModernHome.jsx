import React, { useEffect } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";
import "./modern.css";
import Navbar from "./Navbar";
import Hero from "./Hero";
import { SiteContentProvider } from "./siteContent";
import { TechMarquee, About, Work, Journey, CallToAction, Contact, Footer } from "./Sections";

const CursorGlow = () => {
  const x = useMotionValue(-1000);
  const y = useMotionValue(-1000);
  const sx = useSpring(x, { stiffness: 600, damping: 40, mass: 0.2 });
  const sy = useSpring(y, { stiffness: 600, damping: 40, mass: 0.2 });
  useEffect(() => {
    const move = (e) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, [x, y]);
  return <motion.div className="mx-cursor-glow hidden md:block" style={{ x: sx, y: sy }} />;
};

const ModernHome = () => {
  useEffect(() => {
    document.documentElement.style.background = "#05060f";
    return () => {
      document.documentElement.style.background = "";
    };
  }, []);

  return (
    <SiteContentProvider>
    <div className="mx-root">
      <div className="mx-aurora" aria-hidden>
        <span />
        <span />
        <span />
      </div>
      <div className="mx-grid" aria-hidden />
      <CursorGlow />
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <TechMarquee />
        <About />
        <Work />
        <Journey />
        <CallToAction />
        <Contact />
      </main>
      <div className="relative z-10">
        <Footer />
      </div>
    </div>
    </SiteContentProvider>
  );
};

export default ModernHome;
