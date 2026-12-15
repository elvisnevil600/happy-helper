import { useState } from "react";
import { Link } from "react-router-dom";
import { CalendarDays, ListMusic, Plus, Trash2, Music2, ArrowUpRight } from "lucide-react";
import AppHeader from "@/components/AppHeader";
import CelestialBackground from "@/components/CelestialBackground";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useWorshipServices } from "@/hooks/useWorshipServices";

const today = () => {
  const now = new Date();
  const localDate = new Date(now.getTime() - now.getTimezoneOffset() * 60_000);
  return localDate.toISOString().slice(0, 10);
};

const Worship = () => {
  const { services, create, remove } = useWorshipServices();
  const [title, setTitle] = useState("");
  const [date, setDate] = useState(today);

  const onCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !date) return;
    create(title.trim(), date);
    setTitle("");
  };

  return (
    <>
      <CelestialBackground />
      <AppHeader />
      <main className="container animate-fade-in pb-28 pt-7 md:pt-11">
        <header className="mx-auto max-w-3xl rounded-[2rem] border border-[#bda76c]/50 bg-[#234536] px-6 py-10 text-center text-[#f8f3e6] shadow-[0_24px_65px_-28px_rgba(0,0,0,0.65)] sm:px-12">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-[#c9b77e]/70 bg-[#f8f3e6]/10 text-[#e8d59e]"><ListMusic className="h-6 w-6" /></div>
          <p className="mt-5 text-[10px] font-semibold uppercase tracking-[0.34em] text-[#e3cf93]">Prepare and lead</p>
          <h1 className="mt-3 font-display text-3xl font-semibold sm:text-5xl">Service Playlists</h1>
          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#e7e8dc]/85 sm:text-base">
            Arrange hymns for each gathering and move through your service with confidence.
          </p>
          <div className="mx-auto mt-6 flex items-center justify-center gap-3 text-xs text-[#e3cf93]"><span className="h-px w-9 bg-[#c9b77e]" /> ✦ <span className="h-px w-9 bg-[#c9b77e]" /></div>
        </header>

        <section aria-labelledby="create-service-heading" className="mx-auto mt-8 max-w-2xl rounded-[1.75rem] border border-[#c9b77e]/60 bg-[#f8f3e6] p-5 text-[#263b30] shadow-[0_18px_45px_-30px_rgba(35,69,54,0.55)] sm:p-7">
          <div className="mb-5 flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#234536] text-[#f3e6bd]"><Plus className="h-5 w-5" /></span>
            <div><h2 id="create-service-heading" className="font-display text-xl font-semibold">Create a service</h2><p className="text-xs text-[#737765]">Start a new order of worship.</p></div>
          </div>
          <form onSubmit={onCreate} className="space-y-3">
            <div>
              <label htmlFor="service-title" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#687064]">Service name</label>
              <Input id="service-title" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Sunday Morning Service" required maxLength={80} className="h-12 rounded-xl border-[#d8c99e] bg-white/75 px-4 text-base text-[#263b30] placeholder:text-[#929486]" />
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <div className="min-w-0 flex-1">
                <label htmlFor="service-date" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#687064]">Service date</label>
                <Input id="service-date" type="date" value={date} onChange={(e) => setDate(e.target.value)} required className="h-12 rounded-xl border-[#d8c99e] bg-white/75 px-4 text-base text-[#263b30]" />
              </div>
              <Button type="submit" disabled={!title.trim() || !date} className="h-12 self-end rounded-xl bg-[#234536] px-6 text-[#f8f3e6] hover:bg-[#315b45]">
                <Plus className="mr-2 h-4 w-4" /> Create service
              </Button>
            </div>
          </form>
        </section>

        <section aria-label="Saved worship services" className="mx-auto mt-10 max-w-4xl">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-display text-xl font-semibold text-foreground">Your services</h2>
            <span className="rounded-full border border-[#bda76c]/40 bg-card/70 px-3 py-1 text-xs text-muted-foreground">{services.length} saved</span>
          </div>
          {services.length === 0 ? (
            <div className="rounded-[1.75rem] border border-dashed border-[#c9b77e]/55 bg-card/60 px-6 py-12 text-center">
              <Music2 className="mx-auto h-8 w-8 text-[#c9b77e]" aria-hidden />
              <h3 className="mt-4 font-display text-lg text-foreground">No services planned yet</h3>
              <p className="mx-auto mt-2 max-w-sm text-sm text-muted-foreground">Create your first service above, then add hymns and arrange their order.</p>
            </div>
          ) : (
            <ul className="grid gap-3 md:grid-cols-2">
              {services.map((s) => (
                <li key={s.id} className="relative">
                  <Link to={`/worship/${s.id}`} className="group flex min-h-28 items-center gap-4 rounded-2xl border border-[#c9b77e]/45 bg-[#f8f3e6]/90 p-4 pr-16 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#bda76c] hover:shadow-[0_16px_35px_-25px_rgba(35,69,54,0.65)]">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#234536] text-[#f3e6bd]"><ListMusic className="h-5 w-5" /></span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate font-display text-base font-semibold text-foreground group-hover:text-brand">{s.title}</span>
                      <span className="mt-1.5 flex items-center gap-2 text-xs text-muted-foreground"><CalendarDays className="h-3.5 w-3.5" />{s.date}</span>
                      <span className="mt-1 block text-xs text-muted-foreground">{s.hymns.length} hymn{s.hymns.length === 1 ? "" : "s"} in order</span>
                    </span>
                    <ArrowUpRight className="absolute right-14 top-4 h-4 w-4 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </Link>
                  <button type="button" onClick={() => remove(s.id)} aria-label={`Delete ${s.title}`} className="absolute right-2 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"><Trash2 className="h-4 w-4" /></button>
                </li>
              ))}
            </ul>
          )}
        </section>
      </main>
    </>
  );
};

export default Worship;
