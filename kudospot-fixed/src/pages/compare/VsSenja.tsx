import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Check, X, ArrowRight } from "lucide-react";

const comparisonData = [
  { feature: "AI rewriting", kudospot: true, senja: "Basic" },
  { feature: "Social post generator", kudospot: true, senja: false },
  { feature: "Case study generator", kudospot: true, senja: false },
  { feature: "Email approval flow", kudospot: true, senja: true },
  { feature: "Widget embed", kudospot: true, senja: true },
  { feature: "Wall of Love", kudospot: true, senja: true },
  { feature: "Razorpay (India payments)", kudospot: true, senja: false },
  { feature: "Video testimonials", kudospot: "Coming soon", senja: true },
  { feature: "CSV export", kudospot: true, senja: "Coming soon" },
  { feature: "Analytics dashboard", kudospot: true, senja: true },
  { feature: "Platform imports", kudospot: "Coming soon", senja: true },
  { feature: "Starting price", kudospot: "Free forever", senja: "$29/mo" },
];

const VsSenja = () => {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <span id="main" tabIndex={-1} />

      {/* Header */}
      <section className="bg-gradient-soft">
        <div className="container mx-auto py-20 md:py-28 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            KudoSpot vs Senja
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Compare features, pricing, and see which one fits your testimonial needs.
          </p>
        </div>
      </section>

      {/* Comparison table */}
      <section className="container mx-auto py-20">
        <div className="max-w-4xl mx-auto">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b-2 border-border">
                  <th className="text-left py-4 px-4 font-semibold">Feature</th>
                  <th className="text-center py-4 px-4 font-semibold">
                    <div className="flex items-center justify-center gap-2">
                      <img src="/kudospot-icon.svg" alt="KudoSpot" className="h-5 w-5" />
                      <span>KudoSpot</span>
                    </div>
                  </th>
                  <th className="text-center py-4 px-4 font-semibold">Senja</th>
                </tr>
              </thead>
              <tbody>
                {comparisonData.map((row, i) => (
                  <tr key={i} className="border-b border-border hover:bg-muted/30">
                    <td className="py-4 px-4 font-medium">{row.feature}</td>
                    <td className="py-4 px-4 text-center">
                      {row.kudospot === true ? (
                        <Check className="h-5 w-5 text-success mx-auto" />
                      ) : (
                        <span className="text-xs text-muted-foreground">{row.kudospot}</span>
                      )}
                    </td>
                    <td className="py-4 px-4 text-center">
                      {row.senja === true ? (
                        <Check className="h-5 w-5 text-success mx-auto" />
                      ) : row.senja === false ? (
                        <X className="h-5 w-5 text-muted-foreground mx-auto" />
                      ) : (
                        <span className="text-xs text-muted-foreground">{row.senja}</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Key differentiators */}
          <div className="mt-16 grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
                <img src="/kudospot-icon.svg" alt="KudoSpot" className="h-5 w-5" />
                KudoSpot strengths
              </h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• <strong>AI-powered workflows:</strong> Rewrite, generate social posts, and create case studies automatically</li>
                <li>• <strong>India-first payments:</strong> Native Razorpay integration with UPI and local payment methods</li>
                <li>• <strong>Free forever:</strong> Start with 10 testimonials, 5 AI rewrites, and 1 widget at no cost</li>
                <li>• <strong>Lightweight:</strong> Fast, focused, and simple to use — no clutter</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-4">If you need</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• <strong>Broad integrations:</strong> Senja connects to more platforms</li>
                <li>• <strong>Video testimonials:</strong> Senja supports them today; KudoSpot does not yet</li>
                <li>• <strong>Established ecosystem:</strong> Senja has been around longer</li>
              </ul>
            </div>
          </div>

          {/* CTA */}
          <div className="mt-16 text-center">
            <h2 className="text-2xl font-bold mb-4">Ready to try KudoSpot?</h2>
            <p className="text-muted-foreground mb-6">Start free — no credit card required.</p>
            <Link to="/signup">
              <Button size="lg" className="shadow-glow">
                Get started free <ArrowRight className="ml-1 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
};

export default VsSenja;
