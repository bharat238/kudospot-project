import { Link } from "react-router-dom";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PLANS } from "@/lib/plans";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

/** Three columns divided by rules; only the recommended plan is raised. */
export const PlanTable = () => (
  <div className="grid gap-y-4 md:grid-cols-3 md:gap-y-0">
    {PLANS.map((p, i) => (
      <Reveal key={p.id} delay={i * 90} className={cn("flex flex-col border-t p-6 md:p-8", p.highlight ? "rounded-2xl border bg-card shadow-elevated" : "")}>
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-xl font-bold">{p.name}</h3>
          {p.highlight && <span className="rounded-full bg-primary-light px-3 py-0.5 text-xs font-semibold text-accent-foreground">Recommended</span>}
        </div>
        <p className="mt-1 text-sm text-muted-foreground">{p.blurb}</p>
        <p className="mt-6 flex items-baseline gap-1">
          <span className="font-display text-5xl font-bold tabular-nums">{p.price}</span>
          <span className="text-muted-foreground">{p.period}</span>
        </p>
        <ul className="mb-8 mt-6 flex-1 space-y-3 text-sm">
          {p.features.map((f) => (
            <li key={f} className="flex items-start gap-2"><Check aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-primary" />{f}</li>
          ))}
        </ul>
        <Button asChild variant={p.highlight ? "default" : "outline"}>
          <Link to="/signup">{p.id === "free" ? "Start free" : `Choose ${p.name}`}</Link>
        </Button>
      </Reveal>
    ))}
  </div>
);
