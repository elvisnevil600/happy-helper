import { useMemo, useState } from "react";
import { ArrowRight, BookOpen, Search, X } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import AppHeader from "@/components/AppHeader";
import CelestialBackground from "@/components/CelestialBackground";
import HymnCard from "@/components/HymnCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useHymns } from "@/hooks/useHymns";
import { searchHymns } from "@/services/search/hymnSearch";

const ENTRY_SESSION_KEY = "luo-hymnal-entry-seen";

const hymnSections = [
  { title: "Pak gi Dend", start: 1, end: 37 },
  { title: "Wuodh Ja-Kristo", start: 38, end: 80 },
  { title: "Jip gi Geno", start: 81, end: 109 },
  { title: "Lamo", start: 110, end: 137 },
  { title: "Nyual Yesu (Kristmas)", start: 138, end: 148 },
  { title: "Wende Sawo", start: 149, end: 164 },
  { title: "Chier", start: 165, end: 166 },
  { title: "Polo", start: 167, end: 186 },
  { title: "Warrnok", start: 187, end: 213 },
  { title: "Luong", start: 214, end: 227 },
  { title: "Lando Wach", start: 228, end: 236 },
  { title: "Wiro mar Ruodhwa", start: 237, end: 245 },
  { title: "Wende Nyithindo", start: 246, end: 263 },
  { title: "Kend Maier", start: 264, end: 266 },
  { title: "Wimbo wa Taifa", start: 267, end: 267 },
];

const hasEnteredThisSession = () => {
  try {
    return window.sessionStorage.getItem(ENTRY_SESSION_KEY) === "true";
  } catch {
    return false;
  }
};

