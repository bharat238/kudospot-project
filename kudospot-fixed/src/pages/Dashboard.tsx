import { PageHeader } from "@/components/PageHeader";
import { ListSkeleton } from "@/components/PageSkeleton";
import { Avatar } from "@/components/Avatar";
import { useEffect, useState } from "react";
import { AppShell } from "@/components/AppShell";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { Link } from "react-router-dom";
import { Plus, Copy, ExternalLink } from "lucide-react";
import { OnboardingWizard } from "@/components/OnboardingWizard";
import KudoSpotIcon from "@/components/KudoSpotIcon";
import { toast } from "sonner";

const Dashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({ total: 0, pending: 0, rewritten: 0, approved: 0 });
  const [recent, setRecent] = useState<any[]>([]);
  const [profile, setProfile] = useState<any | null>(null);
  const [loadingProfile, setLoadingProfile] = useState(true);
  const [wallSlug, setWallSlug] = useState<string | null>(null);

  const reloadProfile = async () => {
    if (!user) return;
    const { data } = await supabase.from("profiles").select("*").eq("id", user.id).maybeSingle();
    setProfile(data);
    setLoadingProfile(false);
  };

  useEffect(() => {
    if (!user) return;
    reloadProfile();
    // Fetch wall slug from collection_forms
    supabase
      .from("collection_forms")
      .select("public_slug")
      .eq("user_id", user.id)
      .limit(1)
      .maybeSingle()
      .then(({ data }) => {
        if (data?.public_slug) setWallSlug(data.public_slug);
      });
    (async () => {
      const { data } = await supabase
        .from("testimonials")
        .select("*")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false });
      const list = data || [];
      setRecent(list.slice(0, 5));
      setStats({
        total: list.length,
        pending: list.filter((t) => t.status === "pending").length,
        rewritten: list.filter((t) => t.status === "ai_rewritten").length,
        approved: list.filter((t) => t.status === "approved" || t.status === "published").length,
      });
    })();
  }, [user]);

  const cards = [
    { label: "Total testimonials", value: stats.total },
    { label: "Pending review", value: stats.pending },
    { label: "AI rewritten", value: stats.rewritten },
    { label: "Approved", value: stats.approved },
  ];

  if (loadingProfile) return <AppShell><ListSkeleton rows={4} /></AppShell>;
  if (profile && !profile.onboarding_completed) {
    return <OnboardingWizard onDone={reloadProfile} />;
  }

  return (
    <AppShell>
      <PageHeader
        title="Dashboard"
        description="Your social proof at a glance."
        actions={<Button asChild><Link to="/testimonials"><Plus /> Add testimonial</Link></Button>}
      />

      <dl className="mb-8 grid grid-cols-2 gap-px overflow-hidden rounded-xl border bg-border md:grid-cols-4">
        {cards.map((c) => (
          <div key={c.label} className="flex flex-col-reverse bg-card p-5">
            <dt className="text-sm text-muted-foreground">{c.label}</dt>
            <dd className="font-display text-4xl font-bold tabular-nums">{c.value}</dd>
          </div>
        ))}
      </dl>

      <section className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b pb-6">
        <div className="min-w-0">
          <h2 className="text-lg font-bold">Your Wall of Love</h2>
          <p className="max-w-xs truncate text-sm text-muted-foreground">
            {wallSlug ? `${window.location.host}/wall/${wallSlug}` : "Create a collection form to get your link."}
          </p>
        </div>
        <div className="flex gap-2">
          <Button size="sm" variant="outline" disabled={!wallSlug} onClick={() => { navigator.clipboard.writeText(`${window.location.origin}/wall/${wallSlug}`); toast.success("Wall of Love link copied"); }}>
            <Copy /> Copy link
          </Button>
          <Button size="sm" variant="outline" disabled={!wallSlug} onClick={() => window.open(`/wall/${wallSlug}`, "_blank", "noopener")}>
            <ExternalLink /> View
          </Button>
        </div>
      </section>

      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-semibold text-lg">Recent testimonials</h2>
          <Link to="/testimonials" className="text-sm text-primary hover:underline">View all →</Link>
        </div>
        {recent.length === 0 ? (
          <div className="text-center py-12 text-muted-foreground">
            <KudoSpotIcon className="h-12 w-12 mx-auto mb-3 opacity-20" />
            <p className="mb-4">No testimonials yet. Add your first one to start.</p>
            <Link to="/testimonials"><Button variant="outline"><Plus className="h-4 w-4 mr-1" /> Add testimonial</Button></Link>
          </div>
        ) : (
          <div className="divide-y divide-border">
            {recent.map((t) => (
              <div key={t.id} className="py-3 flex items-start gap-3">
                <Avatar name={t.customer_name} src={t.customer_avatar_url} />
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-baseline gap-x-2 mb-1">
                    <span className="font-medium text-sm">{t.customer_name}</span>
                    <span className="text-xs text-muted-foreground">{t.customer_role}</span>
                  </div>
                  <p className="text-sm text-muted-foreground line-clamp-2">{t.ai_rewritten_text || t.original_text}</p>
                </div>
                <StatusBadge status={t.status} />
              </div>
            ))}
          </div>
        )}
      </Card>
    </AppShell>
  );
};

const StatusBadge = ({ status }: { status: string }) => {
  const map: Record<string, { label: string; cls: string }> = {
    pending: { label: "Pending", cls: "bg-warning/10 text-warning" },
    ai_rewritten: { label: "Rewritten", cls: "bg-primary-light text-primary" },
    approved: { label: "Approved", cls: "bg-success/10 text-success" },
    published: { label: "Published", cls: "bg-success/10 text-success" },
  };
  const s = map[status] || map.pending;
  return <span className={`text-xs px-2 py-1 rounded-full font-medium ${s.cls}`}>{s.label}</span>;
};

export default Dashboard;
