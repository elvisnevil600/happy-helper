import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  BookOpen,
  CheckCircle2,
  Clock3,
  Crown,
  CreditCard,
  Layers3,
  LockKeyhole,
  Presentation,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Users,
} from "lucide-react";
import AppHeader from "@/components/AppHeader";
import CelestialBackground from "@/components/CelestialBackground";

const availableFeatures = [
  {
    title: "Church hymn collections",
    description: "Build and organise hymn lists for Sunday services, special events and other worship gatherings.",
    Icon: BookOpen,
  },
  {
    title: "Private church workspace",
    description: "Keep each church's collections and workspace data protected behind authorised sign-in.",
    Icon: LockKeyhole,
  },
];

const upcomingFeatures = [
  {
    title: "Member & role management",
    description: "Invite team members and assign clear owner, administrator, editor and viewer permissions.",
    status: "Next in development",
    Icon: Users,
  },
  {
    title: "Multiple church workspaces",
    description: "Manage more than one church workspace from a single administrator account.",
    status: "In development",
    Icon: Layers3,
  },
  {
    title: "Worship presentation tools",
    description: "Prepare clear, congregation-ready hymn slides and manage presentation sessions.",
    status: "Planned",
    Icon: Presentation,
  },
  {
    title: "Usage & activity reports",
    description: "Understand how your workspace and hymn collections are being used over time.",
    status: "Planned",
    Icon: BarChart3,
  },
];

