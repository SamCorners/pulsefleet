import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
  id,
  className,
  eyebrowClassName,
}: {
  eyebrow?: string;
  title: ReactNode;
  subtitle?: ReactNode;
  align?: "center" | "left";
  id?: string;
  className?: string;
  eyebrowClassName?: string;
}) {
  return (
    <div className={cn("max-w-2xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow && <p className={cn("eyebrow mb-3", eyebrowClassName)}>{eyebrow}</p>}
      <h2 id={id} className="text-3xl font-semibold leading-tight tracking-tight md:text-[40px] md:leading-[1.1]">
        {title}
      </h2>
      {subtitle && <p className="mt-4 text-base leading-relaxed md:text-lg">{subtitle}</p>}
    </div>
  );
}
