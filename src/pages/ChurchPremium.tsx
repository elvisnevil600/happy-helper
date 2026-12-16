import { Link } from "react-router-dom";
import { ArrowLeft, BarChart3, BookOpen, Building2, CheckCircle2, Clock3, ShieldCheck, Users, Presentation, Layers3 } from "lucide-react";
import AppHeader from "@/components/AppHeader";
import CelestialBackground from "@/components/CelestialBackground";

const features = [
  { title: "Church hymn collections", description: "Create service-specific hymn lists and organise hymns for worship.", status: "Available", Icon: BookOpen, available: true },
  { title: "Secure church workspace", description: "A private workspace with church-level access controls and protected data.", status: "Foundation ready", Icon: ShieldCheck, available: true },
  { title: "Multiple church workspaces", description: "Support for administrators who oversee more than one church.", status: "In development", Icon: Layers3, available: false },
  { title: "Member and role management", description: "Invite church members and assign owner, administrator, editor or viewer permissions.", status: "Coming next", Icon: Users, available: false },
  { title: "Worship presentation tools", description: "Prepare and present hymn slides for congregational worship.", status: "Planned upgrade", Icon: Presentation, available: false },
  { title: "Usage and activity reports", description: "View collection activity and workspace usage summaries.", status: "Planned upgrade", Icon: BarChart3, available: false },
];

const ChurchPremium = () => (
  <>
    <CelestialBackground />
    <AppHeader />
    <main className="container relative z-10 min-h-[75dvh] px-4 py-8 pb-24 animate-fade-in">
      <div className="mx-auto max-w-5xl">
        <Link to="/church" className="inline-flex min-h-10 items-center gap-2 text-sm text-muted-foreground hover:text-foreground"><ArrowLeft className="h-4 w-4" /> Church workspace</Link>
        <section className="mt-4 overflow-hidden rounded-3xl border border-[#c9b77e]/40 bg-[#183629] p-7 text-[#f8f3e6] shadow-elevated sm:p-10">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#e8d59e]">Institutional plan</p>
          <h1 className="mt-3 font-display text-3xl font-semibold sm:text-4xl">Church Edition Premium</h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#e3e8df]/85 sm:text-base">A central worship and hymnal workspace for churches — built around organised services, secure access and tools for church teams.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <span className="rounded-full border border-[#e8d59e]/40 bg-white/5 px-4 py-2 text-xs font-semibold text-[#f1dfad]">Core hymnal stays free</span>
            <span className="rounded-full border border-[#e8d59e]/40 bg-white/5 px-4 py-2 text-xs font-semibold text-[#f1dfad]">No payment enabled</span>
          </div>
        </section>

        <section className="mt-8">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div><p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">Package features</p><h2 className="mt-2 font-display text-2xl font-semibold text-foreground">What Church Edition includes</h2></div>
            <p className="text-xs text-muted-foreground">Feature rollout status</p>
          </div>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {features.map(({ title, description, status, Icon, available }) => (
              <article key={title} className="rounded-2xl border border-border bg-card/80 p-5">
                <div className="flex items-start justify-between gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#234536] text-[#e8d59e]"><Icon className="h-5 w-5" /></span>
                  <span className={available ? "inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-800" : "inline-flex items-center gap-1 rounded-full bg-muted px-2.5 py-1 text-[11px] font-semibold text-muted-foreground"}>{available ? <CheckCircle2 className="h-3 w-3" /> : <Clock3 className="h-3 w-3" />}{status}</span>
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold text-foreground">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-8 rounded-2xl border border-[#c9b77e]/35 bg-card/80 p-6">
          <div className="flex items-center gap-3"><Building2 className="h-5 w-5 text-brand" /><h2 className="font-display text-xl font-semibold text-foreground">Availability and pricing</h2></div>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">The package is being built and is not yet open for paid subscriptions. Pricing, billing and activation will only be published after the appropriate AIC approval. No payment is being collected on this page.</p>
          <p className="mt-4 text-xs text-muted-foreground">You can use the current church workspace and collections while the remaining features are developed.</p>
          <Link to="/church/collections" className="mt-5 inline-flex min-h-10 items-center justify-center rounded-full bg-[#234536] px-5 text-sm font-semibold text-[#f8f3e6] transition hover:bg-[#2d5742]">Open hymn collections</Link>
        </section>
        <p className="mt-8 text-center text-xs text-muted-foreground">Wende Nyasaye · Church Edition</p>
      </div>
    </main>
  </>
);

export default ChurchPremium;
