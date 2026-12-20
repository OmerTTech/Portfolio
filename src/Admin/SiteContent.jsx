import React, { useEffect, useRef, useState } from "react";
import { Box, Button, Paper, Tab, Tabs, TextField, Typography, Switch, FormControlLabel, IconButton, Alert, CircularProgress } from "@mui/material";
import axios from "axios";
import toast from "react-hot-toast";
import { API_BASE, BiField, StringList } from "./adminShared";
import { defaultSite, deepMerge } from "../Modern/siteContent";

const getPath = (obj, path) => path.split(".").reduce((o, k) => (o == null ? undefined : o[k]), obj);
const setPath = (obj, path, value) => {
  const keys = path.split(".");
  const out = structuredClone(obj);
  let cur = out;
  keys.slice(0, -1).forEach((k) => {
    cur[k] = cur[k] && typeof cur[k] === "object" ? cur[k] : {};
    cur = cur[k];
  });
  cur[keys.at(-1)] = value;
  return out;
};

const Section = ({ title, children }) => (
  <Paper sx={{ p: 3, mb: 3 }}>
    <Typography variant="h6" sx={{ mb: 2 }}>{title}</Typography>
    {children}
  </Paper>
);

const SiteContent = () => {
  const [draft, setDraft] = useState(defaultSite);
  const [tab, setTab] = useState(0);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [dirty, setDirty] = useState(false);
  const cvRef = useRef(null);

  useEffect(() => {
    axios
      .get(`${API_BASE}/api/admin/site`)
      .then((res) => setDraft(deepMerge(defaultSite, res.data || {})))
      .catch(() => toast.error("Məzmun yüklənmədi (backend yenilənib?)"))
      .finally(() => setLoading(false));
  }, []);

  const update = (fn) => {
    setDraft((d) => fn(d));
    setDirty(true);
  };
  // Bilingual helpers: path inside each language block
  const bi = (path) => ({ en: getPath(draft.en, path), az: getPath(draft.az, path) });
  const setBi = (path) => (val) =>
    update((d) => ({ ...d, en: setPath(d.en, path, val.en), az: setPath(d.az, path, val.az) }));
  const F = (label, path, multiline) => <BiField key={path} label={label} value={bi(path)} onChange={setBi(path)} multiline={multiline} />;
  const listPair = (label, path) => (
    <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" }, gap: 3 }}>
      {["en", "az"].map((l) => (
        <StringList
          key={l}
          label={`${label} (${l.toUpperCase()})`}
          items={getPath(draft[l], path) || []}
          onChange={(items) => update((d) => ({ ...d, [l]: setPath(d[l], path, items) }))}
        />
      ))}
    </Box>
  );
  const shared = (path) => getPath(draft.shared, path) ?? "";
  const setShared = (path) => (e) => {
    const v = e?.target ? (e.target.type === "checkbox" ? e.target.checked : e.target.value) : e;
    update((d) => ({ ...d, shared: setPath(d.shared, path, v) }));
  };

  const save = async () => {
    setSaving(true);
    try {
      await axios.put(`${API_BASE}/api/admin/site`, draft);
      localStorage.setItem("siteContentCache", JSON.stringify(draft));
      setDirty(false);
      toast.success("Yadda saxlanıldı. Sayt yeniləndi.");
    } catch {
      toast.error("Yadda saxlanılmadı");
    } finally {
      setSaving(false);
    }
  };

  const reset = async () => {
    if (!window.confirm("Bütün mətnlər standart vəziyyətə qayıtsın? Bu, saxlanılmış dəyişiklikləri silir.")) return;
    try {
      await axios.put(`${API_BASE}/api/admin/site`, {});
      localStorage.removeItem("siteContentCache");
      setDraft(defaultSite);
      setDirty(false);
      toast.success("Standart məzmuna qayıdıldı");
    } catch {
      toast.error("Alınmadı");
    }
  };

  // Stats: same number of items in both languages; value/suffix are shared.
  const stats = draft.en.stats || [];
  const setStat = (i, field, value, l) =>
    update((d) => {
      const langs = l ? [l] : ["en", "az"];
      const next = { ...d };
      langs.forEach((lg) => {
        const arr = [...(d[lg].stats || [])];
        while (arr.length <= i) arr.push({ value: 0, suffix: "", label: "" });
        arr[i] = { ...arr[i], [field]: value };
        next[lg] = { ...d[lg], stats: arr };
      });
      return next;
    });
  const addStat = () =>
    update((d) => ({
      ...d,
      en: { ...d.en, stats: [...(d.en.stats || []), { value: 1, suffix: "+", label: "" }] },
      az: { ...d.az, stats: [...(d.az.stats || []), { value: 1, suffix: "+", label: "" }] },
    }));
  const removeStat = (i) =>
    update((d) => ({
      ...d,
      en: { ...d.en, stats: d.en.stats.filter((_, k) => k !== i) },
      az: { ...d.az, stats: d.az.stats.filter((_, k) => k !== i) },
    }));

  const onCv = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 4 * 1024 * 1024) return toast.error("CV faylı 4 MB-dan kiçik olmalıdır");
    const r = new FileReader();
    r.onload = () => {
      setShared("cvUrl")(r.result);
      toast.success("CV hazırdır, yadda saxlamağı unutmayın");
    };
    r.readAsDataURL(file);
    e.target.value = "";
  };

  if (loading) return <CircularProgress />;

  const tabs = [
    {
      label: "Hero",
      body: (
        <Section title="Əsas ekran (Hero)">
          {F("Status yazısı", "hero.badge")}
          {F("Salamlama", "hero.hi")}
          {F("Ad", "hero.name")}
          {F("Qısa təsvir", "hero.lead", true)}
          {F("Məkan", "hero.location")}
          {F("Düymə 1 (işlər)", "hero.ctaWork")}
          {F("Düymə 2 (əlaqə)", "hero.ctaContact")}
          {F("Aşağı yazısı", "hero.scroll")}
          {listPair("Unvanlar (yazılan animasiya)", "hero.roles")}
        </Section>
      ),
    },
    {
      label: "Statistika",
      body: (
        <Section title="Rəqəmlər (Haqqımda bölməsində sayılan)">
          {stats.map((s, i) => (
            <Box key={i} sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "100px 80px 1fr 1fr 40px" }, gap: 1.5, mb: 1.5, alignItems: "center" }}>
              <TextField size="small" type="number" label="Rəqəm" value={s.value} onChange={(e) => setStat(i, "value", Number(e.target.value))} />
              <TextField size="small" label="Sonluq" value={s.suffix || ""} onChange={(e) => setStat(i, "suffix", e.target.value)} />
              <TextField size="small" label="Yazı (EN)" value={s.label || ""} onChange={(e) => setStat(i, "label", e.target.value, "en")} />
              <TextField size="small" label="Yazı (AZ)" value={draft.az.stats?.[i]?.label || ""} onChange={(e) => setStat(i, "label", e.target.value, "az")} />
              <IconButton color="error" onClick={() => removeStat(i)}>✕</IconButton>
            </Box>
          ))}
          <Button onClick={addStat}>+ Rəqəm əlavə et</Button>
        </Section>
      ),
    },
    {
      label: "Haqqımda",
      body: (
        <Section title="Haqqımda">
          {F("Kiçik başlıq", "about.eyebrow")}
          {F("Başlıq", "about.title")}
          {F("Başlığın rəngli hissəsi", "about.titleAccent")}
          {F("Giriş mətni", "about.intro", true)}
          {F("CV düyməsi", "about.cv")}
          {F("Hekayə başlığı", "about.storyTitle")}
          {F("Fokus başlığı", "about.focusTitle")}
          {listPair("Fokus siyahısı", "about.focus")}
          <Typography variant="subtitle2" sx={{ mt: 2 }}>CV faylı</Typography>
          <Box sx={{ display: "flex", gap: 2, alignItems: "center", mt: 1 }}>
            <TextField
              fullWidth
              size="small"
              label="CV linki (boş = saytdakı standart CV)"
              value={shared("cvUrl").startsWith("data:") ? "(yüklənmiş PDF)" : shared("cvUrl")}
              onChange={setShared("cvUrl")}
            />
            <input ref={cvRef} type="file" accept="application/pdf" hidden onChange={onCv} />
            <Button variant="outlined" onClick={() => cvRef.current.click()}>PDF yüklə</Button>
            {shared("cvUrl") && <Button color="error" onClick={() => setShared("cvUrl")("")}>Sil</Button>}
          </Box>
          <Alert severity="info" sx={{ mt: 2 }}>Hekayə slaytları "Slaytlar" səhifəsindən, iş/təhsil xətti "Nitelikler" səhifəsindən idarə olunur.</Alert>
        </Section>
      ),
    },
    {
      label: "Texnologiyalar",
      body: (
        <Section title="Hərəkətli texnologiya zolağı">
          <StringList label="Texnologiyalar (tanınan adlar ikonla göstərilir)" items={draft.shared.tech || []} onChange={setShared("tech")} />
        </Section>
      ),
    },
    {
      label: "Əlaqə və sosial",
      body: (
        <Section title="Əlaqə məlumatları və sosial linklər">
          <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" }, gap: 2 }}>
            <TextField size="small" label="Telefon (görünən)" value={shared("socials.phone")} onChange={setShared("socials.phone")} />
            <TextField size="small" label="Telefon linki (tel:+994...)" value={shared("socials.phoneLink")} onChange={setShared("socials.phoneLink")} />
            <TextField size="small" label="Email" value={shared("socials.email")} onChange={setShared("socials.email")} />
            <TextField size="small" label="LinkedIn" value={shared("socials.linkedin")} onChange={setShared("socials.linkedin")} />
            <TextField size="small" label="GitHub" value={shared("socials.github")} onChange={setShared("socials.github")} />
            <TextField size="small" label="Instagram" value={shared("socials.instagram")} onChange={setShared("socials.instagram")} />
          </Box>
          {F("Məkan (əlaqə bölməsi)", "contact.locationValue")}
        </Section>
      ),
    },
    {
      label: "Bölmə yazıları",
      body: (
        <>
          <Section title="Menyu">
            {F("Ana səhifə", "nav.home")}
            {F("Haqqımda", "nav.about")}
            {F("Layihələr", "nav.work")}
            {F("Yol", "nav.journey")}
            {F("Əlaqə", "nav.contact")}
          </Section>
          <Section title="Layihələr bölməsi">
            {F("Kiçik başlıq", "work.eyebrow")}
            {F("Başlıq", "work.title")}
            {F("Rəngli hissə", "work.titleAccent")}
            {F('"Hamısı" filtri', "work.all")}
            {F("Demo düyməsi", "work.demo")}
            {F("Kod düyməsi", "work.code")}
          </Section>
          <Section title="Yol (iş və təhsil) bölməsi">
            {F("Kiçik başlıq", "journey.eyebrow")}
            {F("Başlıq", "journey.title")}
            {F("Rəngli hissə", "journey.titleAccent")}
            {F("İş", "journey.work")}
            {F("Təhsil", "journey.education")}
            {F('"Hal-hazırda" sözü', "journey.present")}
          </Section>
          <Section title="Çağırış kartı (CTA)">
            {F("Başlıq", "cta.title")}
            {F("Mətn", "cta.text", true)}
            {F("Düymə", "cta.button")}
          </Section>
          <Section title="Əlaqə bölməsi">
            {F("Kiçik başlıq", "contact.eyebrow")}
            {F("Başlıq", "contact.title")}
            {F("Rəngli hissə", "contact.titleAccent")}
            {F("Form: ad", "contact.name")}
            {F("Form: email", "contact.emailField")}
            {F("Form: mövzu", "contact.subject")}
            {F("Form: mesaj", "contact.message")}
            {F("Göndər düyməsi", "contact.send")}
            {F("Uğur mesajı", "contact.sent")}
          </Section>
          <Section title="Alt hissə (footer)">
            {F("Hüquqlar", "footer.rights")}
            {F("Müəllif yazısı", "footer.built")}
          </Section>
        </>
      ),
    },
    {
      label: "Layihə mənbəyi",
      body: (
        <Section title="Layihələr haradan gəlsin?">
          <FormControlLabel
            control={<Switch checked={!!draft.shared.projectsFromApi} onChange={setShared("projectsFromApi")} />}
            label="Yalnız admin paneldəki layihələri göstər"
          />
          <Alert severity="info" sx={{ mt: 2 }}>
            Söndürülü olanda saytdakı standart layihələr (Adaptime, All1page, AllforReferator, AIT stats) göstərilir, admin paneldə əlavə etdikləriniz onlara qoşulur.
            "Portfolyo" səhifəsində "Standart layihələri idxal et" düyməsi hamısını bazaya köçürür və bunu avtomatik yandırır.
          </Alert>
        </Section>
      ),
    },
  ];

  return (
    <Box>
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 2, flexWrap: "wrap", gap: 2 }}>
        <Typography variant="h4">Sayt məzmunu</Typography>
        <Box sx={{ display: "flex", gap: 1 }}>
          <Button color="warning" onClick={reset}>Standarta qaytar</Button>
          <Button variant="contained" onClick={save} disabled={saving || !dirty}>
            {saving ? "Saxlanılır..." : dirty ? "Yadda saxla" : "Saxlanılıb"}
          </Button>
        </Box>
      </Box>
      <Tabs value={tab} onChange={(_, v) => setTab(v)} variant="scrollable" sx={{ mb: 3 }}>
        {tabs.map((t) => (
          <Tab key={t.label} label={t.label} />
        ))}
      </Tabs>
      {tabs[tab].body}
      <Box sx={{ position: "sticky", bottom: 16, display: "flex", justifyContent: "flex-end" }}>
        {dirty && (
          <Button variant="contained" size="large" onClick={save} disabled={saving} sx={{ boxShadow: 6 }}>
            {saving ? "Saxlanılır..." : "Dəyişiklikləri yadda saxla"}
          </Button>
        )}
      </Box>
    </Box>
  );
};

export default SiteContent;
