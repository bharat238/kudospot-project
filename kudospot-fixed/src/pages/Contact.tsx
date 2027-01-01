import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowRight, Mail, MessageSquare, Zap } from "lucide-react";

const Contact = () => {

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <span id="main" tabIndex={-1} />

      {/* Hero */}
      <section className="bg-gradient-soft">
        <div className="container mx-auto py-20 md:py-28 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Get in touch</h1>
          <p className="text-lg text-muted-foreground mb-2 max-w-2xl mx-auto">
            Have questions? We'd love to hear from you. Reach out anytime.
          </p>
        </div>
      </section>

      {/* Contact options */}
      <section className="container mx-auto py-20">
        <div className="max-w-3xl mx-auto">
          <p className="text-muted-foreground mb-10 text-center">
            We're here to help. Let us know what's on your mind — we typically reply within 24 hours.
          </p>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {[
              {
                icon: Mail,
                title: "Email",
                desc: "hello@kudospot.io",
                action: "Email us",
                href: "mailto:hello@kudospot.io",
              },
              {
                icon: MessageSquare,
                title: "Support",
                desc: "Chat with our team",
                action: "Start conversation",
                href: "mailto:hello@kudospot.io?subject=Support%20Request",
              },
              {
                icon: Zap,
                title: "Feedback",
                desc: "Suggest features",
                action: "Share ideas",
                href: "mailto:hello@kudospot.io?subject=Feature%20Request",
              },
            ].map((option, i) => {
              const Icon = option.icon;
              return (
                <Card key={i} className="p-6 text-center">
                  <Icon className="h-8 w-8 text-primary mx-auto mb-4" />
                  <h3 className="font-semibold mb-1">{option.title}</h3>
                  <p className="text-sm text-muted-foreground mb-4">{option.desc}</p>
                  <a href={option.href}>
                    <Button variant="outline" size="sm" className="w-full">
                      {option.action}
                    </Button>
                  </a>
                </Card>
              );
            })}
          </div>

          <div className="bg-muted/30 rounded-lg p-8">
            <h2 className="font-semibold text-lg mb-4">Common reasons to reach out:</h2>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>• <strong>Billing questions</strong> — Need help with your subscription or payment?</li>
              <li>• <strong>Feature requests</strong> — Have an idea for KudoSpot?</li>
              <li>• <strong>Bug reports</strong> — Found something broken? Let us know.</li>
              <li>• <strong>Partnerships</strong> — Interested in working together?</li>
              <li>• <strong>Sales inquiries</strong> — Looking for custom plans or enterprise features?</li>
            </ul>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
};

export default Contact;
