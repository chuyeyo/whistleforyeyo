import { useId } from 'react';

// Gelembung gaya manga: garis tinta, bayangan screentone, kilau, isi putih seperti stiker.
// Warnanya tetap (hitam-putih) di semua tema. Versi favicon ada di public/logo.svg.
const INK = '#17223a';

export default function Logo({ size = 28, className = '' }) {
  // id unik per logo supaya pattern/clip/mask tidak bentrok kalau logonya muncul lebih dari sekali.
  const id = useId().replace(/:/g, '');
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <defs>
        <pattern id={`${id}t`} width="4" height="4" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="0.95" fill={INK} />
        </pattern>
        <clipPath id={`${id}c`}>
          <circle cx="30" cy="34" r="22" />
        </clipPath>
        <mask id={`${id}m`}>
          <rect width="64" height="64" fill="#fff" />
          <circle cx="21" cy="24" r="22" fill="#000" />
        </mask>
      </defs>
      <circle cx="30" cy="34" r="23" fill="#fff" stroke="#fff" strokeWidth="9" />
      <circle cx="54" cy="12" r="5.5" fill="#fff" stroke="#fff" strokeWidth="8" />
      <g clipPath={`url(#${id}c)`}>
        <rect width="64" height="64" fill={`url(#${id}t)`} mask={`url(#${id}m)`} />
      </g>
      <circle cx="30" cy="34" r="23" fill="none" stroke={INK} strokeWidth="4" />
      <path d="M15 31a16 16 0 0 1 11-12" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <circle cx="16.5" cy="38" r="2.2" fill={INK} />
      <circle cx="54" cy="12" r="5.5" fill="#fff" stroke={INK} strokeWidth="3" />
      <path
        d="M50 30 l1.6 4.4 4.4 1.6 -4.4 1.6 -1.6 4.4 -1.6 -4.4 -4.4 -1.6 4.4 -1.6z"
        fill="#fff"
        stroke={INK}
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}