const Index = () => {
  const { hymns, loading, error } = useHymns();
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [openingPage, setOpeningPage] = useState<number | null>(() => new URLSearchParams(window.location.search).get("openBook") === "1" || !hasEnteredThisSession() ? 0 : null);

  const filtered = useMemo(
    () => searchHymns(hymns, query).map((r) => r.hymn),
    [hymns, query],
  );

  const finishOpeningPages = () => {
    try {
      window.sessionStorage.setItem(ENTRY_SESSION_KEY, "true");
    } catch {
      // Keep the current visit usable even if browser storage is unavailable.
    }
    setOpeningPage(null);
    // Remove the one-time deep-link flag so browser Back never reopens the book unexpectedly.
    navigate("/", { replace: true });
  };

  const paper = "relative mx-auto flex min-h-[min(78svh,48rem)] w-full max-w-[34rem] flex-col overflow-hidden border border-stone-300 bg-[#fffdf7] px-7 py-9 text-stone-900 shadow-[0_18px_50px_rgba(45,35,20,0.22)] sm:px-12 sm:py-12";
  const pageNav = "flex h-11 items-center justify-center rounded-full border border-stone-400 bg-[#fffdf7] px-5 text-sm font-medium text-stone-800 transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-40";

  if (openingPage !== null) {
    return (
      <main className="relative min-h-[100svh] overflow-hidden bg-[#101b19] px-4 py-6 sm:px-6 sm:py-9">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-40" style={{ backgroundImage: "radial-gradient(circle at 15% 15%, rgba(196,155,92,.18), transparent 30%), radial-gradient(circle at 85% 80%, rgba(35,115,85,.22), transparent 35%)" }} />
        <div className="relative mx-auto flex max-w-[48rem] flex-col items-center">
          <div className="mb-5 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.28em] text-[#d8c49d]">
            <span className="h-px w-8 bg-[#a98b5b]" /> African Inland Church <span className="h-px w-8 bg-[#a98b5b]" />
          </div>

          {openingPage === 0 && (
            <section className="opening-page-enter w-full max-w-[27rem]">
              <div role="img" aria-label="Dholuo Hymns — Kitap Wend Nyasaye, Molos Manyien" className="relative flex aspect-[2/3] w-full flex-col overflow-hidden border border-[#c6a66d]/70 bg-[linear-gradient(145deg,#173c32_0%,#0c2925_58%,#10201e_100%)] px-7 py-8 text-[#ead9b5] shadow-[0_28px_80px_rgba(0,0,0,.5)] sm:px-10 sm:py-10">
                <div aria-hidden="true" className="absolute inset-3 border border-[#c6a66d]/35" />
                <div aria-hidden="true" className="absolute -right-20 top-20 h-64 w-64 rounded-full border border-[#d6bd8d]/15" />
                <div aria-hidden="true" className="absolute -right-12 top-28 h-48 w-48 rounded-full border border-[#d6bd8d]/15" />
                <div className="relative flex items-center justify-between border-b border-[#d6bd8d]/30 pb-4">
                  <span className="text-[9px] font-semibold uppercase tracking-[0.25em]">African Inland Church</span>
                  <span className="text-[9px] uppercase tracking-[0.2em] text-[#d6bd8d]/75">Hymnal</span>
                </div>
                <div className="relative flex flex-1 flex-col items-center justify-center text-center">
                  <div className="book-cover-emblem mb-8 flex h-24 w-24 items-center justify-center rounded-full border border-[#d6bd8d]/50 bg-[#d6bd8d]/5">
                    <svg viewBox="0 0 100 100" className="h-14 w-14" fill="none" aria-hidden="true">
                      <path d="M50 13v74M27 37h46" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
                      <path d="M18 87h64" stroke="currentColor" strokeWidth="1.5" opacity=".6" />
                    </svg>
                  </div>
                  <p className="font-serif text-[clamp(2.1rem,8vw,3.5rem)] font-bold leading-[1.1] tracking-[0.08em]">KITAP</p>
                  <p className="mt-2 font-serif text-[clamp(2.1rem,8vw,3.5rem)] font-bold leading-[1.1] tracking-[0.08em]">WEND</p>
                  <p className="mt-2 font-serif text-[clamp(1.8rem,7vw,3rem)] font-bold leading-[1.1] tracking-[0.08em]">NYASAYE</p>
                  <span className="mt-7 h-px w-20 bg-[#c6a66d]" />
                  <p className="mt-5 font-serif text-[clamp(1rem,4vw,1.45rem)] tracking-[0.2em]">MOLOS MANYIEN</p>
                </div>
                <div className="relative flex items-center justify-between border-t border-[#d6bd8d]/30 pt-4 text-[9px] uppercase tracking-[0.2em] text-[#d6bd8d]/75">
                  <span>Worship in song</span><span>Est. · AIC</span>
                </div>
              </div>
            </section>
          )}

          {openingPage === 1 && (
            <section className={paper + " opening-page-enter items-center justify-between text-center border-[#c6b58f] bg-[#fbf8ef] shadow-[0_24px_70px_rgba(0,0,0,.35)]"}>
              <div aria-hidden="true" className="pointer-events-none absolute inset-3 border border-[#c6b58f]/60" />
              <div className="relative mt-8 flex flex-1 flex-col items-center justify-center">
                <p className="text-[9px] font-semibold uppercase tracking-[0.28em] text-[#8a7550]">A collection of sacred songs</p>
                <div className="my-9 flex h-20 w-20 items-center justify-center rounded-full border border-[#b49a68] text-[#345b4b]">
                  <BookOpen className="h-10 w-10 stroke-[1.2]" aria-hidden />
                </div>
                <h1 className="font-serif text-3xl font-bold leading-tight tracking-[0.12em] text-[#203d32] sm:text-4xl">DHOLUO HYMNS</h1>
                <span className="my-6 h-px w-16 bg-[#b49a68]" />
                <p className="font-serif text-xl tracking-[0.16em] text-[#4d5c4d]">KITAP WEND NYASAYE</p>
                <p className="mt-3 font-serif text-xs tracking-[0.28em] text-[#8a7550]">MOLOS MANYIEN</p>
              </div>
              <div className="relative mb-5">
                <p className="font-serif text-xs font-semibold tracking-[0.2em] text-[#4d5c4d]">AFRICAN INLAND CHURCH</p>
                <p className="mt-2 text-[9px] uppercase tracking-[0.22em] text-[#9b8968]">Faith · Fellowship · Worship</p>
              </div>
            </section>
          )}

          {openingPage === 2 && (
            <section className={paper + " opening-page-enter border-[#c6b58f] bg-[#fbf8ef] shadow-[0_24px_70px_rgba(0,0,0,.35)]"}>
              <header className="relative mb-5 border-b border-[#d8cdb5] pb-5 text-center">
                <p className="font-sans text-[9px] font-semibold uppercase tracking-[0.24em] text-[#8a7550]">Kitap Wend Nyasaye · Molos Manyien</p>
                <h1 className="mt-3 font-serif text-2xl font-bold text-[#203d32]">Weche Mantie e Buk</h1>
                <p className="mt-1 font-serif text-xs italic text-[#8a7550]">Contents</p>
              </header>
              <div className="relative flex-1 columns-1 gap-x-8 sm:columns-2">
                {hymnSections.map((section, index) => {
                  const firstHymn = hymns.find((h) => h.number === section.start);
                  return (
                    <Link key={section.title} to={"/hymn/" + section.start} onClick={() => { try { window.sessionStorage.setItem(ENTRY_SESSION_KEY, "true"); } catch { /* storage unavailable */ } }} className="mb-1 flex min-h-9 break-inside-avoid items-center justify-between gap-3 border-b border-[#e5ddcd] py-2 font-serif text-[12px] text-[#293b31] transition-colors hover:bg-[#f1eadb] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-800">
                      <span className="flex min-w-0 items-center gap-2">
                        <span className="w-5 shrink-0 text-[9px] tabular-nums text-[#a18a61]">{String(index + 1).padStart(2, "0")}</span>
                        <span className="min-w-0"><span className="block font-semibold">{section.title}</span><span className="block truncate text-[9px] text-[#8a806d]">{firstHymn ? firstHymn.title : "Wende " + section.start}</span></span>
                      </span>
                      <span className="shrink-0 text-[10px] tabular-nums text-[#8a7550]">{section.start === section.end ? section.start : section.start + "–" + section.end}</span>
                    </Link>
                  );
                })}
              </div>
              <p className="relative mt-5 border-t border-[#d8cdb5] pt-4 text-center font-serif text-[10px] tracking-[0.16em] text-[#8a7550]">267 WENDE · DHOLUO HYMNS</p>
            </section>
          )}

          {openingPage === 3 && (
            <section className={paper + " opening-page-enter gap-5 border-[#c6b58f] bg-[#fbf8ef] shadow-[0_24px_70px_rgba(0,0,0,.35)]"}>
              <header className="relative border-b border-[#d8cdb5] pb-4 text-center">
                <p className="text-[9px] font-semibold uppercase tracking-[0.24em] text-[#8a7550]">AIC · Devotional readings</p>
                <h1 className="mt-3 font-serif text-2xl font-bold text-[#203d32]">Ayie mar Joote</h1>
                <p className="mt-1 font-serif text-xs italic text-[#8a7550]">Apostles’ Creed</p>
              </header>
              <p className="relative font-serif text-[12px] leading-[1.85] text-[#3d4037] sm:text-[13px]">Ayie kuom Nyasaye Wuonwa, manyalo gik moko duto. Jacheuech polo gi piny, kendo kuom Yesu Kristo Wuode ma Miderma, Ruodhwa, ka min nomako ich gi teko mar Roho Maler, nyako Mariam ema nonyuole, ne oneno masira kuom Pontio Pilato, nogure, notho, noike, nolor kuom joma otho, chieng’ mar adek, nochier, noa kuom joma otho, noidho epolo, mober ebar korachwieh mar Nyasaye Wuonwa manyalo gik moko duto, chieng’ noa kuno nobi mondo ong’ad bura kuom joma ngima gi joma otho, Ayie kuom Roho Maler, kanisa maler mar piny ngima, lalruok mar jomaler, werruok mar rieho, chier mar ringruok, kendo ngima mar higni gi higni. Amen.</p>
              <div className="relative border-y border-[#d8cdb5] py-3 text-center">
                <h2 className="font-serif text-lg font-bold text-[#203d32]">Lamo mar Ruoth</h2>
                <p className="mt-1 font-serif text-xs italic text-[#8a7550]">Lord’s Prayer</p>
              </div>
              <p className="relative font-serif text-[12px] leading-[1.85] text-[#3d4037] sm:text-[13px]">Wuonwa manie polo, Nyingi mondo obed maler. Piny Ruoth mari obi, Gima idwaro mondo otimre epiny, kaka timore epolo. Imiwa tinende chiembwa mar tinende, iwenwa eriehowa, kaka wawe yo ni joma timonwa marach, kik iterwa kar tem to konywa erieho, nikech piny Ruoth, gi teko, gi duong’, ni kuomi higni gi higni. Amen.</p>
              <div className="relative border-y border-[#d8cdb5] py-3 text-center">
                <h2 className="font-serif text-lg font-bold text-[#203d32]">Ng’wono</h2>
                <p className="mt-1 font-serif text-xs italic text-[#8a7550]">The Grace</p>
              </div>
              <p className="relative font-serif text-[12px] leading-[1.85] text-[#3d4037] sm:text-[13px]">Ng’wono mar Ruodhwa Yesu Kristo, gi hera mar Nyasaye Wuoro, gi lalruok mar Roho Maler, obed kodwa duto nyaka chieng’. Amen.</p>
            </section>
          )}

          <div className="mt-6 flex w-full max-w-[34rem] items-center justify-between gap-3">

            <button type="button" className={pageNav} disabled={openingPage === 0} onClick={() => setOpeningPage((p) => p === null ? 0 : Math.max(0, p - 1))}>Previous</button>
            <span className="text-xs font-medium tabular-nums tracking-[0.18em] text-[#d8c49d]">{String(openingPage + 1).padStart(2, "0")} / 04</span>
            {openingPage < 3 ? (
              <button type="button" className={pageNav} onClick={() => setOpeningPage((p) => p === null ? 0 : Math.min(3, p + 1))}>Next</button>
            ) : (
              <button type="button" className={pageNav + " border-[#b89b68] bg-[#b89b68] text-[#172b24] hover:bg-[#d0b783]"} onClick={finishOpeningPages}>Begin hymns</button>
            )}
          </div>
          <p className="mt-4 text-center text-[10px] tracking-wide text-[#c2b393]">Tap a section in the contents page to open its hymns directly.</p>
        </div>
      </main>
    );
  }


  return (
    <>
      <CelestialBackground />
      <AppHeader />
      <main className="container pb-28 pt-6 md:pt-10">
        <section className="home-hero relative isolate mx-auto max-w-6xl overflow-hidden rounded-[2rem] border border-border/70 bg-[linear-gradient(120deg,#173c32_0%,#234536_58%,#496344_100%)] px-6 py-10 shadow-elevated sm:px-10 sm:py-14 lg:px-14 lg:py-16">
          <div aria-hidden="true" className="hero-orbit pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full border border-white/10" />
          <div aria-hidden="true" className="pointer-events-none absolute -right-8 -top-12 h-52 w-52 rounded-full border border-white/10" />
          <div className="hero-copy-enter relative max-w-3xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-white/75">
              <span className="h-1.5 w-1.5 rounded-full bg-red-400" />
              African Inland Church · Digital Hymnal
            </p>
            <h1 className="mt-6 max-w-2xl font-display text-4xl font-semibold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-6xl">
              Let every song bring us closer to God.
            </h1>
            <p className="mt-5 max-w-xl text-sm leading-7 text-white/75 sm:text-base">
              Explore the Dholuo hymnal in one simple place. Find a hymn, keep your favourites, and prepare songs for worship.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link to="/hymn/1" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground shadow-glow transition hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900">
                Explore hymns <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
              <Link to="/worship" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/25 bg-white/5 px-6 text-sm font-semibold text-white transition hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">
                <BookOpen className="h-4 w-4" aria-hidden /> Prepare worship
              </Link>
              <button type="button" onClick={() => setOpeningPage(0)} className="inline-flex min-h-12 items-center justify-center rounded-full px-4 text-sm font-medium text-white/70 transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">
                Reopen book introduction
              </button>
            </div>
          </div>
          <div className="relative mt-10 grid max-w-2xl grid-cols-3 gap-3 border-t border-white/15 pt-6 sm:mt-12 sm:gap-8">
            <div className="hero-stat"><p className="font-display text-2xl font-semibold text-white sm:text-3xl">{hymns.length || 267}</p><p className="mt-1 text-[10px] uppercase tracking-[0.16em] text-white/55 sm:text-xs">Hymns</p></div>
            <div className="hero-stat"><p className="font-display text-2xl font-semibold text-white sm:text-3xl">15</p><p className="mt-1 text-[10px] uppercase tracking-[0.16em] text-white/55 sm:text-xs">Sections</p></div>
            <div className="hero-stat"><p className="font-display text-2xl font-semibold text-white sm:text-3xl">Dholuo</p><p className="mt-1 text-[10px] uppercase tracking-[0.16em] text-white/55 sm:text-xs">Language</p></div>
          </div>
        </section>

        <section aria-labelledby="hymn-search-title" className="mx-auto mt-10 max-w-4xl">
          <div className="mb-4 text-center">
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-brand">Find a song</p>
            <h2 id="hymn-search-title" className="mt-2 font-display text-2xl font-semibold text-foreground sm:text-3xl">What would you like to sing?</h2>
            <p className="mt-2 text-sm text-muted-foreground">Search by hymn number, title, or a line from the lyrics.</p>
          </div>
          <div className="sticky top-16 z-30 -mx-6 bg-background/90 px-6 py-3 backdrop-blur-md md:static md:mx-0 md:bg-transparent md:px-0 md:py-0 md:backdrop-blur-none">
            <div className="relative mx-auto max-w-2xl">
              <Search aria-hidden className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <label htmlFor="hymn-search" className="sr-only">Search hymns</label>
              <Input id="hymn-search" type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Try a hymn number, title, or lyric…" className="h-14 rounded-2xl border-border/70 bg-card/95 pl-11 pr-12 text-base shadow-soft focus-visible:ring-primary/40" />
              {query && <button type="button" onClick={() => setQuery("")} aria-label="Clear search" className="absolute right-1 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full text-muted-foreground transition-colors hover:text-foreground"><X className="h-4 w-4" /></button>}
            </div>
          </div>
        </section>

        <section aria-labelledby="collection-title" className="mt-9 md:mt-12">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <div><p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-brand">The collection</p><h2 id="collection-title" className="mt-1 font-display text-2xl font-semibold text-foreground sm:text-3xl">Browse the hymns</h2></div>
            <p aria-live="polite" className="text-sm text-muted-foreground">{filtered.length} hymn{filtered.length === 1 ? "" : "s"}{query && ` for “${query}”`}</p>
          </div>
          {loading && <div aria-live="polite" className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3 xl:grid-cols-4"><span className="sr-only">Loading hymns…</span>{Array.from({ length: 8 }).map((_, i) => <div key={i} className="h-[104px] animate-pulse rounded-2xl border border-border/50 bg-card/60" />)}</div>}
          {error && <p className="rounded-2xl border border-destructive/30 bg-destructive/5 p-6 text-center text-destructive">{error}</p>}
          {!loading && !error && <>
            <div className="hymn-grid grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3 xl:grid-cols-4">{filtered.map((h) => <HymnCard key={h.number} hymn={h} />)}</div>
            {filtered.length === 0 && <div className="mx-auto max-w-md rounded-3xl border border-dashed border-border bg-card/60 px-6 py-14 text-center"><Search className="mx-auto h-8 w-8 text-muted-foreground" aria-hidden /><h2 className="mt-4 font-display text-lg text-foreground">No hymns found</h2><p className="mt-2 text-sm leading-relaxed text-muted-foreground">Try a different word, or search by hymn number.</p><button type="button" onClick={() => setQuery("")} className="mt-5 text-sm font-semibold text-brand hover:underline">Clear search</button></div>}
          </>}
        </section>

        <footer className="mt-16 border-t border-border/70 py-7 text-center">
          <p className="font-display text-base font-semibold text-foreground">Luo Hymnal</p>
          <p className="mt-1 text-xs text-muted-foreground">A digital resource for worship within the African Inland Church.</p>
          <p className="mt-3 text-[10px] uppercase tracking-[0.18em] text-muted-foreground/70">Sing · Worship · Grow</p>
          <nav aria-label="Legal" className="mt-4 flex justify-center gap-5 text-xs text-muted-foreground">
            <Link to="/privacy" className="underline underline-offset-4 transition hover:text-foreground">Privacy Policy</Link>
            <Link to="/support" className="underline underline-offset-4 transition hover:text-foreground">Support</Link>
          </nav>
        </footer>
      </main>
    </>
  );
};

export default Index;
