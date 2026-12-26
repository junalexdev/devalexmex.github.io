// Genera portadas de artículos con la identidad de SoftHard México.
// Uso: node scripts/generar-portadas.js
// Para un artículo nuevo, agrega su entrada en `covers` (al final) y vuelve a ejecutarlo.
const path = require("path");
const root = process.argv[2] || path.join(__dirname, "..");
const sharp = require("sharp");
const fs = require("fs");

const W = 1200, H = 675;
// Súbelo al cambiar el diseño: el nombre nuevo evita que navegadores y Vercel muestren la portada anterior.
const VERSION = 2;
const NAVY = "#000f26", BLUE = "#1a6dff", CYAN = "#3fa9ff", WHITE = "#ffffff";

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");

// Iconos grandes (lado derecho), dibujados en un cuadro de 360×360
const icons = {
  price: `
    <rect x="20" y="40" width="320" height="230" rx="22" fill="none" stroke="${CYAN}" stroke-width="10"/>
    <line x1="20" y1="95" x2="340" y2="95" stroke="${CYAN}" stroke-width="10"/>
    <circle cx="55" cy="68" r="9" fill="${CYAN}"/><circle cx="85" cy="68" r="9" fill="${CYAN}"/><circle cx="115" cy="68" r="9" fill="${CYAN}" opacity=".6"/>
    <rect x="55" y="125" width="130" height="16" rx="8" fill="${WHITE}" opacity=".85"/>
    <rect x="55" y="160" width="190" height="12" rx="6" fill="${WHITE}" opacity=".35"/>
    <rect x="55" y="185" width="160" height="12" rx="6" fill="${WHITE}" opacity=".35"/>
    <rect x="55" y="220" width="100" height="28" rx="14" fill="${BLUE}"/>
    <g transform="translate(205 175) rotate(-12)">
      <path d="M0 40 L60 0 H150 V100 H60 Z" fill="${BLUE}" stroke="${WHITE}" stroke-width="6" stroke-linejoin="round"/>
      <circle cx="58" cy="50" r="10" fill="${NAVY}" stroke="${WHITE}" stroke-width="5"/>
      <text x="108" y="72" font-family="Lato" font-weight="900" font-size="62" fill="${WHITE}" text-anchor="middle">$</text>
    </g>`,
  shield: `
    <path d="M180 18 L318 70 V170 C318 258 258 318 180 345 C102 318 42 258 42 170 V70 Z" fill="${BLUE}" fill-opacity=".14" stroke="${CYAN}" stroke-width="12" stroke-linejoin="round"/>
    <path d="M180 62 L280 100 V172 C280 236 238 280 180 302 C122 280 80 236 80 172 V100 Z" fill="${BLUE}" fill-opacity=".35"/>
    <path d="M128 182 L168 222 L240 146" fill="none" stroke="${WHITE}" stroke-width="22" stroke-linecap="round" stroke-linejoin="round"/>`,
  chip: `
    <rect x="70" y="70" width="220" height="220" rx="26" fill="${BLUE}" fill-opacity=".16" stroke="${CYAN}" stroke-width="12"/>
    <rect x="120" y="120" width="120" height="120" rx="14" fill="${BLUE}" fill-opacity=".45" stroke="${WHITE}" stroke-width="6"/>
    ${[110, 160, 210, 250].map((v) => `
      <line x1="${v}" y1="20" x2="${v}" y2="70" stroke="${CYAN}" stroke-width="10" stroke-linecap="round"/>
      <line x1="${v}" y1="290" x2="${v}" y2="340" stroke="${CYAN}" stroke-width="10" stroke-linecap="round"/>
      <line x1="20" y1="${v}" x2="70" y2="${v}" stroke="${CYAN}" stroke-width="10" stroke-linecap="round"/>
      <line x1="290" y1="${v}" x2="340" y2="${v}" stroke="${CYAN}" stroke-width="10" stroke-linecap="round"/>`).join("")}
    <path d="M155 182 L174 201 L208 164" fill="none" stroke="${WHITE}" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>`,
  warning: `
    <path d="M180 22 L342 312 H18 Z" fill="${BLUE}" fill-opacity=".16" stroke="${CYAN}" stroke-width="12" stroke-linejoin="round"/>
    <rect x="166" y="112" width="28" height="118" rx="14" fill="${WHITE}"/>
    <circle cx="180" cy="270" r="17" fill="${WHITE}"/>`,
  voice: `
    <path d="M60 30 H300 A40 40 0 0 1 340 70 V220 A40 40 0 0 1 300 260 H170 L95 330 V260 H60 A40 40 0 0 1 20 220 V70 A40 40 0 0 1 60 30 Z" fill="${BLUE}" fill-opacity=".16" stroke="${CYAN}" stroke-width="12" stroke-linejoin="round"/>
    ${[[80, 24], [120, 62], [160, 38], [200, 78], [240, 46], [280, 20]].map(([x, h], i) => `
      <line x1="${x}" y1="${145 - h}" x2="${x}" y2="${145 + h}" stroke="${i % 2 ? WHITE : CYAN}" stroke-width="16" stroke-linecap="round"/>`).join("")}`,
};

