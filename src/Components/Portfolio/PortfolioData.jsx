
// Images live in public/projects so their URLs stay stable (the admin
// "import" button stores these paths in the database).
// Local project list. It renders immediately, so the section never waits for
// the backend (Render free tier can take ~1 min to wake up). Projects added in
// the admin panel are appended after these if their title is not already here.
const portfolioProjects = [
  {
    _id: "local-adaptime",
    image: "/projects/adaptime.jpg",
    title: { en: "Adaptime", az: "Adaptime" },
    text: {
      en: "ADHD-friendly daily planner: your tasks are painted as colored arcs on a real-time clock. Time blocks, flow timer, smart break rescheduling, streaks, Pomodoro focus page and an AI mentor.",
      az: "DEHB dostu gündəlik planlayıcı: tapşırıqlar real vaxt saatının üzərində rəngli qövslər kimi görünür. Zaman blokları, axın taymeri, ağıllı fasilə planlaması, ardıcıllıq (streak), Pomodoro fokus səhifəsi və AI mentor.",
    },
    tools: ["React", "TypeScript", "Node.js", "MongoDB"],
    githubLink: "https://github.com/OmerTTech/Adaptime",
  },
  {
    _id: "local-all1page",
    image: "/projects/all1page.jpg",
    title: { en: "All1page", az: "All1page" },
    text: {
      en: "Electron desktop app that runs many websites in one window as a grid. Every panel keeps its own login session, so several Google accounts work side by side. EN / TR / AZ interface, dark & light theme.",
      az: "Bir pəncərədə bir çox saytı grid şəklində işlədən Electron masaüstü tətbiqi. Hər panel öz giriş sessiyasını saxlayır, beləliklə bir neçə Google hesabı yan-yana işləyir. EN / TR / AZ interfeys, qaranlıq və işıqlı tema.",
    },
    tools: ["Electron", "JavaScript"],
    demoLink: "https://github.com/OmerTTech/All1page/releases/latest",
    demoLabel: { en: "Download", az: "Yüklə" },
    githubLink: "https://github.com/OmerTTech/All1page",
  },
  {
    _id: "local-all1referator",
    image: "/projects/all1referator.jpg",
    title: { en: "AllforReferator", az: "AllforReferator" },
    text: {
      en: "A productivity edition of All1page for content creators: paste AI slide output once and distribute every slide prompt to multiple panels in one click. Prompt templates, swap mode and keyboard panel switching.",
      az: "All1page-in kontent hazırlayanlar üçün məhsuldarlıq versiyası: AI slayd nəticəsini bir dəfə yapışdırın və hər slaydın promptunu bir kliklə bir neçə panelə paylayın. Prompt şablonları, yerdəyişmə rejimi və klaviatura ilə panel keçidi.",
    },
    tools: ["Electron", "JavaScript"],
  },
  {
    _id: "local-ait-stats",
    image: "/projects/ait-stats.jpg",
    title: { en: "AIT stats", az: "AIT stats" },
    text: {
      en: "Student-teacher management system built with React. Secure role-based access with JWT, talking to a JSON-Server mini backend via Axios. Final project of the ATL Academy frontend program.",
      az: "React ilə qurulmuş tələbə-müəllim idarəetmə sistemi. JWT ilə təhlükəsiz rol əsaslı giriş, Axios vasitəsilə JSON-Server mini backend ilə əlaqə. ATL Akademiya frontend proqramının final layihəsi.",
    },
    tools: ["React", "JavaScript"],
    demoLink: "https://ait-stats.netlify.app",
    githubLink: "https://github.com/OmerTTech/AIT-Stats",
  },
];

export default portfolioProjects;
