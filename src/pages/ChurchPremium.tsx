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

        <section className="mt-10 overflow-hidden rounded-[1.75rem] border border-[#c9b77e]/40 bg-card/95 shadow-sm">
          <div className="grid gap-6 p-6 sm:p-8 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#c9b77e]/50 bg-[#f5f0df] px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#6b5725]">
                <Crown className="h-3.5 w-3.5" /> Individual plan
              </div>
              <h2 className="mt-4 font-display text-2xl font-semibold text-foreground sm:text-3xl">Ad-Free Reader Premium</h2>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">
                Enjoy the Wende Nyasaye hymnal without advertisements. The complete core hymn library will remain free for everyone; Premium is an optional upgrade for readers who prefer an uninterrupted experience.
              </p>
              <ul className="mt-5 grid gap-2 text-sm text-foreground sm:grid-cols-2">
                <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-emerald-700" /> Ad-free hymnal browsing</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-emerald-700" /> Uninterrupted hymn reading</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-emerald-700" /> Full free-library access</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-emerald-700" /> Optional upgrade; not required</li>
              </ul>
            </div>
            <div className="min-w-[210px] rounded-2xl border border-[#d8cfba] bg-[#fbfaf6] p-5 text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#6d806f]">Reader Premium</p>
              <p className="mt-3 font-display text-2xl font-semibold text-[#183629]">Price TBC</p>
              <span className="mt-3 inline-flex rounded-full bg-[#eee8d7] px-3 py-1.5 text-xs font-semibold text-[#705b2c]">Coming soon</span>
              <p className="mt-3 text-xs leading-5 text-[#788078]">Subscriptions will open after ad delivery and account entitlements are configured.</p>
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

        <section className="mt-12 overflow-hidden rounded-[1.75rem] border border-[#d8cfba] bg-[#fbfaf6] shadow-[0_24px_70px_-35px_rgba(20,47,37,0.35)]">
          <div className="grid lg:grid-cols-[1.35fr_0.85fr]">
            <div className="p-6 sm:p-9 lg:p-10">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#6d806f]">Secure checkout</p>
                  <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#183629] sm:text-3xl">Complete your subscription</h2>
                  <p className="mt-2 max-w-xl text-sm leading-6 text-[#6b756c]">Choose how your church would prefer to pay. Your selection is saved only for this page preview.</p>
                </div>
                <span className="inline-flex items-center gap-2 rounded-full border border-[#d9e6dc] bg-[#eef5ef] px-3 py-2 text-xs font-semibold text-[#285b3e]">
                  <ShieldCheck className="h-4 w-4" /> Secure payment options
                </span>
              </div>

              <div className="mt-8">
                <p className="text-sm font-semibold text-[#243c2d]">1. Select payment method</p>
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  <button type="button" aria-pressed={method === "mpesa"} onClick={() => { setMethod("mpesa"); setNotice(false); }} className={method === "mpesa" ? "group rounded-2xl border-2 border-[#27734b] bg-[#f0f7f1] p-4 text-left shadow-[0_8px_24px_-18px_rgba(39,115,75,0.65)] transition" : "group rounded-2xl border border-[#e3e0d7] bg-white p-4 text-left transition hover:border-[#b8c9ba] hover:bg-[#fbfcfa]"}>
                    <div className="flex items-center justify-between">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#e2f1e6] text-[#16804a]"><Smartphone className="h-5 w-5" /></span>
                      <span className={method === "mpesa" ? "flex h-5 w-5 items-center justify-center rounded-full border-[5px] border-[#27734b]" : "h-5 w-5 rounded-full border border-[#c8c9c1]"} />
                    </div>
                    <p className="mt-4 text-base font-semibold text-[#1d3528]">M-Pesa</p>
                    <p className="mt-1 text-xs text-[#778078]">Pay securely using mobile money</p>
                    <div className="mt-4 flex items-center gap-1.5 text-[11px] font-semibold text-[#28734b]"><span className="rounded bg-[#e4f2e8] px-2 py-1">STK Push</span><span className="rounded bg-[#e4f2e8] px-2 py-1">Kenya</span></div>
                  </button>
                  <button type="button" aria-pressed={method === "card"} onClick={() => { setMethod("card"); setNotice(false); }} className={method === "card" ? "group rounded-2xl border-2 border-[#27734b] bg-[#f0f7f1] p-4 text-left shadow-[0_8px_24px_-18px_rgba(39,115,75,0.65)] transition" : "group rounded-2xl border border-[#e3e0d7] bg-white p-4 text-left transition hover:border-[#b8c9ba] hover:bg-[#fbfcfa]"}>
                    <div className="flex items-center justify-between">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#edf0f7] text-[#344c7a]"><CreditCard className="h-5 w-5" /></span>
                      <span className={method === "card" ? "flex h-5 w-5 items-center justify-center rounded-full border-[5px] border-[#27734b]" : "h-5 w-5 rounded-full border border-[#c8c9c1]"} />
                    </div>
                    <p className="mt-4 text-base font-semibold text-[#1d3528]">Debit or credit card</p>
                    <p className="mt-1 text-xs text-[#778078]">Pay using your bank card</p>
                    <div className="mt-4 flex items-center gap-1.5 text-[11px] font-bold text-[#53617d]"><span className="rounded bg-[#edf0f7] px-2 py-1">VISA</span><span className="rounded bg-[#edf0f7] px-2 py-1">Mastercard</span></div>
                  </button>
                </div>
              </div>

              <div className="mt-7 rounded-2xl border border-[#e7e3d9] bg-white p-5">
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#f0f2ec] text-[#42634b]">{method === "mpesa" ? <Smartphone className="h-4 w-4" /> : <CreditCard className="h-4 w-4" />}</span>
                  <div>
                    <p className="text-sm font-semibold text-[#243c2d]">{method === "mpesa" ? "M-Pesa payment" : "Card payment"}</p>
                    <p className="text-xs text-[#788078]">{method === "mpesa" ? "A payment request will be sent to your phone after activation." : "You will be redirected to a secure card processor after activation."}</p>
                  </div>
                </div>
                <button type="button" onClick={() => setNotice(true)} className="mt-5 flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#183f2d] px-5 text-sm font-semibold text-white shadow-lg shadow-[#183f2d]/15 transition hover:-translate-y-0.5 hover:bg-[#24553c]">
                  Continue securely <ArrowRight className="h-4 w-4" />
                </button>
                {notice && <p role="status" className="mt-3 rounded-xl border border-[#e8d9ad] bg-[#fff9e9] p-3 text-sm leading-5 text-[#6e5722]">Checkout preview: payment processing is not connected. No payment has been requested or processed.</p>}
                <p className="mt-3 text-center text-[11px] text-[#92988f]">Your payment details are not requested or stored on this page.</p>
              </div>
            </div>

            <aside className="relative overflow-hidden bg-[#17382a] p-6 text-[#f8f4e9] sm:p-9 lg:p-10">
              <div className="pointer-events-none absolute -right-24 -top-20 h-64 w-64 rounded-full border border-[#e8d59e]/15" />
              <div className="relative">
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#d8c58e]">Your order</p>
                <div className="mt-5 flex items-center gap-3">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/10 text-[#e8d59e]"><Crown className="h-6 w-6" /></span>
                  <div><h3 className="font-display text-xl font-semibold">Church Edition</h3><p className="text-sm text-[#d7e0d8]/70">Premium workspace</p></div>
                </div>
                <div className="my-7 border-t border-white/15" />
                <div className="space-y-4 text-sm">
                  <div className="flex justify-between gap-4"><span className="text-[#d7e0d8]/70">Plan</span><span className="font-medium">Church Premium</span></div>
                  <div className="flex justify-between gap-4"><span className="text-[#d7e0d8]/70">Billing</span><span className="font-medium">To be confirmed</span></div>
                  <div className="flex justify-between gap-4"><span className="text-[#d7e0d8]/70">Payment method</span><span className="font-medium">{method === "mpesa" ? "M-Pesa" : "Bank card"}</span></div>
                </div>
                <div className="my-7 border-t border-white/15" />
                <div className="flex items-end justify-between gap-4"><span className="text-sm text-[#d7e0d8]/70">Total</span><span className="font-display text-2xl font-semibold">Price TBC</span></div>
                <div className="mt-7 rounded-xl border border-[#e8d59e]/20 bg-white/[0.06] p-4">
                  <div className="flex items-start gap-2 text-[#e8d59e]"><ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" /><p className="text-xs font-semibold">Protected church access</p></div>
                  <p className="mt-2 text-xs leading-5 text-[#d7e0d8]/70">The public hymnal remains free. Any paid subscription will only be activated after the required church approval.</p>
                </div>
              </div>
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

};

export default ChurchPremium;
