import { FormEvent, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, Church, Eye, EyeOff, LockKeyhole, Mail } from "lucide-react";
import AppHeader from "@/components/AppHeader";
import CelestialBackground from "@/components/CelestialBackground";
import { supabase } from "@/integrations/supabase/client";

const ChurchAuth = () => {
  const navigate = useNavigate();
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [churchName, setChurchName] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setBusy(true);
    setMessage("");
    setError("");

    try {
      if (mode === "signup") {
        if (!churchName.trim()) {
          setError("Enter your church name to continue.");
          return;
        }
        const { data, error: authError } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: {
            data: { church_name: churchName.trim(), account_type: "church_admin" },
            emailRedirectTo: window.location.origin + "/church/login",
          },
        });
        if (authError) throw authError;
        if (data.session) {
          setMessage("Your account has been created. Church workspace setup will be available after the secure database setup is completed.");
        } else {
          setMessage("Check your email for a confirmation link. Once confirmed, return here to sign in.");
        }
      } else {
        const { error: authError } = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });
        if (authError) throw authError;
        setMessage("Signed in successfully. Your church workspace is the next setup step.");
        navigate("/church", { replace: true });
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "We couldn't complete that request. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <CelestialBackground />
      <AppHeader />
      <main className="container relative z-10 flex min-h-[75dvh] items-center justify-center px-4 py-12 pb-24 animate-fade-in">
        <section className="w-full max-w-md overflow-hidden rounded-[2rem] border border-[#c9b77e]/30 bg-[#f4ecd9] text-[#17291f] shadow-[0_28px_80px_-35px_rgba(0,0,0,0.75)]">
          <div className="bg-[#183629] px-7 py-8 text-center text-[#f8f3e6]">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-[#d4bd78]/50 bg-[#d4bd78]/10 text-[#e8d59e]">
              <Church className="h-7 w-7" />
            </div>
            <p className="mt-4 text-[10px] font-semibold uppercase tracking-[0.28em] text-[#d4bd78]">Wende Nyasaye · Church Edition</p>
            <h1 className="mt-2 font-display text-3xl font-semibold">{mode === "signin" ? "Church administrator" : "Create a church account"}</h1>
            <p className="mt-2 text-sm text-[#e3e8df]/80">
              {mode === "signin" ? "Sign in to manage your church workspace." : "Register an administrator account for your church."}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5 px-7 py-7">
            {mode === "signup" && (
              <label className="block space-y-1.5 text-sm font-semibold">
                Church name
                <input required value={churchName} onChange={(event) => setChurchName(event.target.value)} placeholder="e.g. AIC Bondo" className="h-12 w-full rounded-xl border border-[#c9b77e] bg-white/80 px-4 font-normal outline-none transition focus:border-[#315b43] focus:ring-2 focus:ring-[#315b43]/15" />
              </label>
            )}

            <label className="block space-y-1.5 text-sm font-semibold">
              Email address
              <span className="relative block">
                <Mail className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#637567]" />
                <input required type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@church.org" className="h-12 w-full rounded-xl border border-[#c9b77e] bg-white/80 pl-11 pr-4 font-normal outline-none transition focus:border-[#315b43] focus:ring-2 focus:ring-[#315b43]/15" />
              </span>
            </label>

            <label className="block space-y-1.5 text-sm font-semibold">
              Password
              <span className="relative block">
                <LockKeyhole className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#637567]" />
                <input required minLength={8} type={showPassword ? "text" : "password"} autoComplete={mode === "signin" ? "current-password" : "new-password"} value={password} onChange={(event) => setPassword(event.target.value)} placeholder="At least 8 characters" className="h-12 w-full rounded-xl border border-[#c9b77e] bg-white/80 pl-11 pr-12 font-normal outline-none transition focus:border-[#315b43] focus:ring-2 focus:ring-[#315b43]/15" />
                <button type="button" onClick={() => setShowPassword((value) => !value)} aria-label={showPassword ? "Hide password" : "Show password"} className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-2 text-[#637567] hover:bg-[#e9dfc8]">
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </span>
            </label>

            {error && <p role="alert" className="rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-800">{error}</p>}
            {message && <p role="status" className="rounded-xl border border-emerald-300 bg-emerald-50 px-4 py-3 text-sm text-emerald-900">{message}</p>}

            <button disabled={busy} type="submit" className="flex h-12 w-full items-center justify-center rounded-full bg-[#1c3b2b] px-5 text-sm font-semibold text-[#f8f3e6] shadow-lg transition hover:bg-[#28523b] disabled:cursor-not-allowed disabled:opacity-60">
              {busy ? "Please wait…" : mode === "signin" ? "Sign in" : "Create account"}
            </button>

            <p className="text-center text-sm text-[#526457]">
              {mode === "signin" ? "New to Church Edition? " : "Already registered? "}
              <button type="button" onClick={() => { setMode(mode === "signin" ? "signup" : "signin"); setError(""); setMessage(""); }} className="font-semibold text-[#1c4932] underline underline-offset-4">
                {mode === "signin" ? "Create an account" : "Sign in instead"}
              </button>
            </p>
            <p className="text-center text-xs leading-relaxed text-[#657467]">Church accounts are being introduced in stages. Registration does not activate paid features or charge you.</p>
          </form>
        </section>
        <Link to="/" className="absolute bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-2 text-sm text-[#e8d59e] hover:text-white">
          <ArrowLeft className="h-4 w-4" /> Back to free hymnal
        </Link>
      </main>
    </>
  );
};

export default ChurchAuth;
