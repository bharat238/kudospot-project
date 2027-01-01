import { useRef } from "react";
import { Check, Inbox, LayoutGrid, PenLine } from "lucide-react";
import { cn } from "@/lib/utils";
import { Stars } from "@/components/StarRating";
import { useScrollProgress } from "./useScrollProgress";

const steps = [
  { icon: Inbox, title: "Collect with one link", body: "Your client opens your branded form and answers in their own words. No account needed." },
  { icon: PenLine, title: "Polish, without inventing", body: "AI reorders the answer into problem, work and result. It should only use what the client wrote, so read it before sending." },
  { icon: Check, title: "Get their approval", body: "Send the client an approval link. Nothing shows as approved until you or they say so." },
  { icon: LayoutGrid, title: "Show it where buyers look", body: "Publish it on your Wall of Love, an embeddable widget, a case study page or a social post." },
];

const RAW = "good work. site was slow before, now its fast. enquiries also coming. thanks";
const POLISHED = "Our old site was slow. The rebuild made it fast, and enquiries have started coming in.";

const Sample = ({ stage }: { stage: number }) => (
  <figure className="glass rounded-2xl p-6 md:p-8">
    <figcaption className="mb-4 flex items-center justify-between text-xs font-semibold text-muted-foreground">
      <span>Sample testimonial</span>
      <span className="rounded-full bg-primary-light px-3 py-1 text-accent-foreground">{["Received", "AI polished", "Approved", "Published"][stage]}</span>
    </figcaption>
    <blockquote className={cn("min-h-[6.5rem] font-display text-2xl", stage === 0 && "text-muted-foreground")}>
      “{stage === 0 ? RAW : POLISHED}”
    </blockquote>
    <div className="mt-6 flex items-end justify-between gap-4 border-t pt-4">
      <div>
        <p className="font-semibold">A bakery owner</p>
        <p className="text-sm text-muted-foreground">Website rebuild</p>
      </div>
      <Stars value={5} />
    </div>
  </figure>
);

export const ProofStory = () => {
  const ref = useRef<HTMLDivElement>(null);
  const progress = useScrollProgress(ref);
  const stage = Math.min(steps.length - 1, Math.floor(progress * steps.length));

  return (
    <section id="how" ref={ref} className="scroll-mt-16 md:h-[280vh]">
      <div className="section md:sticky md:top-16 md:flex md:h-[calc(100vh-4rem)] md:items-center md:py-0">
        <div className="container grid12 items-center">
          <div className="col-span-4 md:col-span-6 lg:col-span-5">
            <h2 className="text-4xl font-bold">From a rough reply to proof you can publish</h2>
            <ol className="relative mt-8 space-y-6 border-l pl-6">
              <span aria-hidden="true" className="absolute -left-px top-0 hidden h-full w-0.5 origin-top bg-primary md:block" style={{ transform: `scaleY(${progress})` }} />
              {steps.map((s, i) => (
                <li key={s.title} className={cn("transition-opacity duration-300", i !== stage && "md:opacity-70")}>
                  <h3 className="flex items-center gap-3 text-xl font-bold"><s.icon aria-hidden="true" className="h-5 w-5 shrink-0 text-primary" />{s.title}</h3>
                  <p className="mt-1 text-muted-foreground">{s.body}</p>
                </li>
              ))}
            </ol>
          </div>
          <div className="col-span-4 md:col-span-6 lg:col-span-6 lg:col-start-7">
            <Sample stage={stage} />
          </div>
        </div>
      </div>
    </section>
  );
};
