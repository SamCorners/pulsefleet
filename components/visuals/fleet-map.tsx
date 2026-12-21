"use client";

import { useReducedMotion } from "framer-motion";
import { routes, statusMeta, type Vehicle, type RouteId } from "@/lib/data/fleet";
import { cn } from "@/lib/utils";

const ROUTE_DURATION = 70; // seconds for a full loop of a route

/** Stylised city map (not to scale) used by every live-tracking preview. */
export function FleetMap({
  vehicles,
  selectedId,
  onSelect,
  className,
  activeRoutes,
  label = "Live map preview with sample vehicles",
}: {
  vehicles: Vehicle[];
  selectedId?: string;
  onSelect?: (id: string) => void;
  className?: string;
  activeRoutes?: RouteId[];
  label?: string;
}) {
  const reduce = useReducedMotion();
  const usedRoutes = activeRoutes ?? (Array.from(new Set(vehicles.map((v) => v.routeId).filter(Boolean))) as RouteId[]);
  const selected = vehicles.find((v) => v.id === selectedId);

  return (
    <svg viewBox="0 0 640 420" className={cn("block h-full w-full", className)} role="group" aria-label={label} preserveAspectRatio="xMidYMid slice">
      <MapBase />

      {/* routes */}
      {usedRoutes.map((id) => {
        const r = routes[id];
        const isSel = selected?.routeId === id;
        return (
          <g key={id}>
            <path d={r.d} fill="none" stroke="white" strokeWidth={isSel ? 9 : 7} strokeLinecap="round" />
            <path d={r.d} fill="none" stroke={r.color} strokeOpacity={isSel ? 1 : 0.55} strokeWidth={isSel ? 4.5 : 3.5} strokeLinecap="round" />
            {isSel && <path d={r.d} fill="none" stroke="white" strokeWidth={2} strokeDasharray="2 10" strokeLinecap="round" className="route-flow" />}
          </g>
        );
      })}

      {/* stops on the selected route */}
      {selected?.routeId && <RouteEnds id={selected.routeId} />}

      {/* vehicles; selected one drawn last so it stays on top */}
      {[...vehicles]
        .sort((a, b) => (a.id === selectedId ? 1 : b.id === selectedId ? -1 : 0))
        .map((v) => (
          <VehicleMarker key={v.id} v={v} selected={v.id === selectedId} onSelect={onSelect} reduce={!!reduce} />
        ))}
    </svg>
  );
}

function VehicleMarker({ v, selected, onSelect, reduce }: { v: Vehicle; selected: boolean; onSelect?: (id: string) => void; reduce: boolean }) {
  const color = statusMeta[v.status].color;
  const moving = v.status === "on-trip" && v.routeId;
  const interactive = !!onSelect;

  const body = (
    <g
      role={interactive ? "button" : undefined}
      tabIndex={interactive ? 0 : undefined}
      aria-label={interactive ? `${v.name}, ${v.reg}, ${statusMeta[v.status].label}` : undefined}
      aria-pressed={interactive ? selected : undefined}
      onClick={() => onSelect?.(v.id)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect?.(v.id);
        }
      }}
      className={cn(interactive && "cursor-pointer outline-none [&:focus-visible>circle.ring]:stroke-heading")}
    >
      {/* larger invisible hit target */}
      <circle r={16} fill="transparent" />
      {moving && <circle r={9} fill={color} className="marker-pulse" />}
      {selected && <circle r={15} fill={color} fillOpacity={0.15} />}
      <circle className="ring" r={selected ? 10 : 8} fill={color} stroke="white" strokeWidth={2.5} />
      {moving ? <path d="M0 -4 L3.5 3 L0 1.5 L-3.5 3 Z" fill="white" /> : <circle r={2.4} fill="white" />}
      {selected && (
        <g transform="translate(0,-26)">
          <rect x={-46} y={-11} width={92} height={20} rx={6} fill="#0F172A" />
          <text y={3} textAnchor="middle" fontSize={10} fontWeight={600} fill="white" fontFamily="inherit">
            {v.reg}
          </text>
        </g>
      )}
    </g>
  );

  if (moving) {
    const d = routes[v.routeId!].d;
    // Reduced motion: freeze the marker at its progress point (keyPoints p;p).
    return (
      <g>
        {reduce ? (
          <animateMotion path={d} dur="1s" fill="freeze" keyPoints={`${v.progress};${v.progress}`} keyTimes="0;1" calcMode="linear" />
        ) : (
          <animateMotion path={d} dur={`${ROUTE_DURATION}s`} begin={`-${(v.progress * ROUTE_DURATION).toFixed(1)}s`} repeatCount="indefinite" />
        )}
        {body}
      </g>
    );
  }
  return <g transform={`translate(${v.x},${v.y})`}>{body}</g>;
}

