import React, { useEffect, useState } from "react";
import {
  Box, Paper, Typography, Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
  IconButton, Button, Dialog, DialogTitle, DialogContent, DialogActions, TextField, Chip,
} from "@mui/material";
import { UilEdit, UilTrash } from "@iconscout/react-unicons";
import axios from "axios";
import toast from "react-hot-toast";
import { API_BASE, BiField, ImageInput } from "./adminShared";
import portfolioProjects from "../Components/Portfolio/PortfolioData.jsx";

const empty = {
  title: { az: "", en: "" },
  text: { az: "", en: "" },
  demoLink: "",
  demoLabel: { az: "", en: "" },
  githubLink: "",
  image: "",
  tools: [],
  order: 0,
};

const Portfolio = () => {
  const [items, setItems] = useState([]);
  const [open, setOpen] = useState(false);
  const [editId, setEditId] = useState(null);
  const [form, setForm] = useState(empty);
  const [toolsText, setToolsText] = useState("");
  const [busy, setBusy] = useState(false);

  const load = async () => {
    const res = await axios.get(`${API_BASE}/api/admin/portfolios`);
    setItems([...res.data].sort((a, b) => (a.order ?? 0) - (b.order ?? 0)));
  };
  useEffect(() => {
    load().catch(() => toast.error("Layihələr yüklənmədi"));
  }, []);

  const openForm = (p = null) => {
    const f = p ? { ...empty, ...p, demoLabel: { ...empty.demoLabel, ...(p.demoLabel || {}) } } : { ...empty, order: items.length };
    setEditId(p?._id || null);
    setForm(f);
    setToolsText((f.tools || []).join(", "));
    setOpen(true);
  };

  const save = async () => {
    if (!form.title.en || !form.title.az || !form.text.en || !form.text.az) return toast.error("Başlıq və mətn (EN və AZ) vacibdir");
    const body = { ...form, tools: toolsText.split(",").map((t) => t.trim()).filter(Boolean), order: Number(form.order) || 0 };
    delete body._id;
    delete body.__v;
    try {
      if (editId) await axios.put(`${API_BASE}/api/admin/portfolios/${editId}`, body);
      else await axios.post(`${API_BASE}/api/admin/portfolios`, body);
      toast.success(editId ? "Layihə yeniləndi" : "Layihə əlavə edildi");
      setOpen(false);
      load();
    } catch {
      toast.error("Xəta baş verdi");
    }
  };

  const remove = async (id) => {
    if (!window.confirm("Bu layihə silinsin?")) return;
    await axios.delete(`${API_BASE}/api/admin/portfolios/${id}`);
    toast.success("Layihə silindi");
    load();
  };

  const move = async (index, dir) => {
    const j = index + dir;
    if (j < 0 || j >= items.length) return;
    const next = [...items];
    [next[index], next[j]] = [next[j], next[index]];
    setItems(next);
    await Promise.all(next.map((p, k) => axios.put(`${API_BASE}/api/admin/portfolios/${p._id}`, { order: k })));
  };

  // Copies the built-in projects into the database (updating ones with the
  // same English title) and switches the site to show database projects only.
  const importDefaults = async () => {
    if (!window.confirm("Saytdakı standart layihələr bazaya köçürülsün? Eyni adlı layihələr yenilənəcək.")) return;
    setBusy(true);
    try {
      const existing = (await axios.get(`${API_BASE}/api/admin/portfolios`)).data;
      for (const [k, p] of portfolioProjects.entries()) {
        const body = {
          title: p.title, text: p.text, image: p.image, tools: p.tools || [],
          demoLink: p.demoLink || "", demoLabel: p.demoLabel || { az: "", en: "" }, githubLink: p.githubLink || "", order: k,
        };
        const match = existing.find((e) => (e.title?.en || "").trim().toLowerCase() === p.title.en.trim().toLowerCase());
        if (match) await axios.put(`${API_BASE}/api/admin/portfolios/${match._id}`, body);
        else await axios.post(`${API_BASE}/api/admin/portfolios`, body);
      }
      const site = (await axios.get(`${API_BASE}/api/admin/site`)).data || {};
      await axios.put(`${API_BASE}/api/admin/site`, { ...site, shared: { ...(site.shared || {}), projectsFromApi: true } });
      toast.success("Layihələr köçürüldü. Artık sayt yalnız buradakı layihələri göstərir.");
      load();
    } catch {
      toast.error("İdxal alınmadı");
    } finally {
      setBusy(false);
    }
  };

  return (
    <Box>
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 3, flexWrap: "wrap", gap: 2 }}>
        <Typography variant="h4">Portfolyo</Typography>
        <Box sx={{ display: "flex", gap: 1 }}>
          <Button variant="outlined" onClick={importDefaults} disabled={busy}>{busy ? "Köçürülür..." : "Standart layihələri idxal et"}</Button>
          <Button variant="contained" onClick={() => openForm()}>+ Yeni layihə</Button>
        </Box>
      </Box>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow sx={{ bgcolor: "#1a1a2e" }}>
              {["Sıra", "Şəkil", "Başlıq", "Texnologiyalar", "Linklər", ""].map((h) => (
                <TableCell key={h} sx={{ color: "white" }}>{h}</TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {items.map((p, i) => (
              <TableRow key={p._id}>
                <TableCell>
                  <IconButton size="small" onClick={() => move(i, -1)}>↑</IconButton>
                  <IconButton size="small" onClick={() => move(i, 1)}>↓</IconButton>
                </TableCell>
                <TableCell>
                  {p.image ? <img src={p.image} alt="" style={{ width: 80, height: 50, objectFit: "contain", background: "#eee", borderRadius: 4 }} /> : "-"}
                </TableCell>
                <TableCell>
                  <b>{p.title?.en}</b>
                  <br />
                  <small>{p.title?.az}</small>
                </TableCell>
                <TableCell>{(p.tools || []).map((t) => <Chip key={t} label={t} size="small" sx={{ m: 0.25 }} />)}</TableCell>
                <TableCell>
                  {p.demoLink && <div><a href={p.demoLink} target="_blank" rel="noreferrer">Demo</a></div>}
                  {p.githubLink && <div><a href={p.githubLink} target="_blank" rel="noreferrer">GitHub</a></div>}
                </TableCell>
                <TableCell align="right">
                  <IconButton onClick={() => openForm(p)}><UilEdit color="blue" /></IconButton>
                  <IconButton onClick={() => remove(p._id)}><UilTrash color="red" /></IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <Dialog open={open} onClose={() => setOpen(false)} maxWidth="md" fullWidth>
        <DialogTitle>{editId ? "Layihəni yenilə" : "Yeni layihə"}</DialogTitle>
        <DialogContent>
          <ImageInput value={form.image} onChange={(image) => setForm({ ...form, image })} />
          <BiField label="Başlıq" value={form.title} onChange={(title) => setForm({ ...form, title })} />
          <BiField label="Mətn" value={form.text} onChange={(text) => setForm({ ...form, text })} multiline />
          <TextField fullWidth size="small" margin="dense" label="Texnologiyalar (vergüllə: React, Node.js)" value={toolsText} onChange={(e) => setToolsText(e.target.value)} />
          <TextField fullWidth size="small" margin="dense" label="Demo / yükləmə linki" value={form.demoLink} onChange={(e) => setForm({ ...form, demoLink: e.target.value })} />
          <BiField label='Demo düyməsinin yazısı (boş = "Live demo")' value={form.demoLabel} onChange={(demoLabel) => setForm({ ...form, demoLabel })} />
          <TextField fullWidth size="small" margin="dense" label="GitHub linki" value={form.githubLink} onChange={(e) => setForm({ ...form, githubLink: e.target.value })} />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)}>Ləğv et</Button>
          <Button variant="contained" onClick={save}>Yadda saxla</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default Portfolio;
