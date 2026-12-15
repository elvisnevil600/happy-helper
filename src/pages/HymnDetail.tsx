import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, BookOpen, ChevronLeft, ChevronRight, Heart, Minus, Plus } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import AppHeader from "@/components/AppHeader";
import { InstrumentalPlayer } from "@/components/InstrumentalPlayer";
import CelestialBackground from "@/components/CelestialBackground";
import { Button } from "@/components/ui/button";
import { useHymns } from "@/hooks/useHymns";
import { useFavorites } from "@/hooks/useFavorites";
import { useRecentlyViewed } from "@/hooks/useRecentlyViewed";
import {
  FONT_MAX,
  FONT_MIN,
  getFontSize,
  setFontSize as persistFontSize,
} from "@/services/personalLibrary/store";
import { cn } from "@/lib/utils";

const HymnDetail = () => {
  const { number } = useParams();
  const navigate = useNavigate();
  const { hymns, loading } = useHymns();
  const { isFavorite, toggle } = useFavorites();
  const { record } = useRecentlyViewed();
  const [fontSize, setFontSize] = useState(getFontSize);

  useEffect(() => {
    persistFontSize(fontSize);
  }, [fontSize]);

  const num = Number(number);
  const hymn = hymns.find((h) => h.number === num);

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [num]);

  useEffect(() => {
    if (hymn) record(hymn.number);
  }, [hymn, record]);

  const stanzas = useMemo(() => {
    if (!hymn) return [];
    return hymn.lyrics
      .split(/\n\s*\n/)
      .map((s) => s.trim())
      .filter(Boolean);
  }, [hymn]);

  if (loading) {
    return (
      <>
        <CelestialBackground />
        <AppHeader />
        <main className="container py-24 text-center text-muted-foreground">
          <div className="mx-auto mb-4 h-9 w-9 animate-spin rounded-full border-2 border-brand/30 border-t-brand" />
          Preparing the hymnal…
        </main>
      </>
    );
  }

  if (!hymn) {
    return (
      <>
        <CelestialBackground />
        <AppHeader />
        <main className="container py-24 text-center">
          <div className="mx-auto max-w-md rounded-3xl border border-border/60 bg-card/90 p-10 shadow-elevated">
            <BookOpen className="mx-auto h-10 w-10 text-brand" />
            <h1 className="mt-4 font-display text-2xl font-semibold">Hymn not found</h1>
            <p className="mt-2 text-sm text-muted-foreground">
              This hymn may have moved or the number may be incorrect.
            </p>
            <Button asChild className="mt-6 rounded-full">
              <Link to="/">Return to the hymnal</Link>
            </Button>
          </div>
        </main>
      </>
    );
  }

  const fav = isFavorite(hymn.number);
  const prev = hymns.find((h) => h.number === num - 1);
  const next = hymns.find((h) => h.number === num + 1);
  const truncate = (t: string) => (t.length > 24 ? t.slice(0, 24) + "…" : t);

  return (
    <>
      <CelestialBackground />
      <AppHeader />
      <main className="container animate-fade-in pb-28 pt-5 md:pt-9">
        <div className="mx-auto max-w-4xl">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <button
              onClick={() => navigate(-1)}
              className="inline-flex min-h-11 items-center gap-2 rounded-full px-3 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden /> Back
            </button>
            <Button asChild variant="outline" className="h-10 rounded-full border-brand/30 bg-card/70 px-4">
              <Link to="/?openBook=1">
                <BookOpen className="mr-2 h-4 w-4" aria-hidden />
                Opening pages
              </Link>
            </Button>
          </div>

          <article className="relative overflow-hidden rounded-[2rem] border border-[#d8c99e] bg-[#f1e8d4] text-[#1b2a20] shadow-[0_28px_80px_-30px_rgba(0,0,0,0.65)]">
            <div className="pointer-events-none absolute inset-3 rounded-[1.45rem] border border-[#c9b77e]/70" aria-hidden />
            <div className="pointer-events-none absolute left-1/2 top-0 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#c9b77e]/30" aria-hidden />

            <div className="relative px-6 py-10 sm:px-12 sm:py-14 md:px-20">
              <header className="text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-[#b69a55] bg-[#234536] text-[#f4e6b8] shadow-lg">
                  <span className="font-display text-2xl font-semibold">{hymn.number}</span>
                </div>
                <p className="mt-5 text-[10px] font-semibold uppercase tracking-[0.34em] text-[#8a7440]">
                  African Inland Church · Dholuo Hymnal
                </p>
                <h1 className="mx-auto mt-4 max-w-2xl font-display text-3xl font-semibold leading-tight text-[#243b30] sm:text-4xl md:text-5xl">
                  {hymn.title}
                </h1>
                <div className="mx-auto mt-6 flex items-center justify-center gap-3" aria-hidden>
                  <span className="h-px w-12 bg-[#c4ad70]" />
                  <span className="h-2 w-2 rotate-45 border border-[#a78c4c]" />
                  <span className="h-px w-12 bg-[#c4ad70]" />
                </div>
              </header>

              <div className="my-8 flex flex-wrap items-center justify-center gap-3 border-y border-[#d8c99e] py-4">
                <Button
                  variant="outline"
                  onClick={() => toggle(hymn.number)}
                  aria-pressed={fav}
                  className={cn(
                    "h-10 rounded-full border-[#c8b77f] bg-transparent px-5 text-[#34513f] hover:bg-[#eae2cc]",
                    fav && "border-[#9c3d3d] bg-[#f1dfd9] text-[#8f3030] hover:bg-[#ead2cb]",
                  )}
                >
                  <Heart className={cn("mr-2 h-4 w-4", fav && "fill-current")} aria-hidden />
                  {fav ? "Saved to favourites" : "Save hymn"}
                </Button>
                <div className="flex items-center gap-1 rounded-full border border-[#c8b77f] bg-white/40 p-1">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 rounded-full text-[#34513f] hover:bg-[#eae2cc]"
                    onClick={() => setFontSize((s) => Math.max(FONT_MIN, s - 2))}
                    aria-label="Decrease text size"
                  >
                    <Minus className="h-4 w-4" />
                  </Button>
                  <span className="w-12 text-center text-xs font-medium tabular-nums text-[#6d684f]">
                    {fontSize}px
                  </span>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 rounded-full text-[#34513f] hover:bg-[#eae2cc]"
                    onClick={() => setFontSize((s) => Math.min(FONT_MAX, s + 2))}
                    aria-label="Increase text size"
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              <div className="mx-auto max-w-2xl">
                <InstrumentalPlayer hymnNumber={hymn.number} />
              </div>

              <div
                className="mx-auto mt-9 max-w-2xl space-y-8 text-[#17251c] sm:mt-12 sm:space-y-10"
                style={{ fontSize: fontSize + "px", lineHeight: 1.9 }}
              >
                {stanzas.map((stanza, i) => {
                  const lines = stanza.split("\n");
                  const firstLine = lines[0];
                  const numMatch = firstLine.match(/^(\d+)\.\s*(.*)/);
                  const stanzaNum = numMatch ? numMatch[1] : null;
                  const rest = numMatch ? [numMatch[2], ...lines.slice(1)] : lines;
                  const isChorus = /^(chorus|refrain|dwoko)/i.test(firstLine.trim());

                  return (
                    <section
                      key={i}
                      className={cn(
                        "relative rounded-xl px-5 py-1 sm:px-7",
                        isChorus && "border-l-[3px] border-[#a78c4c] bg-[#e8ddc4] py-4 shadow-sm",
                      )}
                    >
                      {stanzaNum && (
                        <span className="absolute -left-1 top-1 font-display text-sm font-semibold text-[#92783e] sm:left-0">
                          {stanzaNum}.
                        </span>
                      )}
                      <p className="whitespace-pre-line font-body font-medium tracking-[0.015em] text-[#17251c]">
                        {rest.join("\n")}
                      </p>
                    </section>
                  );
                })}
              </div>

              <footer className="mt-14 text-center">
                <div className="mx-auto flex items-center justify-center gap-3" aria-hidden>
                  <span className="h-px w-16 bg-[#c4ad70]" />
                  <span className="font-display text-lg text-[#8a7440]">✦</span>
                  <span className="h-px w-16 bg-[#c4ad70]" />
                </div>
                <p className="mt-3 text-[9px] font-semibold uppercase tracking-[0.3em] text-[#8a7440]">
                  Sing unto the Lord
                </p>
              </footer>
            </div>
          </article>

          <nav aria-label="Hymn navigation" className="mt-6 grid grid-cols-2 gap-3">
            {prev ? (
              <Button asChild variant="outline" className="h-auto min-h-14 justify-start rounded-2xl border-border/70 bg-card/80 px-3 py-3 sm:px-5">
                <Link to={"/hymn/" + prev.number}>
                  <ChevronLeft className="mr-1 h-4 w-4 shrink-0" aria-hidden />
                  <span className="min-w-0 text-left">
                    <span className="block text-[10px] uppercase tracking-wider text-muted-foreground">Previous hymn</span>
                    <span className="block truncate text-sm">{prev.number}. {truncate(prev.title)}</span>
                  </span>
                </Link>
              </Button>
            ) : <span />}
            {next ? (
              <Button asChild variant="outline" className="h-auto min-h-14 justify-end rounded-2xl border-border/70 bg-card/80 px-3 py-3 sm:px-5">
                <Link to={"/hymn/" + next.number}>
                  <span className="min-w-0 text-right">
                    <span className="block text-[10px] uppercase tracking-wider text-muted-foreground">Next hymn</span>
                    <span className="block truncate text-sm">{next.number}. {truncate(next.title)}</span>
                  </span>
                  <ChevronRight className="ml-1 h-4 w-4 shrink-0" aria-hidden />
                </Link>
              </Button>
            ) : <span />}
          </nav>
        </div>
      </main>
    </>
  );
};

export default HymnDetail;
