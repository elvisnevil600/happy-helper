import { useState } from "react";
import { HeartHandshake, ShieldCheck, Smartphone } from "lucide-react";
import AppHeader from "@/components/AppHeader";
import { Button } from "@/components/ui/button";
import { supportSettings } from "@/config/support";
import { Input } from "@/components/ui/input";

const amounts = supportSettings.presetAmounts;

const Support = () => {
  const [amount, setAmount] = useState("100");
  const [copied, setCopied] = useState(false);

  const parsedAmount = Number(amount);
  const validAmount = Number.isInteger(parsedAmount) && parsedAmount >= supportSettings.minimumAmount && parsedAmount <= supportSettings.maximumAmount;

  const copyNumber = async () => {
    if (!supportSettings.phoneNumber) return;
    await navigator.clipboard.writeText(supportSettings.phoneNumber);
    setCopied(true);
  };

  return (
    <>
      <AppHeader />
      <main className="container max-w-2xl pb-28 pt-10 md:pt-14">
        <section className="rounded-3xl border border-border/70 bg-card/80 p-6 shadow-soft sm:p-10">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
            <HeartHandshake className="h-7 w-7" aria-hidden />
          </div>
          <p className="mt-5 text-center text-xs font-semibold uppercase tracking-[0.22em] text-brand">
            Keep the hymns accessible
          </p>
          <h1 className="mt-2 text-center font-display text-3xl font-semibold text-foreground sm:text-4xl">
            Support Wende Nyasaye
          </h1>
          <p className="mx-auto mt-4 max-w-lg text-center text-sm leading-relaxed text-muted-foreground sm:text-base">
            If this digital hymnal has been helpful to you, you may choose to support its continued maintenance and development. Contributions are entirely voluntary.
          </p>

          <div className="mt-8">
            <p className="mb-3 text-sm font-medium text-foreground">Choose an amount</p>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {amounts.map((value) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => setAmount(String(value))}
                  aria-pressed={amount === String(value)}
                  className={`rounded-xl border px-4 py-3 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${amount === String(value) ? "border-primary bg-primary/10 text-foreground" : "border-border bg-background text-muted-foreground hover:border-primary/50"}`}
                >
                  KES {value}
                </button>
              ))}
            </div>
            <label htmlFor="support-amount" className="mb-2 mt-5 block text-sm font-medium text-foreground">
              Or enter another amount (KES)
            </label>
            <Input
              id="support-amount"
              type="number"
              inputMode="numeric"
              min={supportSettings.minimumAmount}
              max={supportSettings.maximumAmount}
              step="1"
              value={amount}
              onChange={(event) => setAmount(event.target.value)}
              placeholder="Enter amount"
            />
            {!validAmount && amount.length > 0 && (
              <p className="mt-2 text-xs text-destructive">Enter a whole amount between KES {supportSettings.minimumAmount} and KES {supportSettings.maximumAmount.toLocaleString()}.</p>
            )}
          </div>

          <div className="mt-6 rounded-2xl border border-border bg-background/70 p-4">
            <div className="flex items-start gap-3">
              <Smartphone className="mt-0.5 h-5 w-5 shrink-0 text-brand" aria-hidden />
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-foreground">Send voluntary support via M-Pesa</p>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  On your phone, open M-Pesa, choose Send Money, enter the recipient number below, and enter your chosen amount.
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-3">
                  <p className="text-lg font-semibold tracking-wide text-foreground">{supportSettings.phoneNumber}</p>
                  <Button type="button" variant="outline" size="sm" onClick={copyNumber}>
                    {copied ? "Number copied" : "Copy number"}
                  </Button>
                </div>
                <p className="mt-2 text-xs text-muted-foreground">
                  Amount selected: {validAmount ? `KES ${parsedAmount.toLocaleString()}` : "Please enter a valid amount"}.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-4 rounded-xl bg-muted/50 p-3 text-xs leading-relaxed text-muted-foreground">
            This is a manual M-Pesa Send Money process. The website does not initiate, receive, or verify payments automatically. Always confirm the recipient name shown by M-Pesa before entering your PIN.
          </div>

          <div className="mt-6 flex items-start justify-center gap-2 text-center text-xs leading-relaxed text-muted-foreground">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
            <span>Supporting is optional. The hymns remain freely accessible. The receiving account should remain under the oversight of the authorised AIC representative or guardian.</span>
          </div>
        </section>
      </main>
    </>
  );
};

export default Support;
