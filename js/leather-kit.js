/* ============================================================
   UNDO — Deri dokusu kiti (prosedürel)
   intro3d.js (giriş) ve pdp3d.js (ürün sayfası numunesi) ortak kullanır.
   ============================================================ */
import * as THREE from "three";

/* ============================================================
   TEXTURES (prosedürel)
   ============================================================ */
export function smooth(a, b, x) { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); }
export function mulberry(seed) { return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

/* Deri "gren" dokusu: döşenebilir Worley (F2-F1) → yükseklik → normal map */
export function grainNormalTexture(renderer, size = 512, cells = 44) {
  const rnd = mulberry(1989);
  const pts = new Float32Array(cells * cells * 2);
  for (let i = 0; i < cells * cells; i++) { pts[i * 2] = rnd(); pts[i * 2 + 1] = rnd(); }
  const h = new Float32Array(size * size);
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const fx = x / size * cells, fy = y / size * cells;
    const cx = Math.floor(fx), cy = Math.floor(fy);
    let f1 = 9, f2 = 9;
    for (let oy = -1; oy <= 1; oy++) for (let ox = -1; ox <= 1; ox++) {
      const gx = (cx + ox + cells) % cells, gy = (cy + oy + cells) % cells;
      const px = cx + ox + pts[(gy * cells + gx) * 2], py = cy + oy + pts[(gy * cells + gx) * 2 + 1];
      const d = Math.hypot(px - fx, py - fy);
      if (d < f1) { f2 = f1; f1 = d; } else if (d < f2) f2 = d;
    }
    h[y * size + x] = smooth(0, 0.32, f2 - f1) * 0.85 + (1 - f1) * 0.15 + (rnd() - 0.5) * 0.05;
  }
  const c = document.createElement("canvas"); c.width = c.height = size;
  const ctx = c.getContext("2d"); const img = ctx.createImageData(size, size);
  const k = 2.2;
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const l = h[y * size + (x - 1 + size) % size], r = h[y * size + (x + 1) % size];
    const u = h[((y - 1 + size) % size) * size + x], d = h[((y + 1) % size) * size + x];
    let nx = (l - r) * k, ny = (d - u) * k, nz = 1; const len = Math.hypot(nx, ny, nz);
    const i = (y * size + x) * 4;
    img.data[i] = (nx / len * 0.5 + 0.5) * 255; img.data[i + 1] = (ny / len * 0.5 + 0.5) * 255; img.data[i + 2] = (nz / len * 0.5 + 0.5) * 255; img.data[i + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(3, 3);
  t.channel = 1;                       // fiziksel ölçekli uv1 kullan → tüm parçalarda aynı gren boyu
  t.colorSpace = THREE.NoColorSpace;
  t.anisotropy = renderer.capabilities.getMaxAnisotropy();
  return t;
}

/* Her parça için: gri ton deri + kenar boyası + dikiş. Renk material.color ile çarpılır. */
export const BASE_L = 0.56;
export function panelMapTexture(renderer, w, h, seed, stamp = "") {
  const PX = 640;                                  // px / birim
  const cw = Math.max(64, Math.round(w * PX)), ch = Math.max(64, Math.round(h * PX));
  const c = document.createElement("canvas"); c.width = cw; c.height = ch;
  const ctx = c.getContext("2d"); const rnd = mulberry(seed);
  const g = Math.round(BASE_L * 255);
  ctx.fillStyle = `rgb(${g},${g},${g})`; ctx.fillRect(0, 0, cw, ch);
  // doğal ton dalgalanması (mottling)
  for (let i = 0; i < 70; i++) {
    const x = rnd() * cw, y = rnd() * ch, r = (0.04 + rnd() * 0.16) * PX;
    const grd = ctx.createRadialGradient(x, y, 0, x, y, r);
    const a = 0.025 + rnd() * 0.035, lite = rnd() > 0.5;
    grd.addColorStop(0, lite ? `rgba(255,255,255,${a})` : `rgba(0,0,0,${a})`); grd.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = grd; ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }
  // boyalı kenar (burnished edge)
  const e = 0.012 * PX;
  const edge = (x0, y0, x1, y1) => { const grd = ctx.createLinearGradient(x0, y0, x1, y1); grd.addColorStop(0, "rgba(0,0,0,.42)"); grd.addColorStop(1, "rgba(0,0,0,0)"); return grd; };
  ctx.fillStyle = edge(0, 0, e, 0); ctx.fillRect(0, 0, e, ch);
  ctx.fillStyle = edge(cw, 0, cw - e, 0); ctx.fillRect(cw - e, 0, e, ch);
  ctx.fillStyle = edge(0, 0, 0, e); ctx.fillRect(0, 0, cw, e);
  ctx.fillStyle = edge(0, ch, 0, ch - e); ctx.fillRect(0, ch - e, cw, e);
  // dikiş: iğne deliği gölgesi + iplik
  const inset = 0.02 * PX, dash = 0.011 * PX, gap = 0.006 * PX;
  ctx.lineCap = "round";
  const stitchPass = (color, width, off) => {
    ctx.strokeStyle = color; ctx.lineWidth = width; ctx.setLineDash([dash, gap]);
    ctx.strokeRect(inset + off, inset + off, cw - inset * 2, ch - inset * 2);
  };
  stitchPass("rgba(0,0,0,.35)", 0.0042 * PX, 0.0012 * PX);
  stitchPass("rgba(245,236,220,.95)", 0.0032 * PX, 0);
  ctx.setLineDash([]);
  if (stamp) {                                     // sıcak baskı (deboss) marka mührü
    const fs = Math.round(0.06 * PX);
    ctx.font = `300 ${fs}px Jost, "Helvetica Neue", Arial, sans-serif`;
    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    const lines = stamp.split("\n");
    lines.forEach((ln, i) => {
      const y = ch / 2 + (i - (lines.length - 1) / 2) * fs * 1.5;
      const txt = ln.split("").join("\u2009");
      ctx.fillStyle = "rgba(255,255,255,.10)"; ctx.fillText(txt, cw / 2, y + 2);
      ctx.fillStyle = "rgba(0,0,0,.30)"; ctx.fillText(txt, cw / 2, y);
    });
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = renderer.capabilities.getMaxAnisotropy();
  return t;
}

