import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { useAuth } from "@/contexts/AuthContext";

const links = [
  { href: "/#how", label: "How it works" },
  { href: "/pricing", label: "Pricing" },
  { href: "/for/freelancers", label: "For freelancers" },
  { href: "/help", label: "Help" },
];

export const Brand = () => (
  <Link to="/" className="flex items-center gap-2 font-display text-lg font-bold">
    <img src="/kudospot-icon.svg" alt="" width={32} height={32} className="h-8 w-8" />
    KudoSpot
  </Link>
);

export const SiteHeader = () => {
  const { user } = useAuth();
  const [open, setOpen] = useState(false);
  const account = user
    ? [{ to: "/dashboard", label: "Dashboard", variant: "default" as const }]
    : [
        { to: "/login", label: "Log in", variant: "ghost" as const },
        { to: "/signup", label: "Start free", variant: "default" as const },
      ];

  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/75 backdrop-blur-xl">
      <a href="#main" className="skip-link">Skip to content</a>
      <div className="container flex h-16 items-center justify-between">
        <Brand />
        <nav aria-label="Main" className="hidden items-center gap-8 text-sm font-medium text-muted-foreground md:flex">
          {links.map((l) => <a key={l.href} href={l.href} className="link-underline hover:text-foreground">{l.label}</a>)}
        </nav>
        <div className="hidden items-center gap-2 md:flex">
          {account.map((a) => <Button key={a.to} asChild size="sm" variant={a.variant}><Link to={a.to}>{a.label}</Link></Button>)}
        </div>
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="md:hidden" aria-label="Open menu"><Menu /></Button>
          </SheetTrigger>
          <SheetContent aria-describedby={undefined}>
            <SheetTitle className="sr-only">Menu</SheetTitle>
            <nav aria-label="Mobile" className="flex flex-col gap-5 pt-10 text-lg font-medium">
              {links.map((l) => <a key={l.href} href={l.href} onClick={() => setOpen(false)}>{l.label}</a>)}
              {account.map((a) => (
                <Button key={a.to} asChild variant={a.variant}><Link to={a.to} onClick={() => setOpen(false)}>{a.label}</Link></Button>
              ))}
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
};
