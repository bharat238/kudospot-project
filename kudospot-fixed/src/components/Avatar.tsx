import { useState } from "react";
import { cn } from "@/lib/utils";

/** One avatar treatment everywhere: square crop, circle mask, initials fallback. */
export const Avatar = ({ name, src, className }: { name?: string | null; src?: string | null; className?: string }) => {
  const [failed, setFailed] = useState(false);
  const initials = (name ?? "").split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]?.toUpperCase()).join("") || "?";

  return (
    <span className={cn("flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-primary-light text-sm font-semibold text-accent-foreground", className)}>
      {src && !failed ? (
        <img src={src} alt="" loading="lazy" decoding="async" onError={() => setFailed(true)} className="h-full w-full object-cover" />
      ) : (
        <span aria-hidden="true">{initials}</span>
      )}
    </span>
  );
};
