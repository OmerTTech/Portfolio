import React, { createContext, useContext, useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { api } from "../Services/Api.js";
import { content, socials, techList } from "./content";

// Defaults come from content.js; anything saved in the admin panel
// ("Sayt məzmunu") overrides them. The last saved version is cached in
// localStorage so the page shows it instantly while the backend wakes up.
export const defaultSite = {
  en: content.en,
  az: content.az,
  shared: { socials, tech: techList, cvUrl: "", projectsFromApi: false, storyFromApi: false },
};

const isObj = (v) => v && typeof v === "object" && !Array.isArray(v);
export const deepMerge = (base, over) => {
  if (!isObj(base) || !isObj(over)) return over === undefined ? base : over;
  const out = { ...base };
  Object.keys(over).forEach((k) => {
    const v = over[k];
    if (v === undefined || v === null || v === "") return;
    out[k] = isObj(v) && isObj(base[k]) ? deepMerge(base[k], v) : v;
  });
  return out;
};

const CACHE_KEY = "siteContentCache";
const readCache = () => {
  try {
    return JSON.parse(localStorage.getItem(CACHE_KEY)) || {};
  } catch {
    return {};
  }
};

const SiteContext = createContext(defaultSite);

export const SiteContentProvider = ({ children }) => {
  const [site, setSite] = useState(() => deepMerge(defaultSite, readCache()));
  useEffect(() => {
    api
      .get("/api/site")
      .then((res) => {
        if (!isObj(res.data)) return;
        localStorage.setItem(CACHE_KEY, JSON.stringify(res.data));
        setSite(deepMerge(defaultSite, res.data));
      })
      .catch((e) => console.error("Site content fetch error:", e));
  }, []);
  return <SiteContext.Provider value={site}>{children}</SiteContext.Provider>;
};

export const useSite = () => {
  const site = useContext(SiteContext);
  const lang = useSelector((s) => s.language.lang);
  return { lang, t: site[lang] || site.en, shared: site.shared };
};
