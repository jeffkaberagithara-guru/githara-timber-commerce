// Generates deterministic, clearly-labelled illustrative wood-grain SVGs.
// These are branded demo placeholders, not photographs. Run: node scripts/generate-demo-assets.mjs
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = join(process.cwd(), "public", "images", "demo");
mkdirSync(outDir, { recursive: true });

function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function shade(hex, amount) {
  const n = parseInt(hex.slice(1), 16);
  const r = Math.max(0, Math.min(255, ((n >> 16) & 255) + amount));
  const g = Math.max(0, Math.min(255, ((n >> 8) & 255) + amount));
  const b = Math.max(0, Math.min(255, (n & 255) + amount));
  return `#${((r << 16) | (g << 8) | b).toString(16).padStart(6, "0")}`;
}

function woodSvg({ w, h, base, grain, seed, label, planks = 0 }) {
  const rand = rng(seed);
  const light = shade(base, 22);
  const dark = shade(base, -34);
  const parts = [];
  const strokes = Math.round(h / 26);
  for (let i = 0; i < strokes; i += 1) {
    const y = (i / strokes) * h + rand() * 18;
    const amp = 8 + rand() * 22;
    const d = `M -40 ${y.toFixed(1)} C ${w * 0.22} ${(y - amp).toFixed(1)}, ${w * 0.42} ${(y + amp).toFixed(1)}, ${w * 0.6} ${y.toFixed(1)} S ${w * 0.9} ${(y - amp * 0.6).toFixed(1)}, ${w + 40} ${(y + amp * 0.3).toFixed(1)}`;
    parts.push(
      `<path d="${d}" fill="none" stroke="${i % 3 === 0 ? dark : grain}" stroke-opacity="${(0.12 + rand() * 0.16).toFixed(2)}" stroke-width="${(0.7 + rand() * 2.2).toFixed(2)}"/>`,
    );
  }
  const plankLines = [];
  for (let p = 1; p <= planks; p += 1) {
    const x = (w / (planks + 1)) * p;
    plankLines.push(
      `<line x1="${x}" y1="0" x2="${x}" y2="${h}" stroke="${dark}" stroke-opacity="0.35" stroke-width="2"/>`,
    );
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${light}"/>
      <stop offset="0.55" stop-color="${base}"/>
      <stop offset="1" stop-color="${dark}"/>
    </linearGradient>
    <radialGradient id="vig" cx="0.5" cy="0.42" r="0.75">
      <stop offset="0.55" stop-color="#000000" stop-opacity="0"/>
      <stop offset="1" stop-color="#000000" stop-opacity="0.28"/>
    </radialGradient>
  </defs>
  <rect width="${w}" height="${h}" fill="url(#bg)"/>
  ${parts.join("\n  ")}
  ${plankLines.join("\n  ")}
  <rect width="${w}" height="${h}" fill="url(#vig)"/>
  <text x="24" y="${h - 26}" font-family="ui-monospace, monospace" font-size="13" letter-spacing="3" fill="#ffffff" fill-opacity="0.6">GITHARA — DEMO MATERIAL</text>
</svg>
`;
}

const assets = [
  {
    file: "oak-timber.svg",
    w: 1000,
    h: 1250,
    base: "#B9875D",
    grain: "#7a5638",
    seed: 11,
    label: "Illustrative oak timber grain",
    planks: 0,
  },
  {
    file: "birch-ply.svg",
    w: 1000,
    h: 1250,
    base: "#DCCFB5",
    grain: "#a08a63",
    seed: 23,
    label: "Illustrative birch plywood edge",
    planks: 18,
  },
  {
    file: "mvule-plank.svg",
    w: 1000,
    h: 1250,
    base: "#A9763F",
    grain: "#67431f",
    seed: 37,
    label: "Illustrative mvule plank grain",
    planks: 3,
  },
  {
    file: "walnut-door.svg",
    w: 1000,
    h: 1250,
    base: "#5E4432",
    grain: "#2f2117",
    seed: 41,
    label: "Illustrative walnut door surface",
    planks: 0,
  },
  {
    file: "oak-flooring.svg",
    w: 1000,
    h: 1250,
    base: "#C09A6A",
    grain: "#75512f",
    seed: 53,
    label: "Illustrative oak flooring boards",
    planks: 5,
  },
  {
    file: "oak-veneer.svg",
    w: 1000,
    h: 1250,
    base: "#CBB491",
    grain: "#7d6444",
    seed: 67,
    label: "Illustrative oak veneer panel",
    planks: 0,
  },
  {
    file: "cypress.svg",
    w: 1000,
    h: 1250,
    base: "#D4BE92",
    grain: "#8a6f45",
    seed: 79,
    label: "Illustrative cypress timber grain",
    planks: 0,
  },
  {
    file: "walnut-board.svg",
    w: 1000,
    h: 1250,
    base: "#4E3A2C",
    grain: "#241811",
    seed: 83,
    label: "Illustrative walnut board",
    planks: 0,
  },
  {
    file: "category-timber.svg",
    w: 1200,
    h: 900,
    base: "#D4BE92",
    grain: "#8a6f45",
    seed: 149,
    label: "Illustrative timber collection",
    planks: 0,
  },
  {
    file: "category-hardwood.svg",
    w: 1200,
    h: 900,
    base: "#B9875D",
    grain: "#7a5638",
    seed: 151,
    label: "Illustrative hardwood collection",
    planks: 0,
  },
  {
    file: "category-boards-panels.svg",
    w: 1200,
    h: 900,
    base: "#DCCFB5",
    grain: "#a08a63",
    seed: 157,
    label: "Illustrative boards and panels collection",
    planks: 18,
  },
  {
    file: "category-doors-frames.svg",
    w: 1200,
    h: 900,
    base: "#5E4432",
    grain: "#2f2117",
    seed: 163,
    label: "Illustrative doors and frames collection",
    planks: 0,
  },
  {
    file: "category-flooring.svg",
    w: 1200,
    h: 900,
    base: "#C09A6A",
    grain: "#75512f",
    seed: 167,
    label: "Illustrative flooring collection",
    planks: 5,
  },
  {
    file: "category-woodcraft.svg",
    w: 1200,
    h: 900,
    base: "#4E3A2C",
    grain: "#241811",
    seed: 173,
    label: "Illustrative woodcraft collection",
    planks: 0,
  },
  {
    file: "journal-dimensions.svg",
    w: 1200,
    h: 750,
    base: "#B9875D",
    grain: "#76533e",
    seed: 97,
    label: "Illustrative dimension study",
    planks: 6,
  },
  {
    file: "journal-cabinetry.svg",
    w: 1200,
    h: 750,
    base: "#C9B79A",
    grain: "#8c7652",
    seed: 101,
    label: "Illustrative cabinetry panel",
    planks: 4,
  },
  {
    file: "journal-finishes.svg",
    w: 1200,
    h: 750,
    base: "#8A6A4D",
    grain: "#4f3722",
    seed: 113,
    label: "Illustrative finish study",
    planks: 0,
  },
  {
    file: "journal-architecture.svg",
    w: 1200,
    h: 750,
    base: "#6F5A45",
    grain: "#3a2c1f",
    seed: 127,
    label: "Illustrative timber architecture",
    planks: 8,
  },
  {
    file: "hero-interior.svg",
    w: 1600,
    h: 1000,
    base: "#8A6F52",
    grain: "#4c3826",
    seed: 139,
    label: "Illustrative timber interior",
    planks: 9,
  },
];

for (const asset of assets) {
  writeFileSync(join(outDir, asset.file), woodSvg(asset), "utf8");
}

console.log(`Wrote ${assets.length} demo assets to public/images/demo`);
