import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft, ChevronDown, ChevronLeft, ChevronRight, ChevronUp,
  Plus, Play, Search, Trash2, X, ListMusic, CalendarDays, Maximize2, Minimize2, Minus,
} from "lucide-react";
import AppHeader from "@/components/AppHeader";
import CelestialBackground from "@/components/CelestialBackground";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useHymns } from "@/hooks/useHymns";
import { useWorshipService } from "@/hooks/useWorshipServices";
import { searchHymns } from "@/services/search/hymnSearch";
import { FONT_MAX, FONT_MIN, getFontSize, setFontSize } from "@/services/personalLibrary/store";
import { cn } from "@/lib/utils";

const WorshipService = () => {
  const { id } = useParams();
  const { hymns, loading } = useHymns();
  const { service, addHymn, removeHymn, move } = useWorshipService(id);
  const [query, setQuery] = useState("");
  const [presenting, setPresenting] = useState(false);
  const [index, setIndex] = useState(0);
  const [slideDirection, setSlideDirection] = useState<"next" | "previous">("next");
  const [presentationFontSize, setPresentationFontSize] = useState(getFontSize);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const presentationRef = useRef<HTMLDivElement>(null);

  const ordered = useMemo(
    () => (service?.hymns ?? []).map((n) => hymns.find((h) => h.number === n)).filter(Boolean) as typeof hymns,
    [service?.hymns, hymns],
  );
  const results = useMemo(
    () => (query ? searchHymns(hymns, query).slice(0, 8).map((r) => r.hymn) : []),
    [hymns, query],
  );

  const toggleFullscreen = useCallback(async () => {
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else {
        await presentationRef.current?.requestFullscreen();
      }
    } catch {
      // Fullscreen may be unavailable in some browsers or embedded contexts.
    }
  }, []);

  const navigateSlide = useCallback((direction: -1 | 1) => {
    setSlideDirection(direction === 1 ? "next" : "previous");
    setIndex((current) => Math.min(ordered.length - 1, Math.max(0, current + direction)));
  }, [ordered.length]);

  const adjustPresentationFontSize = useCallback((change: number) => {
    const next = Math.min(FONT_MAX, Math.max(FONT_MIN, presentationFontSize + change));
    setPresentationFontSize(next);
    setFontSize(next);
  }, [presentationFontSize]);

  useEffect(() => {
    if (!presenting) return;

    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target;
      if (target instanceof HTMLElement && target.closest("button, a, input, textarea, select")) return;

      if (event.key === "Escape") {
        setPresenting(false);
        return;
      }
      if (event.key === "ArrowRight" || event.key === "PageDown" || event.key === " ") {
        event.preventDefault();
        navigateSlide(1);
      } else if (event.key === "ArrowLeft" || event.key === "PageUp") {
        event.preventDefault();
        navigateSlide(-1);
      } else if (event.key.toLowerCase() === "f") {
        event.preventDefault();
        void toggleFullscreen();
      } else if (event.key === "+" || event.key === "=") {
        adjustPresentationFontSize(1);
      } else if (event.key === "-") {
        adjustPresentationFontSize(-1);
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [presenting, ordered.length, toggleFullscreen, adjustPresentationFontSize, navigateSlide]);

  useEffect(() => {
    const onFullscreenChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", onFullscreenChange);
    return () => document.removeEventListener("fullscreenchange", onFullscreenChange);
  }, []);

  const closePresentation = async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
    } catch {
      // Continue closing the presentation if fullscreen exit is unavailable.
    }
    setPresenting(false);
  };

  if (!service) {
    return (
      <>
        <CelestialBackground /><AppHeader />
        <main className="container py-20 text-center">
          <p className="text-muted-foreground">{loading ? "Loading…" : "Service not found."}</p>
          <Button asChild variant="link" className="mt-4"><Link to="/worship">Back to services</Link></Button>
        </main>
      </>
    );
  }

  if (presenting && ordered.length > 0) {
    const hymn = ordered[Math.min(index, ordered.length - 1)];
    return (
      <div ref={presentationRef} className="worship-presentation fixed inset-0 z-50 flex flex-col bg-[#183528] text-[#f8f3e6]">
        <div className="border-b border-[#c9b77e]/30">
          <div className="flex items-center justify-between gap-3 px-4 py-3">
            <div className="min-w-0">
              <p className="text-[10px] uppercase tracking-[0.25em] text-[#d8c58d]">AIC Digital Hymnal</p>
              <p className="truncate text-sm text-[#e7e8dc]/80">{service.title} · Hymn {index + 1} of {ordered.length}</p>
            </div>
            <div className="flex shrink-0 items-center gap-1">
              <Button variant="ghost" size="icon" className="h-10 w-10 rounded-full text-[#f8f3e6] hover:bg-white/10" onClick={() => adjustPresentationFontSize(-1)} aria-label="Decrease lyric text size" disabled={presentationFontSize <= FONT_MIN}><Minus className="h-4 w-4" /></Button>
              <span className="min-w-8 text-center text-xs tabular-nums text-[#e7e8dc]/80" aria-live="polite">{presentationFontSize}</span>
              <Button variant="ghost" size="icon" className="h-10 w-10 rounded-full text-[#f8f3e6] hover:bg-white/10" onClick={() => adjustPresentationFontSize(1)} aria-label="Increase lyric text size" disabled={presentationFontSize >= FONT_MAX}><Plus className="h-4 w-4" /></Button>
              <Button variant="ghost" size="icon" className="h-10 w-10 rounded-full text-[#f8f3e6] hover:bg-white/10" onClick={() => void toggleFullscreen()} aria-label={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}>{isFullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}</Button>
              <Button variant="ghost" size="icon" className="h-10 w-10 rounded-full text-[#f8f3e6] hover:bg-white/10" onClick={() => void closePresentation()} aria-label="Exit worship mode"><X className="h-5 w-5" /></Button>
            </div>
          </div>
          <div className="h-1 w-full bg-white/10" role="progressbar" aria-label="Worship presentation progress" aria-valuemin={0} aria-valuemax={ordered.length} aria-valuenow={index + 1}>
            <div className="h-full bg-[#d4bd78] transition-[width] duration-300 ease-out" style={{ width: `${((index + 1) / ordered.length) * 100}%` }} />
          </div>
        </div>
        <div className="flex-1 overflow-y-auto px-5 py-6 sm:py-10">
          <article key={hymn.number} className={`worship-slide worship-slide-${slideDirection} relative mx-auto max-w-4xl rounded-[2rem] border border-[#c9b77e] bg-[#f8f3e6] text-[#263b30] shadow-2xl`}>
            <div className="pointer-events-none absolute inset-3 rounded-[1.45rem] border border-[#c9b77e]/70" />
            <div className="relative px-6 py-10 sm:px-12 sm:py-14">
              <header className="text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-[#b69a55] bg-[#234536] font-display text-xl font-semibold text-[#f4e6b8]">{hymn.number}</div>
                <p className="mt-4 text-[10px] font-semibold uppercase tracking-[0.3em] text-[#8a7440]">African Inland Church · Dholuo Hymnal</p>
                <h1 className="mt-3 font-display text-3xl font-semibold leading-tight sm:text-4xl">{hymn.title}</h1>
                <div className="mx-auto mt-5 flex items-center justify-center gap-3"><span className="h-px w-12 bg-[#c4ad70]" /><span className="h-2 w-2 rotate-45 border border-[#a78c4c]" /><span className="h-px w-12 bg-[#c4ad70]" /></div>
              </header>
              <div className="mx-auto mt-8 max-w-2xl whitespace-pre-line text-center leading-[1.9]" style={{ fontSize: presentationFontSize + "px" }}>{hymn.lyrics}</div>
              <footer className="mt-12 text-center text-[9px] font-semibold uppercase tracking-[0.3em] text-[#8a7440]">Sing unto the Lord</footer>
            </div>
          </article>
        </div>
        <div className="border-t border-[#c9b77e]/30 p-4 pb-[calc(1rem+env(safe-area-inset-bottom))]">
          <div className="grid grid-cols-2 gap-3">
            <Button variant="outline" className="h-14 rounded-2xl border-[#c9b77e]/50 bg-white/5 text-[#f8f3e6] hover:bg-white/10" disabled={index === 0} onClick={() => navigateSlide(-1)}><ChevronLeft className="mr-1 h-5 w-5" /> Previous</Button>
            <Button className="h-14 rounded-2xl bg-[#d4bd78] text-[#20382b] hover:bg-[#e2ce91]" disabled={index >= ordered.length - 1} onClick={() => navigateSlide(1)}>Next <ChevronRight className="ml-1 h-5 w-5" /></Button>
          </div>
          <p className="mt-2 text-center text-[10px] text-[#d8c58d]/80">Keyboard: ← / → to change hymn · F for fullscreen · Esc to exit</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <CelestialBackground /><AppHeader />
      <main className="container animate-fade-in pb-28 pt-5 md:pt-9">
        <div className="mx-auto max-w-4xl">
          <Link to="/worship" className="inline-flex min-h-11 items-center gap-2 rounded-full pr-3 text-sm text-muted-foreground transition-colors hover:text-foreground"><ArrowLeft className="h-4 w-4" /> All services</Link>
          <header className="mt-3 overflow-hidden rounded-[1.75rem] border border-[#bda76c]/50 bg-[#234536] px-6 py-8 text-[#f8f3e6] shadow-soft sm:px-9">
            <div className="flex items-center gap-3 text-[#e3cf93]"><ListMusic className="h-5 w-5" /><span className="text-[10px] font-semibold uppercase tracking-[0.3em]">Order of worship</span></div>
            <h1 className="mt-3 font-display text-2xl font-semibold sm:text-4xl">{service.title}</h1>
            <p className="mt-2 flex items-center gap-2 text-sm text-[#e7e8dc]/80"><CalendarDays className="h-4 w-4" />{service.date} <span className="mx-1 text-[#c9b77e]">·</span>{ordered.length} hymn{ordered.length === 1 ? "" : "s"}</p>
            <Button className="mt-5 h-12 rounded-full bg-[#d4bd78] px-6 font-semibold text-[#20382b] hover:bg-[#e2ce91]" disabled={ordered.length === 0} onClick={() => { setIndex(0); setSlideDirection("next"); setPresenting(true); }}><Play className="mr-2 h-4 w-4" /> Start worship</Button>
          </header>

          <section aria-labelledby="hymn-order-heading" className="mt-8 rounded-[1.75rem] border border-[#c9b77e]/60 bg-[#f8f3e6] p-5 text-[#263b30] shadow-[0_18px_45px_-30px_rgba(35,69,54,0.55)] sm:p-7">
            <div className="flex items-center justify-between gap-3"><div><h2 id="hymn-order-heading" className="font-display text-xl font-semibold">Order of hymns</h2><p className="mt-1 text-xs text-[#737765]">Arrange the sequence for your gathering.</p></div><span className="rounded-full bg-[#eae2cc] px-3 py-1 text-xs font-semibold text-[#52634f]">{ordered.length} selected</span></div>
            {ordered.length === 0 ? (
              <p className="mt-5 rounded-2xl border border-dashed border-[#c9b77e] px-5 py-8 text-center text-sm text-[#737765]">No hymns added yet. Search the hymnal below to begin.</p>
            ) : (
              <ol className="mt-5 space-y-2">
                {ordered.map((h, i) => (
                  <li key={h.number} className="worship-list-item flex items-center gap-2 rounded-xl border border-[#dfd4b8] bg-white/55 p-2 sm:gap-3 sm:p-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#234536] font-display text-sm font-semibold text-[#f3e6bd]">{h.number}</span>
                    <Link to={`/hymn/${h.number}`} className="min-w-0 flex-1 truncate text-sm font-semibold text-[#2d4134] hover:text-[#8a7440]">{h.title}</Link>
                    <div className="flex shrink-0 items-center">
                      <button type="button" aria-label={`Move ${h.title} up`} disabled={i === 0} onClick={() => move(i, i - 1)} className="flex h-9 w-9 items-center justify-center rounded-full text-[#66705f] hover:bg-[#eae2cc] disabled:opacity-30"><ChevronUp className="h-4 w-4" /></button>
                      <button type="button" aria-label={`Move ${h.title} down`} disabled={i === ordered.length - 1} onClick={() => move(i, i + 1)} className="flex h-9 w-9 items-center justify-center rounded-full text-[#66705f] hover:bg-[#eae2cc] disabled:opacity-30"><ChevronDown className="h-4 w-4" /></button>
                      <button type="button" aria-label={`Remove ${h.title}`} onClick={() => removeHymn(h.number)} className="flex h-9 w-9 items-center justify-center rounded-full text-[#8a7770] hover:bg-[#f1dfd9] hover:text-[#9c3d3d]"><Trash2 className="h-4 w-4" /></button>
                    </div>
                  </li>
                ))}
              </ol>
            )}
          </section>

          <section aria-label="Search and add hymns" className="mt-9">
            <h2 className="font-display text-xl font-semibold text-foreground">Add hymns</h2>
            <p className="mt-1 text-sm text-muted-foreground">Search by hymn number, title or lyrics.</p>
            <div className="relative mt-3">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <label htmlFor="worship-search" className="sr-only">Search hymns to add</label>
              <Input id="worship-search" type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search the hymnal…" className="h-12 rounded-full border-border/70 bg-card/90 pl-11 pr-5 text-base shadow-soft" />
            </div>
            {results.length > 0 && (
              <ul className="mt-4 space-y-2">
                {results.map((h) => {
                  const added = service.hymns.includes(h.number);
                  return <li key={h.number} className="flex items-center gap-3 rounded-2xl border border-[#c9b77e]/40 bg-[#f8f3e6]/90 p-3 shadow-sm transition-colors hover:border-[#bda76c]"><span className="w-10 shrink-0 text-center font-display text-sm font-semibold text-brand">{h.number}</span><span className="min-w-0 flex-1 truncate text-sm text-foreground">{h.title}</span><Button size="sm" variant={added ? "secondary" : "default"} className={cn("h-10 shrink-0 rounded-full px-4")} disabled={added} onClick={() => addHymn(h.number)}><Plus className="mr-1 h-4 w-4" />{added ? "Added" : "Add"}</Button></li>;
                })}
              </ul>
            )}
          </section>
        </div>
      </main>
    </>
  );
};

export default WorshipService;