const ChurchPremium = () => {
  const [method, setMethod] = useState<"mpesa" | "card">("mpesa");
  const [notice, setNotice] = useState(false);
  return (
  <>
    <CelestialBackground />
    <AppHeader />
    <main className="container relative z-10 min-h-[75dvh] px-4 py-8 pb-24 animate-fade-in">
      <div className="mx-auto max-w-6xl">
        <Link
          to="/church"
          className="inline-flex min-h-10 items-center gap-2 text-sm font-medium text-muted-foreground transition hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to church workspace
        </Link>

        <section className="relative mt-4 overflow-hidden rounded-[2rem] border border-[#c9b77e]/35 bg-[#142f25] text-[#f8f3e6] shadow-elevated">
          <div className="pointer-events-none absolute -right-20 -top-28 h-80 w-80 rounded-full border border-[#e8d59e]/15" />
          <div className="pointer-events-none absolute -right-5 -top-12 h-56 w-56 rounded-full border border-[#e8d59e]/15" />
          <div className="relative grid gap-8 p-7 sm:p-10 lg:grid-cols-[1.5fr_0.8fr] lg:items-center lg:p-12">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#e8d59e]/30 bg-white/5 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#f0dda7]">
                <Crown className="h-3.5 w-3.5" />
                Institutional edition
              </div>
              <h1 className="mt-5 max-w-2xl font-display text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
                Church Edition <span className="text-[#e8d59e]">Premium</span>
              </h1>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-[#e3e8df]/85 sm:text-base">
                A dedicated digital workspace for churches to organise hymns, prepare worship services and equip their teams with dependable tools.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  to="/church/collections"
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#e8d59e] px-5 text-sm font-semibold text-[#183629] transition hover:bg-[#f3e6bd]"
                >
                  Explore collections
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <span className="inline-flex min-h-11 items-center rounded-full border border-white/20 px-4 text-xs font-medium text-[#f8f3e6]/85">
                  Core hymnal remains free
                </span>
              </div>
            </div>

            <div className="rounded-2xl border border-white/15 bg-white/[0.07] p-5 backdrop-blur-sm sm:p-6">
              <div className="flex items-center gap-2 text-[#e8d59e]">
                <Sparkles className="h-4 w-4" />
                <p className="text-xs font-semibold uppercase tracking-[0.16em]">Plan overview</p>
              </div>
              <p className="mt-4 font-display text-2xl font-semibold">Built for church teams</p>
              <div className="mt-5 space-y-3">
                <div className="flex items-center justify-between border-b border-white/10 pb-3 text-sm">
                  <span className="text-[#e3e8df]/75">Available now</span>
                  <span className="font-semibold text-[#f8f3e6]">2 features</span>
                </div>
                <div className="flex items-center justify-between border-b border-white/10 pb-3 text-sm">
                  <span className="text-[#e3e8df]/75">In the roadmap</span>
                  <span className="font-semibold text-[#f8f3e6]">4 features</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-[#e3e8df]/75">Payments</span>
                  <span className="rounded-full bg-white/10 px-2.5 py-1 text-xs font-semibold text-[#f0dda7]">Not enabled</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mt-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">Included today</p>
            <h2 className="mt-2 font-display text-2xl font-semibold text-foreground sm:text-3xl">Your church workspace</h2>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              These capabilities are available in the current Church Edition experience.
            </p>
          </div>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {availableFeatures.map(({ title, description, Icon }) => (
              <article key={title} className="rounded-2xl border border-[#c9b77e]/30 bg-card/90 p-5 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-md sm:p-6">
                <div className="flex items-start justify-between gap-4">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#234536] text-[#e8d59e]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1.5 text-[11px] font-semibold text-emerald-800">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Available
                  </span>
                </div>
                <h3 className="mt-5 font-display text-lg font-semibold text-foreground">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-11">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">Product roadmap</p>
              <h2 className="mt-2 font-display text-2xl font-semibold text-foreground sm:text-3xl">More tools for growing church teams</h2>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                The next capabilities planned for Church Edition Premium.
              </p>
            </div>
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card/80 px-3 py-2 text-xs font-medium text-muted-foreground">
              <Clock3 className="h-3.5 w-3.5" />
              Rolling out in stages
            </span>
          </div>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {upcomingFeatures.map(({ title, description, status, Icon }) => (
              <article key={title} className="rounded-2xl border border-border bg-card/75 p-5 transition duration-200 hover:border-[#c9b77e]/50 hover:bg-card sm:p-6">
                <div className="flex items-start justify-between gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-muted text-brand">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="rounded-full bg-muted px-3 py-1.5 text-[11px] font-semibold text-muted-foreground">{status}</span>
                </div>
                <h3 className="mt-5 font-display text-lg font-semibold text-foreground">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-10 overflow-hidden rounded-2xl border border-border bg-card/90 shadow-sm">
          <div className="border-b border-border p-6 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">Membership</p>
            <h2 className="mt-2 font-display text-2xl font-semibold text-foreground">Choose your payment method</h2>
            <p className="mt-2 text-sm text-muted-foreground">Select a preferred way to pay for your church subscription.</p>
          </div>
          <div className="grid gap-6 p-6 sm:p-8 lg:grid-cols-2">
            <div>
              <div className="grid gap-3 sm:grid-cols-2">
                <button type="button" aria-pressed={method === "mpesa"} onClick={() => { setMethod("mpesa"); setNotice(false); }} className={method === "mpesa" ? "rounded-xl border-2 border-[#2d7651] bg-[#2d7651]/5 p-4 text-left" : "rounded-xl border border-border p-4 text-left hover:border-[#c9b77e]"}>
                  <Smartphone className="mb-3 h-6 w-6 text-[#167344]" /><span className="block text-sm font-semibold text-foreground">M-Pesa</span><span className="text-xs text-muted-foreground">Mobile money</span>
                </button>
                <button type="button" aria-pressed={method === "card"} onClick={() => { setMethod("card"); setNotice(false); }} className={method === "card" ? "rounded-xl border-2 border-[#2d7651] bg-[#2d7651]/5 p-4 text-left" : "rounded-xl border border-border p-4 text-left hover:border-[#c9b77e]"}>
                  <CreditCard className="mb-3 h-6 w-6 text-brand" /><span className="block text-sm font-semibold text-foreground">Bank card</span><span className="text-xs text-muted-foreground">Visa / Mastercard</span>
                </button>
              </div>
              <div className="mt-4 rounded-xl bg-muted/50 p-4">
                <p className="text-sm font-semibold text-foreground">{method === "mpesa" ? "M-Pesa checkout" : "Card checkout"}</p>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{method === "mpesa" ? "A secure STK push will be sent to your phone once M-Pesa payments are activated." : "A secure card payment page will be provided once card payments are activated."}</p>
              </div>
              <button type="button" onClick={() => setNotice(true)} className="mt-5 min-h-11 rounded-full bg-[#234536] px-6 text-sm font-semibold text-white hover:bg-[#2d5742]">Continue to checkout <ArrowRight className="ml-2 inline h-4 w-4" /></button>
              {notice && <p role="status" className="mt-3 rounded-lg border border-[#c9b77e]/40 bg-[#c9b77e]/10 p-3 text-sm text-foreground">Checkout is not connected yet. No payment has been requested or processed.</p>}
            </div>
            <aside className="rounded-2xl border border-[#c9b77e]/35 bg-[#f5f0e4] p-5 text-[#1d3528]">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#56705f]">Subscription summary</p>
              <h3 className="mt-3 font-display text-xl font-semibold">Church Edition Premium</h3>
              <p className="mt-2 text-sm text-[#56705f]">Institutional access for your church team.</p>
              <div className="my-5 border-t border-[#d9cfb7]" />
              <div className="flex justify-between text-sm"><span className="text-[#56705f]">Billing cycle</span><strong>To be confirmed</strong></div>
              <div className="mt-3 flex justify-between text-sm"><span className="text-[#56705f]">Price</span><strong>To be announced</strong></div>
              <div className="my-5 border-t border-[#d9cfb7]" />
              <p className="flex gap-2 text-xs leading-5 text-[#56705f]"><ShieldCheck className="h-4 w-4 shrink-0" />Secure payment processing will be enabled after approval and provider integration.</p>
            </aside>
          </div>
        </section>

        <section className="mt-10 overflow-hidden rounded-2xl border border-[#c9b77e]/35 bg-card/90">
          <div className="grid gap-6 p-6 sm:p-8 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <div className="flex items-center gap-2 text-brand">
                <ShieldCheck className="h-5 w-5" />
                <p className="text-xs font-semibold uppercase tracking-[0.16em]">Availability & trust</p>
              </div>
              <h2 className="mt-3 font-display text-xl font-semibold text-foreground sm:text-2xl">Designed with approval and transparency in mind</h2>
              <p className="mt-2 max-w-3xl text-sm leading-6 text-muted-foreground">
                Church Edition Premium is still under development. Pricing, subscriptions and payment activation will only be considered after the appropriate AIC approval. No payments are collected here, and the public hymnal remains free to access.
              </p>
            </div>
            <Link
              to="/church/collections"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#234536] px-5 text-sm font-semibold text-[#f8f3e6] transition hover:bg-[#2d5742]"
            >
              Open hymn collections
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>

        <p className="mt-8 text-center text-xs text-muted-foreground">Wende Nyasaye · Church Edition</p>
      </div>
    </main>
  </>
);

  );
};

export default ChurchPremium;
