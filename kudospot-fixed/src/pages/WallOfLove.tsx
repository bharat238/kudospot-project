import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Share2, Quote, SearchX, MessageSquareQuote } from "lucide-react";
import { Seo } from "@/components/Seo";
import { Stars } from "@/components/StarRating";
import { Avatar } from "@/components/Avatar";
import { PageSkeleton } from "@/components/PageSkeleton";
import { StatusScreen } from "@/components/StatusScreen";
import KudoSpotIcon from "@/components/KudoSpotIcon";
import { toast } from "sonner";

const WallOfLove = () => {
  const { slug } = useParams();
  const [profile, setProfile] = useState<any>(null);
  const [testimonials, setTestimonials] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      if (!slug) return;
      setLoading(true);
      try {
        // Step 1: resolve slug → user_id via collection_forms
        const { data: formData, error: formErr } = await supabase
          .from("collection_forms")
          .select("user_id")
          .eq("public_slug", slug)
          .maybeSingle();

        if (formErr || !formData) {
          setProfile(null);
          setLoading(false);
          return;
        }

        const resolvedUserId = formData.user_id;

        // Step 2: fetch profile and testimonials in parallel using resolved user_id
        const [profileRes, testimonialsRes] = await Promise.all([
          supabase.from("profiles").select("business_name, business_logo_url").eq("id", resolvedUserId).maybeSingle(),
          supabase.from("testimonials")
            .select("id, customer_name, customer_role, customer_company, customer_avatar_url, approved_text, ai_rewritten_text, original_text, rating, created_at")
            .eq("user_id", resolvedUserId)
            .eq("status", "approved")
            .order("created_at", { ascending: false })
        ]);

        if (profileRes.error) throw profileRes.error;

        setProfile(profileRes.data);
        setTestimonials(testimonialsRes.data || []);
      } catch (err) {
        console.error("Error fetching Wall of Love:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [slug]);

  const businessName = profile?.business_name || "Our Business";
  const testimonialCount = testimonials.length;

  const share = () => {
    navigator.clipboard.writeText(window.location.href);
    toast.success("Link copied to clipboard!");
  };

  if (loading) return <PageSkeleton />;

  if (!profile) {
    return (
      <StatusScreen icon={SearchX} tone="error" title="This Wall of Love does not exist">
        <p>Check the address and try again.</p>
        <Button asChild variant="outline" className="mt-6"><Link to="/">Go to KudoSpot</Link></Button>
      </StatusScreen>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-soft flex flex-col font-sans">

      <Seo title={`${businessName}: Wall of Love`} description={`Read what customers say about ${businessName}.`} />
      <header className="py-16 px-4 text-center max-w-4xl mx-auto w-full">
        {profile.business_logo_url && (
          <img src={profile.business_logo_url} alt={businessName} className="h-16 mx-auto mb-6 object-contain" />
        )}
        <h1 className="text-4xl md:text-6xl font-extrabold mb-4 tracking-tight text-foreground">
          <span className="text-primary">Wall of Love</span> for {businessName}
        </h1>
        <p className="text-xl text-muted-foreground mb-8">Loved by our customers</p>
        
        <div className="flex items-center justify-center gap-4 flex-wrap">
          <div className="bg-primary-light text-primary px-5 py-2 rounded-full text-sm font-bold flex items-center gap-2 border border-primary/10">
            <CheckCircle2 className="h-4 w-4" /> {testimonialCount} {testimonialCount === 1 ? "testimonial" : "testimonials"}
          </div>
          <Button variant="outline" size="sm" onClick={share} className="gap-2 border-primary/20 hover:bg-primary/5 text-primary">
            <Share2 className="h-4 w-4" /> Share this page
          </Button>
        </div>
      </header>

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 pb-24">
        {testimonialCount === 0 ? (
          <Card className="p-16 text-center max-w-md mx-auto bg-card border-none shadow-sm">
            <MessageSquareQuote aria-hidden="true" className="mx-auto mb-4 h-10 w-10 text-primary" />
            <h2 className="text-xl font-bold mb-2">No testimonials yet.</h2>
            <p className="text-muted-foreground">{businessName} is just getting started.</p>
          </Card>
        ) : (
          <div className={testimonials.length < 3 ? "mx-auto max-w-2xl space-y-6" : "columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6"}>
            {testimonials.map((t) => (
              <Card key={t.id} className="break-inside-avoid p-8 shadow-sm hover:shadow-md transition-all duration-300 border-none bg-card rounded-2xl group">
                {t.rating ? <div className="mb-5"><Stars value={t.rating} /></div> : null}

                <div className="relative mb-8">
                  <Quote className="absolute -left-3 -top-3 h-10 w-10 text-primary/5 group-hover:text-primary/10 transition-colors" />
                  <p className="text-foreground leading-relaxed whitespace-pre-line relative z-10 text-[15px]">
                    {t.approved_text || t.ai_rewritten_text || t.original_text}
                  </p>
                </div>

                <div className="flex items-center gap-4 pt-6 border-t border-border">
                  <Avatar name={t.customer_name} src={t.customer_avatar_url} className="h-12 w-12" />
                  <div className="min-w-0">
                    <div className="font-bold text-sm text-foreground">{t.customer_name}</div>
                    {(t.customer_role || t.customer_company) && (
                      <div className="text-xs text-muted-foreground truncate mt-0.5">
                        {t.customer_role}{t.customer_role && t.customer_company ? " at " : ""}{t.customer_company}
                      </div>
                    )}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </main>

      <footer className="py-12 border-t border-primary/10 bg-card mt-auto">
        <div className="container mx-auto px-4 flex flex-col items-center gap-4">
          <Link to="/" className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
            <KudoSpotIcon className="h-6 w-6 opacity-70" />
            <span className="text-base font-semibold tracking-tight">Powered by KudoSpot</span>
          </Link>
          <p className="text-[11px] text-muted-foreground uppercase tracking-[0.2em] opacity-40 font-bold">
            Turn testimonials into revenue
          </p>
        </div>
      </footer>
    </div>
  );
};

export default WallOfLove;
