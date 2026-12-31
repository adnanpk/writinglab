// SVG geometry for the scroll story (manuscript card, viewBox 560 x 680). Same coordinates as the standalone preview.
export const BODY_W = [372, 360, 372, 340, 372, 366, 300, 372, 356, 372, 330, 196];
export const ROWS = [{ y: 56, w: 250, h: 11 }, { y: 80, w: 170, h: 7 }, ...BODY_W.map((w, i) => ({ y: 132 + i * 36, w, h: 7 }))];

/** row index -> squiggle colour and start/end offset along the line */
export const SQUIGGLES: Record<number, { col: string; a: number; b: number }> = {
  2: { col: "#E5484D", a: 40, b: 150 }, 4: { col: "#9CA3AF", a: 190, b: 300 }, 5: { col: "#E5484D", a: 120, b: 230 },
  7: { col: "#9CA3AF", a: 60, b: 160 }, 9: { col: "#E5484D", a: 210, b: 330 }, 11: { col: "#9CA3AF", a: 90, b: 190 },
  12: { col: "#E5484D", a: 150, b: 260 }, 13: { col: "#9CA3AF", a: 30, b: 110 },
};
export const wave = (x1: number, x2: number, y: number) => {
  const n = Math.max(1, Math.floor((x2 - x1) / 6));
  return `M${x1} ${y} q 3 -3 6 0` + " t 6 0".repeat(n - 1);
};
export const squigglePath = (row: number) => {
  const s = SQUIGGLES[row]; const r = ROWS[row];
  return s ? { d: wave(48 + s.a, 48 + Math.min(s.b, r.w - 6), r.y + r.h + 6), col: s.col } : null;
};

export const INSERTS = [{ row: 3, x: 140, w: 86 }, { row: 6, x: 64, w: 70 }, { row: 10, x: 220, w: 96 }, { row: 12, x: 40, w: 58 }];
export const DELETES = [{ row: 5, x: 214, w: 64 }, { row: 9, x: 98, w: 44 }];
export const CHECK_ROWS = [2, 4, 5, 7, 10, 12];
export const PILL_ROWS = [{ row: 3, label: "Grammar" }, { row: 6, label: "Tone" }, { row: 9, label: "Flow" }];
export const CITE_ROWS = [{ row: 3, label: "[1]" }, { row: 6, label: "[2]" }, { row: 9, label: "[3]" }];
export const REFS = [{ label: "[1]", w: 300 }, { label: "[2]", w: 262 }, { label: "[3]", w: 284 }];

/** 24-point scalloped star for the gold seal */
export const SEAL_POINTS = Array.from({ length: 48 }, (_, k) => {
  const r = k % 2 === 0 ? 49 : 43.5; const a = (Math.PI * 2 * k) / 48 - Math.PI / 2;
  return `${(r * Math.cos(a)).toFixed(2)},${(r * Math.sin(a)).toFixed(2)}`;
}).join(" ");

/** Scatter of the raw draft (px, px, degrees) */
export const SCATTER = {
  dx: [-10, 14, -16, 12, -6, 18, -14, 8, -18, 12, -8, 16, -12, 6],
  dy: [-5, 4, -7, 5, -4, 7, -5, 3, -8, 4, -3, 6, -5, 2],
  rot: [-1.6, 1.3, -1.9, 1.5, -1.0, 2.1, -1.4, 1.1, -2.2, 1.6, -1.2, 1.9, -1.5, 0.9],
};

/** 24-point scalloped rosette for the logo (viewBox 100) */
export const SEAL_POINTS_100 = Array.from({ length: 48 }, (_, k) => {
  const r = k % 2 === 0 ? 49 : 45; const a = (Math.PI * 2 * k) / 48 - Math.PI / 2;
  return `${(50 + r * Math.cos(a)).toFixed(2)},${(50 + r * Math.sin(a)).toFixed(2)}`;
}).join(" ");
