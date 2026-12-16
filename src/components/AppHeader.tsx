import { Link, useLocation } from "react-router-dom";
import { BookOpen, Building2, CalendarDays, Heart, HeartHandshake, History } from "lucide-react";
import BrandMark from "@/components/BrandMark";
import { cn } from "@/lib/utils";

const items = [
  { to: "/", label: "Hymns", Icon: BookOpen },
  { to: "/favorites", label: "Favourites", Icon: Heart },
  { to: "/recent", label: "Recent", Icon: History },
  { to: "/worship", label: "Worship", Icon: CalendarDays },
  { to: "/support", label: "Support", Icon: HeartHandshake },
  { to: "/church", label: "Church", Icon: Building2 },
];

const AppHeader = () => {
  const { pathname } = useLocation();

  const isActive = (to: string) =>
    to === "/worship"
      ? pathname === to || pathname.startsWith("/worship/")
      : pathname === to;

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[#bda76c]/25 bg-[#14291f]/95 text-[#f8f3e6] shadow-[0_8px_30px_-22px_rgba(0,0,0,0.8)] backdrop-blur-xl">
        <div className="container flex h-[4.25rem] items-center justify-between gap-3">
          <Link to="/" className="flex items-center gap-3 rounded-xl py-1 pr-2 transition-opacity hover:opacity-90">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#c9b77e]/45 bg-[#234536] text-[#e8d59e] shadow-[0_5px_18px_-9px_rgba(201,183,126,0.6)]">
              <BrandMark className="h-6 w-6" />
            </span>
            <span className="flex flex-col leading-tight">
              <span className="font-display text-base font-semibold tracking-wide text-[#f8f3e6]">Luo Hymnal</span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-[#c9b77e]">AIC Digital Hymnal</span>
            </span>
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-1 sm:flex">
            {items.map(({ to, label, Icon }) => {
              const active = isActive(to);
              return (
                <Link
                  key={to}
                  to={to}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "flex min-h-11 items-center gap-2 rounded-full px-4 text-sm font-medium transition-all",
                    active
                      ? "bg-[#d4bd78] text-[#20382b] shadow-[0_5px_18px_-8px_rgba(212,189,120,0.65)]"
                      : "text-[#d8dfd4] hover:bg-white/10 hover:text-white",
                  )}
                >
                  <Icon className="h-[1.1rem] w-[1.1rem]" aria-hidden />
                  {label}
                </Link>
              );
            })}
          </nav>
        </div>
      </header>

      <nav
        aria-label="Primary"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-[#bda76c]/30 bg-[#14291f]/97 pb-[env(safe-area-inset-bottom)] text-[#f8f3e6] shadow-[0_-8px_28px_-22px_rgba(0,0,0,0.8)] backdrop-blur-xl sm:hidden"
      >
        <div className="flex items-stretch">
          {items.map(({ to, label, Icon }) => {
            const active = isActive(to);
            return (
              <Link
                key={to}
                to={to}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex min-h-14 flex-1 flex-col items-center justify-center gap-1 py-2 text-[10px] font-medium transition-colors",
                  active ? "text-[#e8d59e]" : "text-[#c2cbbf] hover:text-white",
                )}
              >
                <Icon className={cn("h-5 w-5", active && "stroke-[2.4]")} aria-hidden />
                {label}
                {active && <span className="h-0.5 w-5 rounded-full bg-[#d4bd78]" />}
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
};

export default AppHeader;
