import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { BookOpen, Building2, LogOut, ShieldCheck, Users, Crown } from "lucide-react";
import AppHeader from "@/components/AppHeader";
import CelestialBackground from "@/components/CelestialBackground";
import { supabase } from "@/integrations/supabase/client";

type Membership = {
  church_id: string;
  role: string;
  churches: { name: string } | { name: string }[] | null;
};

const ChurchDashboard = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [email, setEmail] = useState("");
  const [membership, setMembership] = useState<Membership | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    const loadWorkspace = async () => {
      const { data: sessionData, error: sessionError } = await supabase.auth.getSession();
      if (!active) return;
      if (sessionError || !sessionData.session) {
        navigate("/church/login", { replace: true });
        return;
      }
      setEmail(sessionData.session.user.email ?? "");
      const { data, error: membershipError } = await supabase
        .from("church_memberships")
        .select("church_id, role, churches(name)")
        .eq("user_id", sessionData.session.user.id)
        .limit(1)
        .maybeSingle();
      if (!active) return;
      if (membershipError) {
        setError("Your account is signed in, but the Church Edition database setup has not been completed yet. Ask the project administrator to apply the Supabase migration.");
      } else if (data) {
        setMembership(data as Membership);
      } else {
        setError("No church workspace is linked to this account yet. Register through Create a church account.");
      }
      setLoading(false);
    };
    void loadWorkspace();
    return () => { active = false; };
  }, [navigate]);

  const signOut = async () => {
    await supabase.auth.signOut();
    navigate("/church/login", { replace: true });
  };

  const church = Array.isArray(membership?.churches)
    ? membership?.churches[0]
    : membership?.churches;

  return (
    <>
      <CelestialBackground />
      <AppHeader />
      <main className="container relative z-10 min-h-[75dvh] px-4 py-10 pb-24 animate-fade-in">
        <div className="mx-auto max-w-5xl">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-brand">Church Edition</p>
              <h1 className="mt-2 font-display text-3xl font-semibold text-foreground sm:text-4xl">Church workspace</h1>
              <p className="mt-2 text-sm text-muted-foreground">{email}</p>
            </div>
            <button onClick={signOut} className="inline-flex h-10 items-center gap-2 rounded-full border border-border bg-card/70 px-4 text-sm font-medium text-foreground hover:bg-card">
              <LogOut className="h-4 w-4" /> Sign out
            </button>
          </div>

          {loading ? (
            <div className="mt-8 rounded-2xl border border-border bg-card/70 p-8 text-center text-muted-foreground">Loading your church workspace…</div>
          ) : error ? (
            <div role="status" className="mt-8 rounded-2xl border border-[#c9b77e]/40 bg-card/80 p-6">
              <div className="flex items-center gap-3 text-foreground"><ShieldCheck className="h-5 w-5 text-brand" /><h2 className="font-display text-xl font-semibold">Account connected</h2></div>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{error}</p>
              <p className="mt-3 text-xs text-muted-foreground">Your free hymnal remains available while this setup is completed.</p>
            </div>
          ) : membership ? (
            <>
              <section className="mt-8 rounded-3xl border border-[#c9b77e]/35 bg-[#183629] p-7 text-[#f8f3e6] shadow-elevated">
                <div className="flex items-center gap-3 text-[#e8d59e]"><Building2 className="h-6 w-6" /><span className="text-xs font-semibold uppercase tracking-[0.22em]">Your church</span></div>
                <h2 className="mt-3 font-display text-3xl font-semibold">{church?.name ?? "Church workspace"}</h2>
                <p className="mt-2 text-sm text-[#e3e8df]/80">Your access role: <span className="font-semibold capitalize text-[#e8d59e]">{membership.role}</span></p>
              </section>
              <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {[
                  { title: "Hymn collections", description: "Organise hymns for your church services.", Icon: BookOpen, href: "/church/collections", linkLabel: "Open collections" },
                  { title: "Church members", description: "Member invitations and role management are part of the upcoming package.", Icon: Users, href: "/church/premium", linkLabel: "View package" },
                  { title: "Access and security", description: "Church data is separated by secure permissions.", Icon: ShieldCheck, href: "/church/premium", linkLabel: "View package" },
                ].map(({ title, description, Icon, href, linkLabel }) => (
                  <article key={title} className="rounded-2xl border border-border bg-card/75 p-5">
                    <Icon className="h-6 w-6 text-brand" />
                    <h3 className="mt-4 font-display text-lg font-semibold text-foreground">{title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{description}</p>
                    <Link to={href} className="mt-4 inline-flex items-center text-xs font-semibold uppercase tracking-wider text-brand hover:underline">{linkLabel} →</Link>
                  </article>
                ))}
              </div>
              <Link to="/church/premium" className="mt-6 flex flex-col gap-3 rounded-2xl border border-[#c9b77e]/45 bg-[#183629] p-5 text-[#f8f3e6] transition hover:bg-[#214735] sm:flex-row sm:items-center sm:justify-between">
                <span className="flex items-center gap-3"><Crown className="h-6 w-6 text-[#e8d59e]" /><span><span className="block font-display text-xl font-semibold">Church Edition Premium</span><span className="mt-1 block text-sm text-[#e3e8df]/80">See the full package, features and rollout status.</span></span></span>
                <span className="text-sm font-semibold text-[#e8d59e]">Explore package →</span>
              </Link>
            </>
          ) : null}
          <Link to="/" className="mt-8 inline-flex text-sm font-medium text-brand hover:underline">← Return to the free hymnal</Link>
        </div>
      </main>
    </>
  );
};

export default ChurchDashboard;
