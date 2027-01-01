import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const categories = [
  {
    title: "Getting Started",
    faqs: [
      {
        q: "How do I collect testimonials?",
        a: "Create a collection form in the Collect section. You'll get a unique shareable link that you can send to customers via email, SMS, or embed on your website. Customers fill in their testimonial, and you get notified.",
      },
      {
        q: "How does the AI rewrite feature work?",
        a: "Paste or type a raw testimonial, and our AI (powered by Groq and Claude) will polish it. The rewrite keeps the customer's original meaning and voice while improving clarity, flow, and persuasiveness.",
      },
      {
        q: "Can I customize the look of my forms and widgets?",
        a: "Yes. Each form and widget can be customized with your brand color and corner radius preference. Text, fields, and themes adjust to match your branding.",
      },
    ],
  },
  {
    title: "Features",
    faqs: [
      {
        q: "What's the difference between widgets and case studies?",
        a: "Widgets are embeddable testimonial cards you can put on your website, landing pages, or anywhere online. Case studies are longer-form, formatted pages that tell a complete customer success story.",
      },
      {
        q: "What can I do with the social post generator?",
        a: "For each testimonial, we generate 3 different social media posts tailored for LinkedIn, Twitter, and more. One-click copy and post to your social channels.",
      },
      {
        q: "How does the Wall of Love work?",
        a: "A Wall of Love is a beautiful public page showcasing your best testimonials and reviews. You get a unique URL to share, and it auto-updates as new testimonials are approved.",
      },
      {
        q: "How do customer approvals work?",
        a: "From a testimonial you can send the customer an approval link. When they open it, they confirm the wording before you publish.",
      },
    ],
  },
  {
    title: "Billing & Plans",
    faqs: [
      {
        q: "How does billing work?",
        a: "We use Razorpay to handle payments. Subscriptions are charged monthly on the same day each month. You can cancel anytime from your Settings. Free tier requires no payment.",
      },
      {
        q: "What payment methods do you accept?",
        a: "Razorpay supports all major credit and debit cards, UPI, net banking, and more. We accept payments from India and internationally.",
      },
      {
        q: "What happens to my data if I downgrade my plan?",
        a: "All your testimonials, widgets, and case studies remain. You just can't create new ones beyond the free plan limits until you upgrade again.",
      },
      {
        q: "Do you offer refunds?",
        a: "Charges are non-refundable except where required by law. You can cancel any time from Settings.",
      },
      {
        q: "Can I change plans anytime?",
        a: "Absolutely. Upgrade or downgrade from your Settings page anytime. Changes take effect immediately.",
      },
    ],
  },
];

const Help = () => {

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <span id="main" tabIndex={-1} />

      {/* Header */}
      <section className="bg-gradient-soft">
        <div className="container mx-auto py-20 md:py-28 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Help & FAQ</h1>
          <p className="text-lg text-muted-foreground mb-8">Everything you need to know about KudoSpot</p>
          <a href="mailto:hello@kudospot.io" className="text-primary hover:underline">
            Can't find what you're looking for? Email us →
          </a>
        </div>
      </section>

      {/* FAQ sections */}
      <section className="container mx-auto py-20">
        <div className="max-w-2xl mx-auto space-y-16">
          {categories.map((category, i) => (
            <div key={i}>
              <h2 className="text-2xl font-bold mb-6">{category.title}</h2>
              <Accordion type="single" collapsible className="space-y-3">
                {category.faqs.map((faq, j) => (
                  <AccordionItem
                    key={j}
                    value={`faq-${i}-${j}`}
                    className="border border-border rounded-lg px-4"
                  >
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
          ))}
        </div>
      </section>

      {/* Contact CTA */}
      <section className="bg-muted/30 py-16">
        <div className="container mx-auto text-center">
          <h2 className="text-2xl font-bold mb-4">Still have questions?</h2>
          <p className="text-muted-foreground mb-6">Our team is here to help. Reach out anytime.</p>
          <a href="mailto:hello@kudospot.io">
            <Button>Contact us</Button>
          </a>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
};

export default Help;