// Trazos de circuito decorativos, como los del logo
function circuits() {
  const lines = [
    [700, 70, 860, 70, 900, 110, 1160, 110], [760, 560, 900, 560, 940, 600, 1180, 600],
    [640, 620, 820, 620], [980, 40, 1080, 40, 1110, 70, 1200, 70], [1000, 640, 1200, 640],
  ];
  return lines.map((pts) => {
    const d = pts.reduce((acc, v, i) => acc + (i % 2 === 0 ? `${i ? " L" : "M"}${v}` : ` ${v}`), "");
    const [x, y] = pts;
    return `<path d="${d}" fill="none" stroke="${BLUE}" stroke-width="3" opacity=".45"/>
      <circle cx="${x}" cy="${y}" r="7" fill="${NAVY}" stroke="${CYAN}" stroke-width="3" opacity=".8"/>`;
  }).join("");
}

function svg({ tag, lines, highlight, subtitle, icon }) {
  const size = lines.length > 2 ? 70 : 76, lh = size * 1.12;
  const top = (lines.length > 2 ? 272 : 250) - ((lines.length - 1) * lh) / 2;
  const title = lines.map((l, i) => {
    const parts = l.split(new RegExp(`(${highlight.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`));
    const spans = parts.map((p) => `<tspan fill="${p === highlight ? CYAN : WHITE}">${esc(p)}</tspan>`).join("");
    return `<text xml:space="preserve" x="80" y="${top + i * lh}" font-family="Lato" font-weight="900" font-size="${size}" letter-spacing="-1">${spans}</text>`;
  }).join("");
  const subY = top + (lines.length - 1) * lh + 70;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
    <defs>
      <radialGradient id="g" cx="78%" cy="45%" r="55%">
        <stop offset="0" stop-color="${BLUE}" stop-opacity=".38"/><stop offset="1" stop-color="${BLUE}" stop-opacity="0"/>
      </radialGradient>
      <pattern id="dots" width="28" height="28" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.4" fill="${WHITE}" opacity=".07"/></pattern>
    </defs>
    <rect width="${W}" height="${H}" fill="${NAVY}"/>
    <rect width="${W}" height="${H}" fill="url(#dots)"/>
    <rect width="${W}" height="${H}" fill="url(#g)"/>
    ${circuits()}
    <rect x="80" y="70" width="${tag.length * 16.2 + 44}" height="44" rx="22" fill="${BLUE}" fill-opacity=".18" stroke="${BLUE}" stroke-width="2"/>
    <text x="102" y="99" font-family="Lato" font-weight="700" font-size="19" letter-spacing="3" fill="${CYAN}">${esc(tag)}</text>
    ${title}
    <text x="80" y="${subY}" font-family="Lato" font-weight="500" font-size="36" fill="${WHITE}" opacity=".78">${esc(subtitle)}</text>
    <rect x="80" y="${subY + 34}" width="90" height="6" rx="3" fill="${BLUE}"/>
    <g transform="translate(790 150)">${icons[icon]}</g>
    <text x="146" y="613" font-family="Lato" font-weight="700" font-size="24" fill="${WHITE}">Ing. Alexander Atarama</text>
    <text x="146" y="640" font-family="Lato" font-weight="500" font-size="18" letter-spacing="2" fill="${WHITE}" opacity=".6">SOFTHARD MÉXICO</text>
  </svg>`;
}

const covers = [
  { slug: "cuanto-cuesta-una-pagina-web-en-mexico", tag: "DESARROLLO WEB", icon: "price",
    lines: ["¿Cuánto cuesta una", "página web", "en México?"], highlight: "página web", subtitle: "Precios 2027 y qué incluye" },
  { slug: "como-saber-si-tu-pagina-web-es-segura", tag: "CIBERSEGURIDAD", icon: "shield",
    lines: ["¿Tu página web", "es segura?"], highlight: "segura?", subtitle: "7 señales y herramientas gratis" },
  { slug: "errores-de-ciberseguridad-en-negocios-pequenos", tag: "CIBERSEGURIDAD", icon: "warning",
    lines: ["5 errores de", "ciberseguridad"], highlight: "ciberseguridad", subtitle: "que cometen las pymes en México" },
  { slug: "estafas-con-voz-clonada-ia", tag: "ADELANTO DEL LIBRO", icon: "voice",
    lines: ["Estafas con", "voz clonada"], highlight: "voz clonada", subtitle: "Cómo evitarlas y qué decir" },
  // Proyectos (se guardan en public/images/projects)
  { slug: "hardware-guard", dir: "projects", tag: "PROYECTO DE CÓDIGO ABIERTO", icon: "chip",
    lines: ["Hardware", "Guard"], highlight: "Guard", subtitle: "Detecta si cambiaron piezas de tu PC" },
];

(async () => {

  const logo = await sharp(path.join(root, "app/icon.png")).resize(50, 50).png().toBuffer();
  for (const c of covers) {
    const img = sharp(Buffer.from(svg(c))).composite([{ input: logo, left: 80, top: 594 }]);
    const outDir = path.join(root, "public/images", c.dir ?? "posts");
    fs.mkdirSync(outDir, { recursive: true });
    const out = path.join(outDir, `${c.slug}-v${VERSION}.jpg`);
    await img.jpeg({ quality: 86, mozjpeg: true }).toFile(out);
    if (process.argv[3]) await sharp(out).toFile(path.join(process.argv[3], `${c.slug}.png`));
    console.log(out, fs.statSync(out).size);
  }
})();
