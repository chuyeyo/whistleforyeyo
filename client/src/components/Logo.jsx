// Logo: dua balon komik, ada yang manggil "Yeyo!", dijawab "huft..".
// Hitam-putih di semua tema; garis putih di luar supaya tetap kelihatan di latar gelap.
// Versi favicon ada di public/logo.svg.
const INK = '#17223a';
const FONT = "'Nunito Sans Variable', 'Arial Black', system-ui, sans-serif";

export default function Logo({ size = 34, className = '' }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <g fill="#fff" stroke="#fff" strokeWidth="7" strokeLinejoin="round">
        <ellipse cx="25" cy="18" rx="22" ry="13" />
        <path d="M10 26 L5 37 L19 29z" />
        <ellipse cx="39" cy="44" rx="21" ry="11.5" />
        <circle cx="56" cy="57" r="2.6" />
        <circle cx="60.5" cy="61" r="1.6" />
      </g>
      <ellipse cx="25" cy="18" rx="22" ry="13" fill="#fff" stroke={INK} strokeWidth="3" />
      <path d="M10 27.5 L5 37 L18 29.5" fill="#fff" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
      <path d="M11.5 26 L16 28.5" stroke="#fff" strokeWidth="3" />
      <text x="25" y="22.4" textAnchor="middle" fontFamily={FONT} fontWeight="900" fontSize="13" fill={INK}>
        Yeyo!
      </text>
      <ellipse cx="39" cy="44" rx="21" ry="11.5" fill="#fff" stroke={INK} strokeWidth="2.5" strokeDasharray="4.5 3" />
      <circle cx="56" cy="57" r="2.4" fill="#fff" stroke={INK} strokeWidth="2" />
      <circle cx="60.5" cy="61" r="1.5" fill={INK} />
      <text x="39" y="48" textAnchor="middle" fontFamily={FONT} fontWeight="800" fontStyle="italic" fontSize="11" fill="#3b4660">
        huft..
      </text>
    </svg>
  );
}
