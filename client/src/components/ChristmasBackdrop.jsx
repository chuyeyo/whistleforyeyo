// Latar musim natal: langit malam musim dingin, bulan, untaian lampu,
// hutan cemara di cakrawala, tumpukan salju, dan salju turun.
// Menggantikan latar blue hour (awan kasumi, bulan bergaris, grid) selama musim natal.
import Snowfall from './Snowfall.jsx';

// ── Untaian lampu ────────────────────────────────────────────
// Kabel melengkung di beberapa titik gantung; bola lampu disebar di sepanjang lengkungan.
const GARLAND_W = 1200;
const SPANS = 5; // jumlah lengkungan
const SAG = 16; // seberapa dalam kabel melengkung (dangkal, supaya tidak menabrak logo)
const BULBS_PER_SPAN = 6;
const BULB_COLORS = ['red', 'gold', 'green'];

function garland() {
  const span = GARLAND_W / SPANS;
  let wire = `M0 6`;
  const bulbs = [];
  for (let s = 0; s < SPANS; s++) {
    const x0 = s * span;
    const x1 = x0 + span;
    const cx = x0 + span / 2;
    const cy = 6 + SAG * 2; // titik kontrol kurva kuadrat (puncak lengkung = SAG)
    wire += ` Q${cx} ${cy} ${x1} 6`;
    for (let b = 1; b <= BULBS_PER_SPAN; b++) {
      const t = b / (BULBS_PER_SPAN + 1);
      const x = (1 - t) ** 2 * x0 + 2 * (1 - t) * t * cx + t ** 2 * x1;
      const y = (1 - t) ** 2 * 6 + 2 * (1 - t) * t * cy + t ** 2 * 6;
      bulbs.push({ x, y, color: BULB_COLORS[(s * BULBS_PER_SPAN + b) % 3], delay: ((s * 7 + b * 3) % 11) * 0.3 });
    }
  }
  return { wire, bulbs };
}

const GARLAND = garland();

function Garland() {
  return (
    <svg className="garland" viewBox={`0 0 ${GARLAND_W} 50`} preserveAspectRatio="xMidYMin slice">
      <path className="garland-wire" d={GARLAND.wire} />
      {GARLAND.bulbs.map((b, i) => (
        <g key={i} className={`bulb bulb-${b.color}`} style={{ '--delay': `${b.delay}s` }}>
          <rect className="bulb-cap" x={b.x - 2.5} y={b.y - 1} width="5" height="5" rx="1" />
          <ellipse className="bulb-glow" cx={b.x} cy={b.y + 10} rx="11" ry="12" />
          <ellipse className="bulb-glass" cx={b.x} cy={b.y + 9} rx="4.5" ry="6.5" />
        </g>
      ))}
    </svg>
  );
}

// ── Hutan cemara ─────────────────────────────────────────────
// Pohon = tiga segitiga bertumpuk. Posisi tetap (bukan acak) supaya tidak berubah tiap render.
function treePath(x, base, h) {
  const w = h * 0.42;
  const tiers = [
    [0, 1, 0.38],
    [0.28, 0.8, 0.3],
    [0.52, 0.58, 0.48],
  ]; // [mulai dari bawah (fraksi h), lebar relatif, tinggi relatif]
  return tiers
    .map(([start, width, height]) => {
      const y = base - start * h;
      const half = (w * width) / 2;
      return ` M${x - half} ${y} L${x} ${y - height * h * 1.1} L${x + half} ${y} Z`;
    })
    .join('');
}

// [x, tinggi] dalam koordinat viewBox 1200 × 220. Tengah dibiarkan lebih rendah untuk bulan.
const FAR_TREES = [
  [20, 90], [70, 120], [120, 96], [175, 130], [230, 100], [290, 118], [350, 92], [420, 84],
  [500, 70], [600, 64], [700, 72], [780, 86], [850, 98], [910, 124], [965, 104], [1020, 134],
  [1075, 100], [1130, 122], [1185, 96],
];
const NEAR_TREES = [
  [0, 150], [55, 178], [115, 140], [250, 120], [960, 126], [1080, 170], [1150, 146], [1205, 180],
];

function Forest() {
  return (
    <svg className="forest" viewBox="0 0 1200 220" preserveAspectRatio="xMidYMax slice">
      <path className="forest-far" d={FAR_TREES.map(([x, h]) => treePath(x, 200, h)).join(' ')} />
      <path className="forest-near" d={NEAR_TREES.map(([x, h]) => treePath(x, 214, h)).join(' ')} />
      {/* tumpukan salju di depan pohon */}
      <path
        className="forest-snow-back"
        d="M0 196 C120 178 240 188 360 192 S600 176 720 186 S960 198 1080 186 S1170 182 1200 184 V220 H0 Z"
      />
      <path
        className="forest-snow"
        d="M0 206 C140 194 280 204 420 202 S680 190 820 200 S1040 210 1140 200 S1185 198 1200 198 V220 H0 Z"
      />
    </svg>
  );
}

export default function ChristmasBackdrop({ snow }) {
  return (
    <div className="backdrop backdrop-natal" aria-hidden="true">
      <div className="xmas-moon" />
      <Forest />
      {snow && <Snowfall />}
      <Garland />
    </div>
  );
}
