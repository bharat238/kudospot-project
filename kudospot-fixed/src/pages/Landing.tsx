import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Stars } from "@/components/StarRating";
import { HeroCanvas } from "@/components/site/HeroCanvas";
import { PlanTable } from "@/components/site/PlanTable";
import { ProofStory } from "@/components/site/ProofStory";
import { Reveal } from "@/components/site/Reveal";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";
import faqs from "@/seo/faqs.json";

const problems = [
  { title: "You forget to ask", body: "Clients are happiest right after delivery. A week later the moment has passed." },
  { title: "Replies are vague", body: "“Great service!” gives a buyer nothing. Guided questions get you the before and after." },
  { title: "Proof stays in your chats", body: "Kind words sit in WhatsApp and email, where no new client will ever see them." },
];

const Landing = () => {
  // Honour /#how and similar links once the lazy route has rendered.
  useEffect(() => {
    if (window.location.hash) document.querySelector(window.location.hash)?.scrollIntoView();
  }, []);

  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main id="main">
        <section className="relative isolate overflow-hidden bg-gradient-soft">
          <HeroCanvas />
          <div className="container grid12 relative items-center pb-24 pt-16 md:pb-32 md:pt-24">
            <div className="col-span-4 md:col-span-7">
              <Reveal as="p" className="eyebrow">Testimonial software for Indian businesses</Reveal>
              <Reveal delay={80}><h1 className="mt-4 text-display font-bold">Turn client praise into your next client.</h1></Reveal>
              <Reveal delay={160}>
                <p className="mt-6 max-w-xl text-lg text-muted-foreground">
                  KudoSpot collects testimonials with one link, polishes them with AI, gets your client’s approval and puts them on your site.
                </p>
              </Reveal>
              <Reveal delay={240} className="mt-8 flex flex-wrap gap-3">
                <Button asChild size="lg" className="group shadow-glow">
                  <Link to="/signup">Start free <ArrowRight className="transition-transform group-hover:translate-x-1" /></Link>
                </Button>
                <Button asChild size="lg" variant="outline"><a href="#how">See how it works</a></Button>
              </Reveal>
              <Reveal as="p" delay={320} className="mt-4 text-sm text-muted-foreground">No card needed. Paid plans from ₹499 a month.</Reveal>
            </div>

            <Reveal delay={200} className="col-span-4 md:col-span-5">
              <div className="relative pb-10">
                <figure className="glass rounded-2xl p-6 pb-16">
                  <Stars value={5} />
                  <blockquote className="mt-4 font-display text-2xl">“She asked the right questions and delivered the logo two days early.”</blockquote>
                  <figcaption className="mt-4 text-sm text-muted-foreground">Sample card: how an approved testimonial looks</figcaption>
                </figure>
                <div aria-hidden="true" className="glass absolute -bottom-2 right-4 w-60 rounded-xl p-4 text-sm md:-right-4">
                  <p className="font-semibold">Approval link</p>
                  <p className="text-muted-foreground">The client confirms the wording.</p>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="container section">
          <Reveal><h2 className="max-w-2xl text-4xl font-bold">Good work rarely turns into visible proof</h2></Reveal>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {problems.map((p, i) => (
              <Reveal key={p.title} delay={i * 90} className="border-t-2 border-foreground pt-5">
                <h3 className="text-xl font-bold">{p.title}</h3>
                <p className="mt-2 text-muted-foreground">{p.body}</p>
              </Reveal>
            ))}
          </div>
        </section>

        <ProofStory />

        <section id="pricing" className="container section scroll-mt-16">
          <Reveal>
            <h2 className="text-4xl font-bold">Priced in rupees</h2>
            <p className="mt-3 text-muted-foreground">Start free. Upgrade when you have more proof to show.</p>
          </Reveal>
          <div className="mt-10"><PlanTable /></div>
        </section>

        <section id="faq" className="section border-t bg-card">
          <div className="container grid12">
            <h2 className="col-span-4 text-4xl font-bold">Questions</h2>
            <Accordion type="single" collapsible className="col-span-4 md:col-span-8">
              {faqs.map((f, i) => (
                <AccordionItem key={f.q} value={`q${i}`}>
                  <AccordionTrigger className="text-left text-lg">{f.q}</AccordionTrigger>
                  <AccordionContent className="text-base text-muted-foreground">{f.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        <section className="container section">
          <Reveal className="rounded-3xl bg-foreground px-6 py-16 text-center text-background md:px-12">
            <h2 className="text-5xl font-bold">Ask your last happy client today.</h2>
            <p className="mx-auto mt-4 max-w-md opacity-80">Make a form, copy the link, send it.</p>
            <Button asChild size="lg" className="mt-8"><Link to="/signup">Create your form</Link></Button>
          </Reveal>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
};

export default Landing;
