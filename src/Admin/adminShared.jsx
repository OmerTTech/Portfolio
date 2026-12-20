import React, { useRef } from "react";
import { Box, Button, IconButton, TextField, Typography } from "@mui/material";
import toast from "react-hot-toast";

export const API_BASE = "https://portfoliobackend-bkaz.onrender.com";

// Shrinks an image file in the browser and returns it as a JPEG/PNG data URL,
// so it can be stored directly in the database (no separate file hosting).
export const fileToDataUrl = (file, maxSize = 1400, quality = 0.82) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = reject;
    reader.onload = () => {
      const img = new Image();
      img.onerror = reject;
      img.onload = () => {
        const scale = Math.min(1, maxSize / Math.max(img.width, img.height));
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
        const png = file.type === "image/png";
        resolve(canvas.toDataURL(png ? "image/png" : "image/jpeg", quality));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });

export const ImageInput = ({ label = "Şəkil", value, onChange }) => {
  const ref = useRef(null);
  const onFile = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      onChange(await fileToDataUrl(file));
      toast.success("Şəkil hazırdır, yadda saxlamağı unutmayın");
    } catch {
      toast.error("Şəkil oxunmadı");
    }
    e.target.value = "";
  };
  return (
    <Box sx={{ display: "flex", gap: 2, alignItems: "center", my: 1 }}>
      <Box sx={{ width: 96, height: 64, borderRadius: 1, bgcolor: "#e5e7eb", overflow: "hidden", flexShrink: 0 }}>
        {value && <img src={value} alt="" style={{ width: "100%", height: "100%", objectFit: "contain" }} />}
      </Box>
      <TextField
        fullWidth
        size="small"
        label={`${label} (URL)`}
        value={value?.startsWith("data:") ? "(yüklənmiş şəkil)" : value || ""}
        onChange={(e) => onChange(e.target.value)}
      />
      <input ref={ref} type="file" accept="image/*" hidden onChange={onFile} />
      <Button variant="outlined" onClick={() => ref.current.click()} sx={{ whiteSpace: "nowrap" }}>
        Yüklə
      </Button>
      {value && (
        <Button color="error" onClick={() => onChange("")}>
          Sil
        </Button>
      )}
    </Box>
  );
};

// Two inputs side by side: English and Azerbaijani.
export const BiField = ({ label, value = {}, onChange, multiline = false }) => (
  <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" }, gap: 2, my: 1 }}>
    {["en", "az"].map((l) => (
      <TextField
        key={l}
        fullWidth
        size="small"
        label={`${label} (${l.toUpperCase()})`}
        value={value[l] || ""}
        multiline={multiline}
        minRows={multiline ? 3 : undefined}
        onChange={(e) => onChange({ ...value, [l]: e.target.value })}
      />
    ))}
  </Box>
);

// Editable list of short strings with add / remove / move.
export const StringList = ({ label, items = [], onChange }) => {
  const set = (i, v) => onChange(items.map((x, k) => (k === i ? v : x)));
  const move = (i, d) => {
    const j = i + d;
    if (j < 0 || j >= items.length) return;
    const next = [...items];
    [next[i], next[j]] = [next[j], next[i]];
    onChange(next);
  };
  return (
    <Box sx={{ my: 1 }}>
      <Typography variant="subtitle2" sx={{ mb: 1 }}>{label}</Typography>
      {items.map((it, i) => (
        <Box key={i} sx={{ display: "flex", gap: 1, mb: 1 }}>
          <TextField fullWidth size="small" value={it} onChange={(e) => set(i, e.target.value)} />
          <IconButton size="small" onClick={() => move(i, -1)} aria-label="Yuxarı">↑</IconButton>
          <IconButton size="small" onClick={() => move(i, 1)} aria-label="Aşağı">↓</IconButton>
          <IconButton size="small" color="error" onClick={() => onChange(items.filter((_, k) => k !== i))} aria-label="Sil">✕</IconButton>
        </Box>
      ))}
      <Button size="small" onClick={() => onChange([...items, ""])}>+ Əlavə et</Button>
    </Box>
  );
};
