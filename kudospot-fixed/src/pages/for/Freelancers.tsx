import { PlanTable } from "@/components/site/PlanTable";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowRight, Zap, TrendingUp, Heart } from "lucide-react";

const ForFreelancers = () => {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <span id="main" tabIndex={-1} />

      {/* Hero */}
      <section className="bg-gradient-soft">
        <div className="container mx-auto py-16 md:py-24 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
              Turn happy clients into your <span className="text-primary">best marketing engine</span>
            </h1>
            <p className="text-lg text-muted-foreground mb-8">
              Chasing clients for testimonials is exhausting. KudoSpot makes it dead simple: share a link, they fill it in, you get polished testimonials ready to showcase on your portfolio.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link to="/signup">
                <Button size="lg" className="shadow-glow">
                  Start free <ArrowRight className="ml-1 h-4 w-4" />
                </Button>
              </Link>
              <Link to="/pricing">
                <Button size="lg" variant="outline">
                  See plans
                </Button>
              </Link>
            </div>
          </div>
          <div className="hidden md:block">
            <Card className="p-6 shadow-elevated">
              <div className="text-sm text-muted-foreground mb-2">Sample testimonial (not a real customer)</div>
              <p className="font-medium mb-4">
                "Working with Alex was incredible. They understood my vision immediately and delivered results that exceeded expectations."
              </p>
              <div className="flex items-center gap-2">
                <div className="h-8 w-8 rounded-full bg-primary/20" />
                <div className="text-sm">
                  <div className="font-semibold">Client name</div>
                  <div className="text-xs text-muted-foreground">Their role</div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* The freelancer problem */}
      <section className="container mx-auto py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">The freelancer testimonial problem</h2>
          <p className="text-muted-foreground max-w-xl mx-auto">Sound familiar?</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {[
            {
              title: "You forget to ask",
              desc: "Project ends, you move to the next client. Testimonial requests get lost in the shuffle.",
            },
            {
              title: "Too pushy to follow up",
              desc: "Reaching out again feels like begging. Most requests get ignored or deprioritized.",
            },
            {
              title: "No time to design",
              desc: "Even when you get testimonials, creating graphics or case studies takes hours you don't have.",
            },
          ].map((item, i) => (
            <Card key={i} className="p-6">
              <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
              <p className="text-sm text-muted-foreground">{item.desc}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* Solution */}
      <section className="bg-muted/30 py-20">
        <div className="container mx-auto">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12">How KudoSpot solves it</h2>

            <div className="space-y-8">
              {[
                {
                  icon: Zap,
                  title: "1. Make it frictionless",
                  desc: "Create a collection form in KudoSpot. One link. That's it. Send it to clients when the project wraps — they fill it out in under a minute.",
                },
                {
                  icon: TrendingUp,
                  title: "2. AI polishes everything",
                  desc: "Got a vague review? Short replies are reshaped into problem, work and result. Check the draft against the original and ask your client to approve it.",
                },
                {
                  icon: Heart,
                  title: "3. Showcase everywhere",
                  desc: "Generate beautiful testimonial cards for your portfolio. Create case study pages. Share snippets on LinkedIn. Everything is ready to go — just copy and paste.",
                },
              ].map((step, i) => {
                const Icon = step.icon;
                return (
                  <div key={i} className="flex gap-6">
                    <div className="flex-shrink-0">
                      <Icon className="h-8 w-8 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg mb-2">{step.title}</h3>
                      <p className="text-muted-foreground">{step.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* What you get */}
      <section className="container mx-auto py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold">What you can do with KudoSpot</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto">
          {[
            { title: "Portfolio website", desc: "Add a 'Testimonials' section with embedded testimonial cards that load automatically." },
            { title: "LinkedIn social posts", desc: "Generate 3 different LinkedIn post variations from each testimonial. Share weekly." },
            { title: "Client approval", desc: "Send an approval link so your client confirms the wording before you publish it." },
            { title: "Case study pages", desc: "Turn detailed client work into polished case study landing pages. Link them in proposals." },
            { title: "Wall of Love", desc: "A beautiful public page showcasing all your client testimonials. Great for trust." },
            { title: "Export and repurpose", desc: "Export all testimonials as CSV. Use them in presentations, proposals, and pitch decks." },
          ].map((item, i) => (
            <Card key={i} className="p-6">
              <h3 className="font-semibold mb-2">{item.title}</h3>
              <p className="text-sm text-muted-foreground">{item.desc}</p>
            </Card>
          ))}
        </div>
      </section>

      <section className="container section">
        <h2 className="mb-10 text-4xl font-bold">Pricing for freelancers</h2>
        <PlanTable />
      </section>

      {/* CTA */}
      <section className="container mx-auto py-20 text-center">
        <h2 className="text-3xl font-bold mb-6">Ready to turn clients into your marketing team?</h2>
        <p className="text-muted-foreground mb-8 max-w-lg mx-auto">Start free. No credit card. Get real testimonials in minutes, not weeks.</p>
        <Link to="/signup">
          <Button size="lg" className="shadow-glow">
            Get started <ArrowRight className="ml-1 h-4 w-4" />
          </Button>
        </Link>
      </section>

      <SiteFooter />
    </div>
  );
};

export default ForFreelancers;
