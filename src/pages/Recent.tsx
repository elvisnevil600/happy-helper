import { Link } from "react-router-dom";
import { History, BookOpen, Trash2 } from "lucide-react";
import AppHeader from "@/components/AppHeader";
import CelestialBackground from "@/components/CelestialBackground";
import HymnCard from "@/components/HymnCard";
import { Button } from "@/components/ui/button";
import { useHymns } from "@/hooks/useHymns";
import { useRecentlyViewed } from "@/hooks/useRecentlyViewed";

const Recent = () => {
  const { hymns, loading } = useHymns();
  const { recent, clear } = useRecentlyViewed();
  const list = recent.map((n) => hymns.find((h) => h.number === n)).filter((h): h is NonNullable<typeof h> => Boolean(h));

  return (
    <>
      <CelestialBackground />
      <AppHeader />
      <main className="container animate-fade-in pb-28 pt-7 md:pt-11">
        <header className="mx-auto max-w-3xl rounded-[2rem] border border-[#bda76c]/50 bg-[#234536] px-6 py-10 text-center text-[#f8f3e6] shadow-[0_24px_65px_-28px_rgba(0,0,0,0.65)] sm:px-12">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-[#c9b77e]/70 bg-[#f8f3e6]/10 text-[#e8d59e]">
            <History className="h-6 w-6" />
          </div>
          <p className="mt-5 text-[10px] font-semibold uppercase tracking-[0.34em] text-[#e3cf93]">Your reading journey</p>
          <h1 className="mt-3 font-display text-3xl font-semibold sm:text-5xl">Recently Viewed</h1>
          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#e7e8dc]/85 sm:text-base">
            Pick up where you left off. Your recent hymns are kept on this device.
          </p>
          <div className="mx-auto mt-6 flex items-center justify-center gap-3 text-xs text-[#e3cf93]"><span className="h-px w-9 bg-[#c9b77e]" /> ✦ <span className="h-px w-9 bg-[#c9b77e]" /></div>
        </header>

        <section aria-label="Recently viewed hymns" className="mx-auto mt-8 max-w-6xl md:mt-10">
          {loading ? (
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              <span className="sr-only">Loading history…</span>
              {Array.from({ length: 4 }).map((_, i) => <div key={i} className="h-28 animate-pulse rounded-2xl border border-[#c9b77e]/20 bg-card/60" />)}
            </div>
          ) : list.length === 0 ? (
            <div className="mx-auto max-w-lg rounded-[1.75rem] border border-[#c9b77e]/50 bg-[#f8f3e6] px-6 py-12 text-center text-[#263b30] shadow-soft">
              <BookOpen className="mx-auto h-8 w-8 text-[#987d3e]" aria-hidden />
              <h2 className="mt-4 font-display text-xl font-semibold">Your reading journey begins here</h2>
              <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-[#687064]">Open any hymn and it will appear here for easy return.</p>
              <Button asChild className="mt-6 h-11 rounded-full bg-[#234536] px-6 text-[#f8f3e6] hover:bg-[#315b45]">
                <Link to="/">Browse hymns</Link>
              </Button>
            </div>
          ) : (
            <>
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#c9b77e]/45 bg-[#f8f3e6]/90 px-4 py-3 shadow-sm">
                <div><p className="text-sm font-semibold text-[#263b30]">Your reading history</p><p className="mt-0.5 text-xs text-[#737765]">{list.length} recently opened hymn{list.length === 1 ? "" : "s"} on this device.</p></div>
                <Button variant="ghost" onClick={clear} className="h-10 rounded-full px-4 text-sm text-muted-foreground hover:text-destructive">
                  <Trash2 className="mr-2 h-4 w-4" /> Clear history
                </Button>
              </div>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {list.map((h) => <HymnCard key={h.number} hymn={h} />)}
              </div>
            </>
          )}
        </section>
      </main>
    </>
  );
};

export default Recent;
