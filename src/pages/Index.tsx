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
      <main className="min-h-[100svh] bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-stone-100 via-stone-200 to-stone-300 px-4 py-5 sm:px-6 sm:py-8">
        <div className="mx-auto flex max-w-[42rem] flex-col items-center">
          <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.25em] text-stone-600">AIC Digital Hymnal</p>

          {openingPage === 0 && (
            <section className="flex w-full max-w-[26rem] items-center justify-center">
              <div
                role="img"
                aria-label="Dholuo Hymns — Kitap Wend Nyasaye, Molos Manyien"
                className="relative flex aspect-[2/3] w-full max-w-[26rem] flex-col overflow-hidden bg-[#4bb77d] px-7 py-8 text-[#00532f] shadow-[0_18px_50px_rgba(20,55,35,0.28)] sm:px-10 sm:py-10"
              >
                <p className="text-right font-sans text-[clamp(0.65rem,2vw,0.9rem)] font-bold leading-tight tracking-wide">DHOLUO<br />HYMNS</p>
                <div className="mt-8 flex flex-1 items-center">
                  <svg viewBox="0 0 150 300" className="h-[48%] w-[35%] shrink-0" fill="none" aria-hidden="true">
                    <path d="M12 292V110C12 47 38 10 75 10s63 37 63 100v182" stroke="currentColor" strokeWidth="15" />
                    <path d="M34 292V115C34 61 49 28 75 10" stroke="currentColor" strokeWidth="10" />
                    <path d="M56 292V120C56 70 64 35 82 15" stroke="currentColor" strokeWidth="8" />
                  </svg>
                  <div className="min-w-0 flex-1 text-right font-serif font-bold leading-[1.08] tracking-wide">
                    <p className="text-[clamp(2rem,7vw,3.3rem)]">KITAP</p>
                    <p className="mt-2 text-[clamp(2rem,7vw,3.3rem)]">WEND</p>
                    <p className="mt-2 text-[clamp(1.7rem,6vw,2.9rem)]">NYASAYE</p>
                  </div>
                </div>
                <p className="mt-5 text-center font-serif text-[clamp(1.25rem,4.5vw,2.1rem)] font-bold tracking-wide">MOLOS MANYIEN</p>
              </div>
            </section>
          )}

          {openingPage === 1 && (
            <section className={paper + " items-center justify-between text-center"}>
              <div className="mt-8 flex flex-1 flex-col items-center justify-center">
                <BookOpen className="mb-10 h-16 w-16 stroke-[1.1] text-stone-800" aria-hidden />
                <h1 className="font-serif text-3xl font-bold leading-tight tracking-wide sm:text-4xl">DHOLUO HYMNS</h1>
                <p className="mt-6 font-serif text-xl tracking-wide">KITAP WEND NYASAYE</p>
                <p className="mt-2 font-serif text-sm tracking-[0.22em]">MOLOS MANYIEN</p>
              </div>
              <p className="mb-4 font-serif text-xs tracking-[0.18em] text-stone-500">AFRICAN INLAND CHURCH</p>
            </section>
          )}

          {openingPage === 2 && (
            <section className={paper}>
              <header className="mb-6 text-center">
                <p className="font-serif text-[10px] uppercase tracking-[0.2em] text-stone-500">Kitap Wend Nyasaye · Molos Manyien</p>
                <h1 className="mt-3 font-serif text-2xl font-bold">Weche Mantie e Buk</h1>
              </header>
              <div className="flex-1">
                {hymnSections.map((section) => {
                  const firstHymn = hymns.find((h) => h.number === section.start);
                  return (
                    <Link key={section.title} to={"/hymn/" + section.start} onClick={() => { try { window.sessionStorage.setItem(ENTRY_SESSION_KEY, "true"); } catch { /* storage unavailable */ } }} className="flex min-h-9 items-center justify-between gap-3 border-b border-stone-200 py-2 font-serif text-[13px] transition-colors hover:bg-amber-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-800">
                      <span className="min-w-0">
                        <span className="block font-semibold">{section.title}</span>
                        <span className="block truncate text-[10px] text-stone-500">{firstHymn ? firstHymn.title : "Wende " + section.start}</span>
                      </span>
                      <span className="shrink-0 tabular-nums text-stone-600">{section.start === section.end ? section.start : section.start + "–" + section.end}</span>
                    </Link>
                  );
                })}
              </div>
              <p className="mt-5 text-center font-serif text-[10px] text-stone-500">267 Wende</p>
            </section>
          )}

          {openingPage === 3 && (
            <section className={paper + " gap-5"}>
              <header className="text-center">
                <h1 className="font-serif text-xl font-bold">Ayie mar Joote</h1>
                <p className="mt-1 font-serif text-xs italic text-stone-500">Apostles’ Creed</p>
              </header>
              <p className="font-serif text-[13px] leading-[1.8]">Ayie kuom Nyasaye Wuonwa, manyalo gik moko duto. Jacheuech polo gi piny, kendo kuom Yesu Kristo Wuode ma Miderma, Ruodhwa, ka min nomako ich gi teko mar Roho Maler, nyako Mariam ema nonyuole, ne oneno masira kuom Pontio Pilato, nogure, notho, noike, nolor kuom joma otho, chieng’ mar adek, nochier, noa kuom joma otho, noidho epolo, mober ebar korachwieh mar Nyasaye Wuonwa manyalo gik moko duto, chieng’ noa kuno nobi mondo ong’ad bura kuom joma ngima gi joma otho, Ayie kuom Roho Maler, kanisa maler mar piny ngima, lalruok mar jomaler, werruok mar rieho, chier mar ringruok, kendo ngima mar higni gi higni. Amen.</p>
              <div className="border-t border-stone-200 pt-4 text-center">
                <h2 className="font-serif text-lg font-bold">Lamo mar Ruoth</h2>
                <p className="mt-1 font-serif text-xs italic text-stone-500">Lord’s Prayer</p>
              </div>
              <p className="font-serif text-[13px] leading-[1.8]">Wuonwa manie polo, Nyingi mondo obed maler. Piny Ruoth mari obi, Gima idwaro mondo otimre epiny, kaka timore epolo. Imiwa tinende chiembwa mar tinende, iwenwa eriehowa, kaka wawe yo ni joma timonwa marach, kik iterwa kar tem to konywa erieho, nikech piny Ruoth, gi teko, gi duong’, ni kuomi higni gi higni. Amen.</p>
              <div className="border-t border-stone-200 pt-4 text-center">
                <h2 className="font-serif text-lg font-bold">Ng’wono</h2>
                <p className="mt-1 font-serif text-xs italic text-stone-500">The Grace</p>
              </div>
              <p className="font-serif text-[13px] leading-[1.8]">Ng’wono mar Ruodhwa Yesu Kristo, gi hera mar Nyasaye Wuoro, gi lalruok mar Roho Maler, obed kodwa duto nyaka chieng’. Amen.</p>
            </section>
          )}

          <div className="mt-5 flex w-full max-w-[34rem] items-center justify-between gap-3">
            <button type="button" className={pageNav} disabled={openingPage === 0} onClick={() => setOpeningPage((p) => p === null ? 0 : Math.max(0, p - 1))}>Previous</button>
            <span className="text-xs tabular-nums text-stone-600">{openingPage + 1} / 4</span>
            {openingPage < 3 ? (
              <button type="button" className={pageNav} onClick={() => setOpeningPage((p) => p === null ? 0 : Math.min(3, p + 1))}>Next</button>
            ) : (
              <button type="button" className={pageNav + " border-emerald-800 bg-emerald-800 text-white hover:bg-emerald-900"} onClick={finishOpeningPages}>Begin hymns</button>
            )}
          </div>
          <p className="mt-4 text-center text-[10px] text-stone-500">Tap a section in the contents page to open its hymns directly.</p>
        </div>
      </main>
    );
  }


  return (
    <>
      <CelestialBackground />
      <AppHeader />
      <main className="container pb-28 pt-6 md:pt-10">
        <section className="relative isolate mx-auto max-w-6xl overflow-hidden rounded-[2rem] border border-border/70 bg-[linear-gradient(120deg,hsl(222_47%_13%)_0%,hsl(222_47%_18%)_58%,hsl(350_55%_23%)_100%)] px-6 py-10 shadow-elevated sm:px-10 sm:py-14 lg:px-14 lg:py-16">
          <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full border border-white/10" />
          <div aria-hidden="true" className="pointer-events-none absolute -right-8 -top-12 h-52 w-52 rounded-full border border-white/10" />
          <div className="relative max-w-3xl">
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
            <div><p className="font-display text-2xl font-semibold text-white sm:text-3xl">{hymns.length || 267}</p><p className="mt-1 text-[10px] uppercase tracking-[0.16em] text-white/55 sm:text-xs">Hymns</p></div>
            <div><p className="font-display text-2xl font-semibold text-white sm:text-3xl">15</p><p className="mt-1 text-[10px] uppercase tracking-[0.16em] text-white/55 sm:text-xs">Sections</p></div>
            <div><p className="font-display text-2xl font-semibold text-white sm:text-3xl">Dholuo</p><p className="mt-1 text-[10px] uppercase tracking-[0.16em] text-white/55 sm:text-xs">Language</p></div>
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
            <div className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3 xl:grid-cols-4">{filtered.map((h) => <HymnCard key={h.number} hymn={h} />)}</div>
            {filtered.length === 0 && <div className="mx-auto max-w-md rounded-3xl border border-dashed border-border bg-card/60 px-6 py-14 text-center"><Search className="mx-auto h-8 w-8 text-muted-foreground" aria-hidden /><h2 className="mt-4 font-display text-lg text-foreground">No hymns found</h2><p className="mt-2 text-sm leading-relaxed text-muted-foreground">Try a different word, or search by hymn number.</p><button type="button" onClick={() => setQuery("")} className="mt-5 text-sm font-semibold text-brand hover:underline">Clear search</button></div>}
          </>}
        </section>

        <footer className="mt-16 border-t border-border/70 py-7 text-center">
          <p className="font-display text-base font-semibold text-foreground">Luo Hymnal</p>
          <p className="mt-1 text-xs text-muted-foreground">A digital resource for worship within the African Inland Church.</p>
          <p className="mt-3 text-[10px] uppercase tracking-[0.18em] text-muted-foreground/70">Sing · Worship · Grow</p>
        </footer>
      </main>
    </>
  );
};

export default Index;
