import type { VehicleKind } from "@/lib/data/industries";
import { cn } from "@/lib/utils";

/**
 * Original vector illustrations of each vehicle type on a street.
 * Swap for real photography by replacing this component with next/image.
 */
export function VehicleScene({ kind, className, title }: { kind: VehicleKind; className?: string; title: string }) {
  return (
    <svg viewBox="0 0 480 270" className={cn("block h-full w-full", className)} role="img" aria-label={title} preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id={`sky-${kind}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#E8F0FB" />
          <stop offset="1" stopColor="#F5F8FC" />
        </linearGradient>
      </defs>
      <rect width="480" height="270" fill={`url(#sky-${kind})`} />
      {/* skyline */}
      <g fill="#DCE6F3">
        <rect x="18" y="92" width="44" height="110" rx="3" />
        <rect x="68" y="60" width="36" height="142" rx="3" />
        <rect x="110" y="104" width="52" height="98" rx="3" />
        <rect x="300" y="78" width="40" height="124" rx="3" />
        <rect x="346" y="112" width="58" height="90" rx="3" />
        <rect x="410" y="70" width="48" height="132" rx="3" />
      </g>
      <g fill="#EEF3FA">
        {[78, 92, 106, 120].map((y) => (
          <g key={y}>
            <rect x="76" y={y} width="8" height="6" />
            <rect x="90" y={y} width="8" height="6" />
            <rect x="418" y={y} width="8" height="6" />
            <rect x="432" y={y} width="8" height="6" />
          </g>
        ))}
      </g>
      {/* trees */}
      <g>
        <rect x="183" y="160" width="4" height="42" fill="#94A3B8" />
        <circle cx="185" cy="150" r="20" fill="#CBE5D6" />
        <rect x="268" y="168" width="4" height="34" fill="#94A3B8" />
        <circle cx="270" cy="160" r="16" fill="#CBE5D6" />
      </g>
      {/* pavement & road */}
      <rect y="200" width="480" height="10" fill="#E2E8F0" />
      <rect y="210" width="480" height="60" fill="#334155" />
      <path d="M0 242 H480" stroke="#F8FAFC" strokeWidth="3" strokeDasharray="22 18" opacity="0.7" />

      <g transform="translate(0,0)">{VEHICLES[kind]}</g>
    </svg>
  );
}

const wheel = (cx: number, cy: number, r = 19) => (
  <g key={cx}>
    <circle cx={cx} cy={cy} r={r} fill="#111827" />
    <circle cx={cx} cy={cy} r={r * 0.45} fill="#CBD5E1" />
    <circle cx={cx} cy={cy} r={r * 0.15} fill="#475569" />
  </g>
);

const VEHICLES: Record<VehicleKind, React.ReactNode> = {
  bus: (
    <g transform="translate(70,112)">
      <rect x="0" y="0" width="330" height="102" rx="14" fill="#F2B705" />
      <rect x="0" y="0" width="330" height="10" rx="5" fill="#E0A800" />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <rect key={i} x={16 + i * 44} y="18" width="36" height="34" rx="4" fill="#C9DDF4" />
      ))}
      <path d="M286 18 H316 Q326 18 326 30 V56 H286 Z" fill="#C9DDF4" />
      <rect x="0" y="62" width="330" height="9" fill="#1F2937" />
      <text x="40" y="91" fontSize="13" fontWeight="800" fill="#1F2937" letterSpacing="2" fontFamily="inherit">SCHOOL BUS</text>
      <rect x="322" y="74" width="8" height="10" rx="2" fill="#FEF3C7" />
      <rect x="0" y="74" width="6" height="10" rx="2" fill="#EF4444" />
      {wheel(66, 102)}
      {wheel(262, 102)}
    </g>
  ),
  truck: (
    <g transform="translate(60,96)">
      {/* tarp-covered body */}
      <path d="M0 22 Q0 8 14 6 L224 0 V100 H0 Z" fill="#3E5C7E" />
      <path d="M20 10 V100 M64 8 V100 M108 6 V100 M152 4 V100 M196 2 V100" stroke="#2F4A68" strokeWidth="3" />
      <rect x="0" y="100" width="240" height="14" fill="#1F2937" />
      {/* cab */}
      <path d="M232 30 H300 Q318 30 326 50 L344 84 V114 H232 Z" fill="#E8742A" />
      <path d="M268 40 H302 Q312 40 318 52 L328 74 H268 Z" fill="#C9DDF4" />
      <rect x="236" y="40" width="26" height="30" rx="3" fill="#C9DDF4" />
      <rect x="336" y="92" width="10" height="10" rx="2" fill="#FEF3C7" />
      <rect x="232" y="78" width="112" height="6" fill="#C25E1C" />
      {wheel(44, 118)}
      {wheel(96, 118)}
      {wheel(296, 118)}
    </g>
  ),
  traveller: (
    <g transform="translate(70,100)">
      <path d="M0 14 Q0 0 14 0 H262 Q282 0 292 20 L318 70 L322 114 H0 Z" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
      {[0, 1, 2, 3, 4].map((i) => (
        <rect key={i} x={14 + i * 48} y="16" width="40" height="34" rx="4" fill="#C9DDF4" />
      ))}
      <path d="M262 16 H276 Q284 16 290 28 L306 60 H262 Z" fill="#C9DDF4" />
      <path d="M0 70 H320" stroke="#2563EB" strokeWidth="6" />
      <path d="M0 80 H320" stroke="#0D9488" strokeWidth="3" />
      <rect x="312" y="88" width="10" height="10" rx="2" fill="#FEF3C7" />
      {wheel(62, 114)}
      {wheel(256, 114)}
    </g>
  ),
};
