import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence, useScroll, useSpring } from "motion/react";
import {
  FiArrowUpRight, FiGithub, FiDownload, FiSend, FiMail, FiPhone, FiMapPin,
  FiBriefcase, FiBookOpen, FiChevronLeft, FiChevronRight, FiLinkedin, FiInstagram, FiArrowUp,
} from "react-icons/fi";
import {
  SiReact, SiTypescript, SiJavascript, SiRedux, SiNodedotjs, SiExpress, SiHtml5, SiCss3,
  SiSass, SiTailwindcss, SiMui, SiFirebase, SiElectron, SiMongodb, SiGit, SiVite,
  SiNextdotjs, SiPython, SiPostgresql, SiDocker, SiFigma, SiGithub, SiSupabase, SiPrisma,
  SiVercel, SiNetlify, SiOpenai, SiClaude, SiBootstrap, SiJquery, SiAxios, SiReactrouter,
  SiMysql, SiPostman, SiNpm, SiJsonwebtokens, SiGooglegemini, SiReactquery, SiCplusplus, SiPhp,
} from "react-icons/si";
import toast from "react-hot-toast";
import { timeline } from "./content";
import { useSite } from "./siteContent";
import { Reveal, SectionHeading, SpotlightCard, Magnetic, CountUp, Tilt, scrollToId, ease } from "./ui";
import { story } from "./story";
import portfolioProjects from "../Components/Portfolio/PortfolioData.jsx";
import { API } from "../Services/Api.js";
import CV from "../Assets/CV/OmerTTech_CV_EN.pdf";
import img1 from "../Assets/ImgSlider/ATL_Intern.jpg";
import img2 from "../Assets/ImgSlider/Mezun.jpg";
import img3 from "../Assets/ImgSlider/FED_Diploma.jpg";
import img4 from "../Assets/ImgSlider/Microphone_alman.jpg";
import img5 from "../Assets/ImgSlider/Demoday_Project.jpg";
import img6 from "../Assets/ImgSlider/Future_software_dev.jpg";

const storyImages = [img1, img2, img3, img4, img5, img6];
const useT = useSite;
const localize = (v, lang) => (typeof v === "string" ? v : v?.[lang] || v?.en || "");

/* ------------------------------------------------------------------ */
/* Tech marquee                                                        */
/* ------------------------------------------------------------------ */
// Icons for known technologies; any other name gets a gradient dot.
const techIcons = {
  react: [SiReact, "#61dafb"], typescript: [SiTypescript, "#3178c6"], javascript: [SiJavascript, "#f7df1e"],
  redux: [SiRedux, "#a77bf3"], "redux toolkit": [SiRedux, "#a77bf3"], "node.js": [SiNodedotjs, "#5fa04e"], nodejs: [SiNodedotjs, "#5fa04e"],
  express: [SiExpress, "#ffffff"], "express.js": [SiExpress, "#ffffff"], electron: [SiElectron, "#9feaf9"], mongodb: [SiMongodb, "#47a248"],
  tailwind: [SiTailwindcss, "#38bdf8"], tailwindcss: [SiTailwindcss, "#38bdf8"], "material ui": [SiMui, "#007fff"], mui: [SiMui, "#007fff"],
  sass: [SiSass, "#cc6699"], firebase: [SiFirebase, "#ffca28"], html: [SiHtml5, "#e34f26"], html5: [SiHtml5, "#e34f26"],
  css: [SiCss3, "#1572b6"], css3: [SiCss3, "#1572b6"], vite: [SiVite, "#bd34fe"], git: [SiGit, "#f05032"],
  next: [SiNextdotjs, "#ffffff"], nextjs: [SiNextdotjs, "#ffffff"], python: [SiPython, "#3776ab"],
  postgresql: [SiPostgresql, "#4169e1"], postgres: [SiPostgresql, "#4169e1"], docker: [SiDocker, "#2496ed"],
  figma: [SiFigma, "#f24e1e"], github: [SiGithub, "#ffffff"], supabase: [SiSupabase, "#3ecf8e"], prisma: [SiPrisma, "#ffffff"],
  vercel: [SiVercel, "#ffffff"], netlify: [SiNetlify, "#00c7b7"], openai: [SiOpenai, "#ffffff"], chatgpt: [SiOpenai, "#ffffff"],
  claude: [SiClaude, "#d97757"], bootstrap: [SiBootstrap, "#7952b3"], jquery: [SiJquery, "#0769ad"], axios: [SiAxios, "#5a29e4"],
  reactrouter: [SiReactrouter, "#ca4245"], mysql: [SiMysql, "#4479a1"], postman: [SiPostman, "#ff6c37"], npm: [SiNpm, "#cb3837"],
  jwt: [SiJsonwebtokens, "#ffffff"], gemini: [SiGooglegemini, "#8e75b2"], reactquery: [SiReactquery, "#ff4154"],
  tanstackquery: [SiReactquery, "#ff4154"], "c++": [SiCplusplus, "#00599c"], cpp: [SiCplusplus, "#00599c"], php: [SiPhp, "#777bb4"],
};
// "Next.js", "NextJS", "next js" -> "nextjs": also try the name without spaces, dots and dashes.
const findTechIcon = (name) => {
  const k = name.trim().toLowerCase();
  return techIcons[k] || techIcons[k.replace(/[\s.\-_]/g, "")] || techIcons[k.replace(/[\s.\-_]/g, "").replace(/js$/, "")] || [];
};

