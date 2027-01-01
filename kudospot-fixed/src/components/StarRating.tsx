import { useRef } from "react";
import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

export const Stars = ({ value, className }: { value: number; className?: string }) => (
  <div role="img" aria-label={`${value} out of 5 stars`} className="flex gap-0.5">
    {[1, 2, 3, 4, 5].map((n) => (
      <Star key={n} aria-hidden="true" className={cn("h-4 w-4", n <= value ? "fill-primary text-primary" : "text-border", className)} />
    ))}
  </div>
);

/** Keyboard-operable rating: arrow keys move, Tab enters and leaves as one control. */
export const StarInput = ({ value, onChange, label }: { value: number; onChange: (n: number) => void; label: string }) => {
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const move = (n: number) => {
    const next = ((n - 1 + 5) % 5) + 1;
    onChange(next);
    refs.current[next - 1]?.focus();
  };

  return (
    <div role="radiogroup" aria-label={label} className="flex gap-1">
      {[1, 2, 3, 4, 5].map((n) => (
        <button
          key={n}
          ref={(el) => (refs.current[n - 1] = el)}
          type="button"
          role="radio"
          aria-checked={value === n}
          aria-label={`${n} star${n > 1 ? "s" : ""}`}
          tabIndex={value === n || (!value && n === 1) ? 0 : -1}
          onClick={() => onChange(n)}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight" || e.key === "ArrowUp") { e.preventDefault(); move(value + 1); }
            if (e.key === "ArrowLeft" || e.key === "ArrowDown") { e.preventDefault(); move(value - 1); }
          }}
          className="rounded-md p-1 transition-transform hover:scale-110 active:scale-95"
        >
          <Star aria-hidden="true" className={cn("h-8 w-8 transition-colors", n <= value ? "fill-primary text-primary" : "text-input")} />
        </button>
      ))}
    </div>
  );
};
