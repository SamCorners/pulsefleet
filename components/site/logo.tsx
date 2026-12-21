import Link from "next/link";
import { cn } from "@/lib/utils";

export function LogoMark({ className }: { className?: string }) {
  // A route that starts at a dot and ends in a location pin.
  return (
    <svg viewBox="0 0 32 32" className={cn("h-8 w-8", className)} aria-hidden>
      <rect width="32" height="32" rx="8" fill="#0E3B2E" />
      <path d="M5 22.5h3.5l2-4 3 7 2.5-5.5 1.5 2.5h3" fill="none" stroke="#FFC72C" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      
      <path d="M20.5 15.5c-2.6-3-3.9-4.9-3.9-6.6a3.9 3.9 0 1 1 7.8 0c0 1.7-1.3 3.6-3.9 6.6Z" fill="#fff" />
      <circle cx="20.5" cy="8.9" r="1.4" fill="#0E3B2E" />
    </svg>
  );
}

export function Logo({ className, light = false }: { className?: string; light?: boolean }) {
  return (
    <Link href="/#top" className={cn("inline-flex items-center gap-2.5", className)} aria-label="PulseFleet home">
      <LogoMark />
      <span className={cn("text-[19px] font-bold tracking-tight", light ? "text-white" : "text-heading")}>PulseFleet</span>
    </Link>
  );
}