export const TechMarquee = () => {
  const { shared } = useT();
  const tech = (shared.tech || []).filter(Boolean);
  if (!tech.length) return null;
  const loop = tech.length < 8 ? [...tech, ...tech, ...tech, ...tech] : [...tech, ...tech];
  return (
    <section className="relative py-10">
      <div className="mx-marquee">
        <div className="mx-marquee-track">
          {loop.map((name, i) => {
            const [Icon, color] = findTechIcon(name);
            return (
              <div key={i} className="flex shrink-0 items-center gap-3 rounded-2xl border border-white/[0.07] bg-white/[0.025] px-6 py-4">
                {Icon ? <Icon style={{ color }} className="text-2xl" /> : <span className="h-2.5 w-2.5 rounded-full bg-gradient-to-r from-violet-400 to-cyan-300" />}
                <span className="whitespace-nowrap text-sm font-medium text-slate-300">{name}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

/* ------------------------------------------------------------------ */
/* About (bento grid)                                                  */
/* ------------------------------------------------------------------ */
export const About = () => {
  const { lang, t, shared } = useT();
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const [apiSlides, setApiSlides] = useState([]);
  useEffect(() => {
    API.slides
      .getAll()
      .then((res) => Array.isArray(res.data) && setApiSlides(res.data))
      .catch((e) => console.error("Slides fetch error:", e));
  }, []);
  // After "import" in the admin panel the database slides are shown;
  // otherwise the built-in 2026 story.
  const slides = shared.storyFromApi && apiSlides.length
    ? apiSlides.map((s, k) => ({
        title: localize(s.title, lang),
        text: localize(s.text, lang),
        image: s.image || storyImages[k % storyImages.length],
      }))
    : story.map((s) => ({
        title: localize(s.title, lang),
        text: localize(s.text, lang),
        image: storyImages[s.img % storyImages.length],
        link: s.link ? { url: s.link.url, label: localize(s.link.label, lang) } : null,
      }));
  const current = slides[Math.min(i, slides.length - 1)] || { title: "", text: "", image: "" };

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => setI((p) => (p + 1) % slides.length), 6000);
    return () => clearInterval(id);
  }, [paused, slides.length]);

  const next = () => setI((p) => (p + 1) % slides.length);
  const prev = () => setI((p) => (p - 1 + slides.length) % slides.length);

  return (
    <section id="about" className="relative px-5 py-28 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow={t.about.eyebrow} title={t.about.title} accent={t.about.titleAccent} />

        <div className="grid gap-5 md:grid-cols-6">
          <Reveal className="md:col-span-4">
            <SpotlightCard className="flex h-full flex-col justify-between p-8 sm:p-10">
              <p className="text-lg leading-relaxed text-slate-300 sm:text-xl">{t.about.intro}</p>
              <div className="mt-8">
                <Magnetic>
                  <a href={shared.cvUrl || CV} download="OmerTTech_CV.pdf" target="_blank" rel="noopener noreferrer" className="mx-btn-primary group">
                    <FiDownload className="transition-transform group-hover:-translate-y-0.5" />
                    {t.about.cv}
                  </a>
                </Magnetic>
              </div>
            </SpotlightCard>
          </Reveal>

          <Reveal delay={0.1} className="md:col-span-2">
            <SpotlightCard className="h-full p-8">
              <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-violet-200/80">{t.about.focusTitle}</h3>
              <ul className="mt-6 space-y-4">
                {t.about.focus.map((f, k) => (
                  <motion.li
                    key={f}
                    initial={{ opacity: 0, x: -15 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 + k * 0.1, ease }}
                    className="flex items-center gap-3 text-slate-300"
                  >
                    <span className="h-2 w-2 shrink-0 rounded-full bg-gradient-to-r from-violet-400 to-cyan-300 shadow-[0_0_12px_rgba(139,92,246,0.9)]" />
                    {f}
                  </motion.li>
                ))}
              </ul>
            </SpotlightCard>
          </Reveal>

          <div className="grid grid-cols-2 gap-5 md:col-span-6 lg:grid-cols-4">
            {t.stats.map((s, k) => (
              <Reveal key={s.label} delay={k * 0.08}>
                <SpotlightCard className="h-full p-7 text-center">
                  <div className="mx-display mx-gradient-text text-4xl font-bold sm:text-5xl">
                    <CountUp value={s.value} suffix={s.suffix} />
                  </div>
                  <p className="mt-2 text-sm text-slate-400">{s.label}</p>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>

          <Reveal className="md:col-span-6">
            <SpotlightCard
              className="grid overflow-hidden md:h-[480px] md:grid-cols-2"
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
            >
              <div className="relative aspect-[4/3] overflow-hidden md:aspect-auto md:h-full">
                <AnimatePresence mode="popLayout">
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 1.06 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.9, ease }}
                    className="absolute inset-0"
                  >
                    <img src={current.image} alt="" aria-hidden className="absolute inset-0 h-full w-full scale-110 object-cover opacity-50 blur-2xl" />
                    <img src={current.image} alt="" className="relative h-full w-full object-contain" />
                  </motion.div>
                </AnimatePresence>
                              </div>
              <div className="flex min-h-0 flex-col p-8 sm:p-10">
                <span className="text-sm font-semibold uppercase tracking-[0.2em] text-violet-200/80">
                  {t.about.storyTitle} · {String(i + 1).padStart(2, "0")}/{String(slides.length).padStart(2, "0")}
                </span>
                <div className="mx-story-scroll relative mt-5 h-[300px] overflow-y-auto pr-2 md:h-auto md:min-h-0 md:flex-1">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={`${lang}-${i}`}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      transition={{ duration: 0.5, ease }}
                    >
                      <h3 className="mx-display text-2xl font-semibold text-white sm:text-3xl">{current.title}</h3>
                      <div className="mt-4 whitespace-pre-line leading-relaxed text-slate-400">{current.text}</div>
                      {current.link && (
                        <a href={current.link.url} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium !text-violet-300 transition hover:!text-cyan-300">
                          {current.link.label} <FiArrowUpRight />
                        </a>
                      )}
                    </motion.div>
                  </AnimatePresence>
                </div>
                <div className="mt-6 flex items-center gap-3">
                  <button onClick={prev} aria-label="Previous" className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 transition hover:border-violet-400/60 hover:bg-white/5">
                    <FiChevronLeft />
                  </button>
                  <button onClick={next} aria-label="Next" className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 transition hover:border-violet-400/60 hover:bg-white/5">
                    <FiChevronRight />
                  </button>
                  <div className="ml-3 flex flex-1 gap-1.5">
                    {slides.map((_, k) => (
                      <button key={k} onClick={() => setI(k)} aria-label={`Slide ${k + 1}`} className="h-1 flex-1 overflow-hidden rounded-full bg-white/10">
                        {k === i && (
                          <motion.span
                            key={`${i}-${paused}`}
                            initial={{ width: "0%" }}
                            animate={{ width: paused ? "100%" : "100%" }}
                            transition={{ duration: paused ? 0.3 : 6, ease: "linear" }}
                            className="block h-full rounded-full bg-gradient-to-r from-violet-400 to-cyan-300"
                          />
                        )}
                        {k < i && <span className="block h-full w-full rounded-full bg-white/30" />}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </SpotlightCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

/* ------------------------------------------------------------------ */
/* Work                                                                */
/* ------------------------------------------------------------------ */
const normalizeTitle = (title) => localize(title, "en").trim().toLowerCase();

const useProjects = (fromApi) => {
  const [raw, setRaw] = useState(portfolioProjects);
  useEffect(() => {
    let cancelled = false;
    API.portfolio
      .getAll()
      .then((res) => {
        if (cancelled || !Array.isArray(res.data)) return;
        // After "import" in the admin panel, the database is the only source.
        if (fromApi && res.data.length) {
          setRaw(res.data.map((p) => ({ ...p, demoLink: p.demoLink?.replace(/^http:\/\//, "https://") })));
          return;
        }
        const known = new Set(portfolioProjects.map((p) => normalizeTitle(p.title)));
        const extra = res.data
          .filter((p) => !known.has(normalizeTitle(p.title)))
          .map((p) => ({ ...p, demoLink: p.demoLink?.replace(/^http:\/\//, "https://") }));
        if (extra.length) setRaw([...portfolioProjects, ...extra]);
      })
      .catch((e) => console.error("Portfolio fetch error:", e));
    return () => {
      cancelled = true;
    };
  }, [fromApi]);
  return raw;
};

const ProjectCard = ({ project, index, t }) => {
  const flip = index % 2 === 1;
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.9, ease }}
    >
      <SpotlightCard className="grid items-center gap-8 p-5 sm:p-7 lg:grid-cols-2 lg:gap-12">
        <Tilt className={`${flip ? "lg:order-2" : ""}`} max={6}>
          <div className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#0d0f24]">
            <div className="aspect-[16/10] overflow-hidden">
              {project.image ? (
                <div className="relative h-full w-full">
                  <img src={project.image} alt="" aria-hidden loading="lazy" className="absolute inset-0 h-full w-full scale-110 object-cover opacity-40 blur-xl" />
                  <img src={project.image} alt={project.title} loading="lazy" className="relative h-full w-full object-contain transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform group-hover:scale-[1.05]" />
                </div>
              ) : (
                <div className="flex h-full items-center justify-center text-slate-500">{project.title}</div>
              )}
            </div>
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#05060f]/70 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
          </div>
        </Tilt>

        <div className={`${flip ? "lg:order-1" : ""} px-1 pb-2`}>
          <span className="mx-display text-sm font-semibold tracking-[0.3em] text-violet-300/70">{String(index + 1).padStart(2, "0")}</span>
          <h3 className="mx-display mt-2 text-3xl font-bold text-white sm:text-4xl">{project.title}</h3>
          <p className="mt-4 leading-relaxed text-slate-400">{project.text}</p>
          {project.tools?.length > 0 && (
            <div className="mt-6 flex flex-wrap gap-2">
              {project.tools.map((tool) => (
                <span key={tool} className="rounded-full border border-violet-400/20 bg-violet-400/[0.07] px-3 py-1 text-xs font-medium text-violet-200">
                  {tool}
                </span>
              ))}
            </div>
          )}
          <div className="mt-8 flex flex-wrap gap-3">
            {project.demoLink && (
              <a href={project.demoLink} target="_blank" rel="noopener noreferrer" className="mx-btn-primary group !py-3 !text-sm">
                {project.demoLabel || t.work.demo}
                <FiArrowUpRight className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            )}
            {project.githubLink && (
              <a href={project.githubLink} target="_blank" rel="noopener noreferrer" className="mx-btn-ghost !py-3 !text-sm">
                <FiGithub /> {t.work.code}
              </a>
            )}
          </div>
        </div>
      </SpotlightCard>
    </motion.article>
  );
};

export const Work = () => {
  const { lang, t, shared } = useT();
  const raw = useProjects(shared.projectsFromApi);
  const [filter, setFilter] = useState("all");

  const projects = useMemo(
    () =>
      raw.map((p) => ({
        ...p,
        title: localize(p.title, lang),
        text: localize(p.text, lang),
        demoLabel: localize(p.demoLabel, lang),
      })),
    [raw, lang]
  );
  const tools = useMemo(() => ["all", ...new Set(projects.flatMap((p) => p.tools || []))], [projects]);
  const shown = filter === "all" ? projects : projects.filter((p) => p.tools?.includes(filter));

  return (
    <section id="work" className="relative px-5 py-28 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow={t.work.eyebrow} title={t.work.title} accent={t.work.titleAccent} />

        <Reveal className="mb-12 flex flex-wrap gap-2">
          {tools.map((tool) => (
            <button
              key={tool}
              onClick={() => setFilter(tool)}
              className={`relative rounded-full px-5 py-2.5 text-sm font-medium transition-colors ${
                filter === tool ? "text-white" : "border border-white/10 text-slate-400 hover:text-white"
              }`}
            >
              {filter === tool && (
                <motion.span layoutId="filter-pill" className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-violet-600 to-indigo-500 shadow-[0_8px_30px_-8px_rgba(139,92,246,0.8)]" />
              )}
              {tool === "all" ? t.work.all : tool}
            </button>
          ))}
        </Reveal>

        <motion.div layout className="flex flex-col gap-8">
          <AnimatePresence mode="popLayout">
            {shown.map((p, k) => (
              <ProjectCard key={p._id || p.title} project={p} index={k} t={t} />
            ))}
          </AnimatePresence>
          {shown.length === 0 && <p className="text-slate-500">{t.work.empty}</p>}
        </motion.div>
      </div>
    </section>
  );
};

/* ------------------------------------------------------------------ */
/* Journey                                                             */
/* ------------------------------------------------------------------ */
const TimelineColumn = ({ icon: Icon, title, items, lang, present }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 50%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 100, damping: 25 });
  return (
    <div>
      <Reveal className="mb-8 flex items-center gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 to-indigo-600 text-lg shadow-[0_8px_30px_-8px_rgba(139,92,246,0.9)]">
          <Icon />
        </span>
        <h3 className="mx-display text-2xl font-semibold">{title}</h3>
      </Reveal>
      <div ref={ref} className="relative pl-8">
        <div className="absolute bottom-2 left-[7px] top-2 w-[2px] rounded-full bg-white/[0.07]" />
        <motion.div style={{ scaleY }} className="absolute bottom-2 left-[7px] top-2 w-[2px] origin-top rounded-full bg-gradient-to-b from-violet-400 via-indigo-400 to-cyan-300" />
        <div className="space-y-5">
          {items.map((it, k) => (
            <Reveal key={k} delay={k * 0.1} className="relative">
              <span className="absolute -left-8 top-7 h-4 w-4 rounded-full border-2 border-violet-300 bg-[#05060f] shadow-[0_0_16px_rgba(139,92,246,0.9)]" />
              <SpotlightCard className="p-6">
                <span className="text-xs font-semibold tracking-widest text-cyan-300/80">{it.years.replace("{present}", present)}</span>
                <h4 className="mt-2 text-lg font-semibold text-white">{localize(it.title, lang)}</h4>
                <p className="mt-1 text-sm text-slate-400">{localize(it.place, lang)}</p>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
};

export const Journey = () => {
  const { lang, t } = useT();
  const [apiItems, setApiItems] = useState([]);
  useEffect(() => {
    API.qualf
      .getAll()
      .then((res) => Array.isArray(res.data) && setApiItems(res.data))
      .catch((e) => console.error("Qualification fetch error:", e));
  }, []);
  // Items saved in the admin panel ("Nitelikler") win over the built-in list.
  const toItem = (q) => ({ title: q.title, place: q.company, years: (q.years || "").replace(/present/i, "{present}") });
  const work = apiItems.length ? apiItems.filter((q) => q.category === "workExperience").map(toItem) : timeline.work;
  const education = apiItems.length ? apiItems.filter((q) => q.category === "education").map(toItem) : timeline.education;
  return (
    <section id="journey" className="relative px-5 py-28 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow={t.journey.eyebrow} title={t.journey.title} accent={t.journey.titleAccent} />
        <div className="grid gap-14 md:grid-cols-2">
          <TimelineColumn icon={FiBriefcase} title={t.journey.work} items={work} lang={lang} present={t.journey.present} />
          <TimelineColumn icon={FiBookOpen} title={t.journey.education} items={education} lang={lang} present={t.journey.present} />
        </div>
      </div>
    </section>
  );
};

/* ------------------------------------------------------------------ */
/* CTA                                                                 */
/* ------------------------------------------------------------------ */
export const CallToAction = () => {
  const { t } = useT();
  return (
    <section className="px-5 py-16 sm:px-8">
      <Reveal className="mx-auto max-w-6xl">
        <div className="mx-border-anim">
          <div className="relative overflow-hidden bg-[#0a0b1d] px-8 py-16 text-center sm:px-16 sm:py-20">
            <div className="absolute left-1/2 top-0 h-64 w-[60%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(124,58,237,0.45),transparent)]" />
            <h2 className="mx-display relative text-4xl font-bold sm:text-5xl md:text-6xl">
              <span className="mx-gradient-text">{t.cta.title}</span>
            </h2>
            <p className="relative mx-auto mt-5 max-w-xl text-lg text-slate-400">{t.cta.text}</p>
            <div className="relative mt-10">
              <Magnetic>
                <button onClick={() => scrollToId("contact")} className="mx-btn-primary group !px-8 !py-4 text-lg">
                  {t.cta.button}
                  <FiArrowUpRight className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </button>
              </Magnetic>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
};

/* ------------------------------------------------------------------ */
/* Contact                                                             */
/* ------------------------------------------------------------------ */
export const Contact = () => {
  const { t, shared } = useT();
  const c = t.contact;
  const socials = shared.socials;
  const [form, setForm] = useState({ name: "", email: "", project: "", message: "" });
  const [sending, setSending] = useState(false);
  const update = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  // Sent to the backend (admin "Mesajlar") and to Netlify Forms as a backup.
  const submit = async (e) => {
    e.preventDefault();
    if (Object.values(form).some((v) => !v.trim())) return toast.error(c.required);
    if (!/^\S+@\S+\.\S+$/.test(form.email)) return toast.error(c.invalidEmail);
    setSending(true);
    try {
      const results = await Promise.allSettled([
        API.messages.create(form),
        fetch("/", {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body: new URLSearchParams({ "form-name": "contact", ...form }).toString(),
        }).then((r) => {
          if (!r.ok) throw new Error(`Netlify form failed: ${r.status}`);
        }),
      ]);
      if (!results.some((r) => r.status === "fulfilled")) throw new Error("Message could not be delivered");
      toast.success(c.sent);
      setForm({ name: "", email: "", project: "", message: "" });
    } catch (err) {
      console.error(err);
      toast.error(`${c.failed} ${socials.email}`);
    } finally {
      setSending(false);
    }
  };

  const info = [
    [FiPhone, c.call, socials.phone, socials.phoneLink],
    [FiMail, c.email, socials.email, `mailto:${socials.email}`],
    [FiMapPin, c.location, c.locationValue, null],
  ];

  return (
    <section id="contact" className="relative px-5 py-28 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow={c.eyebrow} title={c.title} accent={c.titleAccent} />
        <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="flex flex-col gap-4">
            {info.map(([Icon, label, value, href], k) => (
              <Reveal key={label} delay={k * 0.08}>
                <SpotlightCard className="flex items-center gap-5 p-6">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500/20 to-cyan-400/10 text-xl text-violet-200 ring-1 ring-white/10">
                    <Icon />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs uppercase tracking-[0.2em] text-slate-500">{label}</p>
                    {href ? (
                      <a href={href} className="block truncate text-base font-medium text-white transition hover:text-violet-300">{value}</a>
                    ) : (
                      <p className="text-base font-medium text-white">{value}</p>
                    )}
                  </div>
                </SpotlightCard>
              </Reveal>
            ))}
            <Reveal delay={0.3} className="flex gap-3 pt-2">
              {[[FiLinkedin, socials.linkedin, "LinkedIn"], [FiGithub, socials.github, "GitHub"], [FiInstagram, socials.instagram, "Instagram"]].map(([Icon, href, label]) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.03] text-lg text-slate-300 transition hover:-translate-y-1 hover:border-violet-400/50 hover:text-white">
                  <Icon />
                </a>
              ))}
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <SpotlightCard className="p-6 sm:p-9">
              <form name="contact" onSubmit={submit} className="grid gap-4" noValidate>
                <div className="grid gap-4 sm:grid-cols-2">
                  <input className="mx-input" placeholder={c.name} value={form.name} onChange={update("name")} name="name" autoComplete="name" />
                  <input className="mx-input" placeholder={c.emailField} value={form.email} onChange={update("email")} name="email" type="email" autoComplete="email" />
                </div>
                <input className="mx-input" placeholder={c.subject} value={form.project} onChange={update("project")} name="project" />
                <textarea className="mx-input min-h-[170px] resize-y" placeholder={c.message} value={form.message} onChange={update("message")} name="message" />
                <button type="submit" disabled={sending} className="mx-btn-primary group mt-2 justify-center disabled:opacity-70">
                  {sending ? c.sending : c.send}
                  <FiSend className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-0.5" />
                </button>
              </form>
            </SpotlightCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

/* ------------------------------------------------------------------ */
/* Footer                                                              */
/* ------------------------------------------------------------------ */
export const Footer = () => {
  const { t } = useT();
  return (
    <footer className="relative border-t border-white/[0.06] px-5 pb-10 pt-16 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mx-display select-none bg-gradient-to-b from-white/[0.14] to-transparent bg-clip-text text-center text-[16vw] font-bold leading-none text-transparent md:text-[10rem]">
          OmerTTech
        </div>
        <div className="mt-8 flex flex-col items-center justify-between gap-4 text-sm text-slate-500 sm:flex-row">
          <p>© {new Date().getFullYear()} OmerTTech. {t.footer.rights}</p>
          <p>{t.footer.built}</p>
          <button onClick={() => scrollToId("home")} aria-label="Back to top" className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 transition hover:-translate-y-1 hover:border-violet-400/50 hover:text-white">
            <FiArrowUp />
          </button>
        </div>
      </div>
    </footer>
  );
};
