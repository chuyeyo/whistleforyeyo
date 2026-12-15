// Gelembung berkilau. Warnanya ikut currentColor, jadi otomatis mengikuti tema.
// Versi file (favicon) ada di public/logo.svg dan public/logo-natal.svg.
export default function Logo({ size = 28, className = '' }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <circle cx="30" cy="34" r="24" fill="currentColor" opacity=".16" />
      <circle cx="30" cy="34" r="24" fill="none" stroke="currentColor" strokeWidth="5" />
      <path d="M15 30a16 16 0 0 1 11-12" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      <circle cx="16" cy="40" r="3" fill="currentColor" />
      <circle cx="56" cy="10" r="5" fill="none" stroke="currentColor" strokeWidth="3.5" />
    </svg>
  );
}
