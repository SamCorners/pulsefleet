import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

export function Badge({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <span className={cn("inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-semibold ring-1 ring-inset", className)}>
      {children}
    </span>
  );
}

/** Marks a mockup as a preview with fictional data. */
export function PreviewLabel({ className, text = "Interactive preview · sample data" }: { className?: string; text?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-1.5 rounded-full border border-amber-200 bg-amber-50 px-2.5 py-1 text-[11px] font-semibold text-amber-800", className)}>
      <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-amber-500" />
      {text}
    </span>
  );
}
