import { PlanTable } from "@/components/site/PlanTable";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Check, ArrowRight } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { PLAN_LIMITS } from "@/hooks/usePlanLimits";
import { useAuth } from "@/contexts/AuthContext";

const faqs = [
  {
    q: "Can I change plans later?",
    a: "Yes, you can upgrade or downgrade your plan at any time from your Settings page. Changes take effect immediately.",
  },
  {
    q: "Do you offer refunds?",
    a: "Charges are non-refundable except where required by law. You can cancel any time from Settings.",
  },
  {
    q: "What payment methods do you accept?",
    a: "We accept all major credit and debit cards, UPI, and net banking through Razorpay. We support customers in India and internationally.",
  },
  {
    q: "What happens if I exceed my plan limits?",
    a: "If you're on a free plan, you'll see an upgrade prompt. Paid plans have unlimited most features, so you won't hit limits. Contact us for custom needs.",
  },
];

const Pricing = () => {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <span id="main" tabIndex={-1} />

      {/* Pricing section */}
      <section className="container mx-auto py-20">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Simple, transparent pricing</h1>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">Start free. Scale as you grow.</p>
        </div>

        <PlanTable />
      </section>

      {/* FAQ section */}
      <section className="bg-muted/30 py-20">
        <div className="container mx-auto max-w-2xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-2">Frequently asked questions</h2>
            <p className="text-muted-foreground">Have a question? We've got answers.</p>
          </div>

          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((faq, i) => (
              <AccordionItem key={i} value={`faq-${i}`} className="border border-border rounded-lg px-4">
                <AccordionTrigger className="text-left font-medium hover:text-primary">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* CTA section */}
      <section className="bg-gradient-soft py-16">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to start collecting real social proof?</h2>
          <p className="text-muted-foreground mb-8 max-w-lg mx-auto">Start free with 10 testimonials. No card needed.</p>
          <Link to="/signup">
            <Button size="lg" className="shadow-glow">
              Get started free <ArrowRight className="ml-1 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
};

export default Pricing;
