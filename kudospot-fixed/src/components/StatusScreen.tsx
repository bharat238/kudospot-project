import { ReactNode } from "react";
import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

/** Single-message screen: results, empty links, not found. */
export const StatusScreen = ({ icon: Icon, title, children, tone = "accent", busy }: { icon: LucideIcon; title: string; children?: ReactNode; tone?: "accent" | "error"; busy?: boolean }) => (
  <main className="flex min-h-[100dvh] items-center justify-center bg-gradient-soft p-6 text-center">
    <div role={busy ? "status" : tone === "error" ? "alert" : undefined} className="max-w-md">
      <span className={cn("mx-auto flex h-14 w-14 items-center justify-center rounded-full", tone === "error" ? "bg-destructive/10 text-destructive" : "bg-primary-light text-primary")}>
        <Icon aria-hidden="true" className={cn("h-7 w-7", busy && "animate-spin")} />
      </span>
      <h1 className="mt-5 text-3xl font-bold">{title}</h1>
      {children && <div className="mt-3 text-muted-foreground">{children}</div>}
    </div>
  </main>
);
