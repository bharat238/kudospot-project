import { Link } from "react-router-dom";
import { Brand } from "./SiteHeader";

const groups = [
  { title: "Product", links: [["/pricing", "Pricing"], ["/changelog", "Changelog"], ["/compare/senja", "KudoSpot vs Senja"], ["/for/freelancers", "For freelancers"]] },
  { title: "Company", links: [["/contact", "Contact"], ["/affiliates", "Affiliates"]] },
  { title: "Resources", links: [["/help", "Help and FAQ"], ["/privacy", "Privacy policy"], ["/terms", "Terms of service"]] },
];

export const SiteFooter = () => (
  <footer className="border-t bg-card py-14 text-sm text-muted-foreground">
    <div className="container grid12">
      <div className="col-span-4 md:col-span-6">
        <div className="text-foreground"><Brand /></div>
        <p className="mt-3 max-w-xs">Testimonial collection and approval for Indian freelancers, agencies and coaches.</p>
        <p className="mt-6">© {new Date().getFullYear()} KudoSpot</p>
      </div>
      {groups.map((g) => (
        <nav key={g.title} aria-label={g.title} className="col-span-2">
          <h2 className="mb-3 font-sans text-sm font-semibold tracking-normal text-foreground">{g.title}</h2>
          <ul className="space-y-2">
            {g.links.map(([to, label]) => <li key={to}><Link to={to} className="link-underline hover:text-foreground">{label}</Link></li>)}
          </ul>
        </nav>
      ))}
    </div>
  </footer>
);