function RouteEnds({ id }: { id: RouteId }) {
  // first and last coordinates of the path
  const nums = routes[id].d.match(/-?\d+(\.\d+)?/g)!.map(Number);
  const [sx, sy] = nums;
  const [ex, ey] = nums.slice(-2);
  return (
    <g>
      <circle cx={sx} cy={sy} r={6} fill="white" stroke="#0F172A" strokeWidth={2.5} />
      <g transform={`translate(${ex},${ey})`}>
        <path d="M0 0 C -7 -9 -9 -13 -9 -17 A 9 9 0 1 1 9 -17 C 9 -13 7 -9 0 0 Z" fill="#0F172A" />
        <circle cy={-17} r={3.2} fill="white" />
      </g>
    </g>
  );
}

function MapBase() {
  const label = { fontSize: 9, fontWeight: 600, letterSpacing: 1.2, fill: "#94A3B8", fontFamily: "inherit" } as const;
  return (
    <g aria-hidden>
      <rect width={640} height={420} fill="#F1F5F9" />
      {/* blocks */}
      <g fill="#E9EEF5">
        <rect x={150} y={40} width={50} height={110} rx={6} />
        <rect x={250} y={40} width={110} height={120} rx={6} />
        <rect x={420} y={190} width={110} height={90} rx={6} />
        <rect x={150} y={190} width={80} height={90} rx={6} />
        <rect x={300} y={200} width={90} height={80} rx={6} />
        <rect x={500} y={330} width={120} height={70} rx={6} />
        <rect x={160} y={330} width={100} height={70} rx={6} />
      </g>
      {/* parks & lakes */}
      <ellipse cx={330} cy={90} rx={34} ry={22} fill="#DDEFE3" />
      <ellipse cx={540} cy={110} rx={40} ry={26} fill="#CFE3F7" />
      <rect x={300} y={318} width={70} height={52} rx={18} fill="#DDEFE3" />
      <ellipse cx={600} cy={280} rx={30} ry={18} fill="#DDEFE3" />
      {/* river */}
      <path d="M78 -10 C 100 80, 58 150, 96 232 S 122 360, 88 430" fill="none" stroke="#CFE3F7" strokeWidth={30} />
      {/* minor roads */}
      <g stroke="white" strokeWidth={4} fill="none" strokeLinecap="round">
        <path d="M130 100 L640 92" />
        <path d="M120 240 L640 250" />
        <path d="M130 380 L640 372" />
        <path d="M300 0 L330 420" />
        <path d="M520 0 L560 420" />
        <path d="M600 0 L585 420" />
        <path d="M140 0 L150 420" />
      </g>
      {/* major roads */}
      <g fill="none" strokeLinecap="round">
        {[
          "M0 168 C 160 160, 320 190, 640 150",
          "M110 302 C 260 282, 400 300, 640 330",
          "M205 -10 C 230 120, 248 250, 300 430",
          "M380 -10 C 392 120, 420 220, 470 430",
          "M470 -10 C 520 90, 560 160, 650 210",
        ].map((d) => (
          <g key={d}>
            <path d={d} stroke="#E2E8F0" strokeWidth={12} />
            <path d={d} stroke="white" strokeWidth={9} />
          </g>
        ))}
      </g>
      {/* bridge */}
      <rect x={70} y={160} width={46} height={14} rx={3} fill="white" stroke="#E2E8F0" />
      {/* labels */}
      <text x={20} y={120} {...label}>HOWRAH</text>
      <text x={232} y={60} {...label}>DUM DUM</text>
      <text x={420} y={60} {...label}>NEW TOWN</text>
      <text x={505} y={185} {...label}>SECTOR V</text>
      <text x={250} y={225} {...label}>PARK STREET</text>
      <text x={160} y={355} {...label}>BEHALA</text>
      <text x={395} y={395} {...label}>GARIA</text>
      <text x={520} y={355} {...label}>KASBA</text>
    </g>
  );
}
