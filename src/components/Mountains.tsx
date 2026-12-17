export default function Mountains({ className = '' }: { className?: string }) {
  return <svg className={`mountains ${className}`} viewBox="0 0 1440 260" preserveAspectRatio="none" aria-hidden="true">
    <path d="M0 140C180 80 300 120 460 90S760 40 940 100 1240 70 1440 110V260H0Z" fill="#F1E5F4" />
    <path d="M0 190C220 140 360 170 560 150S900 120 1100 160 1340 150 1440 170V260H0Z" fill="#E5D4EE" />
    <path d="M0 228C300 205 520 220 760 210S1180 200 1440 222V260H0Z" fill="#D7C2E5" />
  </svg>
}
