import { useState } from "react";
import { HeartHandshake, ShieldCheck, Smartphone } from "lucide-react";
import AppHeader from "@/components/AppHeader";
import { Button } from "@/components/ui/button";
import { supportSettings } from "@/config/support";
import { Input } from "@/components/ui/input";

const amounts = supportSettings.presetAmounts;

const Support = () => {
  const [amount, setAmount] = useState("100");
  const [phone, setPhone] = useState("");
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState("");

  const parsedAmount = Number(amount);
  const validAmount = Number.isInteger(parsedAmount) && parsedAmount >= supportSettings.minimumAmount && parsedAmount <= supportSettings.maximumAmount;
  const validPhone = /^(?:0[17]\d{8}|254[17]\d{8}|[17]\d{8})$/.test(phone.replace(/[\s+()-]/g, ""));

  const startPayment = async () => {
    if (!validAmount || !validPhone || busy) return;
    setBusy(true);
    setStatus("Sending your request to Safaricom sandbox...");
    try {
      const response = await fetch("/api/mpesa/stkpush", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount: parsedAmount, phone }),
      });
      const data = await response.json();
      if (!response.ok || !data.accepted || !data.checkoutRequestId) {
        throw new Error(data.error || data.responseDescription || "Safaricom did not accept the request.");
      }

      setStatus("Request accepted by the sandbox. Check your test phone. Waiting for the transaction result...");
      let finalMessage = "The request is still pending. No payment has been confirmed.";
      for (let attempt = 0; attempt < 6; attempt += 1) {
        await new Promise((resolve) => setTimeout(resolve, 4000));
        const queryResponse = await fetch("/api/mpesa/status", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ checkoutRequestId: data.checkoutRequestId }),
        });
        const query = await queryResponse.json();
        if (!queryResponse.ok) {
          finalMessage = query.error || "Could not verify the payment status.";
          continue;
        }
        if (String(query.resultCode) === "0") {
          finalMessage = "Sandbox payment confirmed successfully.";
          break;
        }
        if (query.resultCode !== null && query.resultCode !== undefined) {
          finalMessage = "Sandbox payment was not completed: " + (query.resultDescription || "Safaricom returned an unsuccessful result.");
          break;
        }
      }
      setStatus(finalMessage);
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Something went wrong. Please try again.");
    } finally {
      setBusy(false);
    }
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
                <p className="text-sm font-semibold text-foreground">Pay with M-Pesa STK Push</p>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  Enter the M-Pesa number that should receive the payment prompt. Review the amount and recipient shown on your phone before entering your PIN.
                </p>
                <label htmlFor="support-phone" className="mb-2 mt-4 block text-sm font-medium text-foreground">
                  M-Pesa phone number
                </label>
                <Input
                  id="support-phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  value={phone}
                  onChange={(event) => setPhone(event.target.value)}
                  placeholder="07XXXXXXXX or 2547XXXXXXXX"
                />
                {!validPhone && phone.length > 0 && (
                  <p className="mt-2 text-xs text-destructive">Enter a valid Kenyan mobile number.</p>
                )}
                <Button className="mt-4 w-full" type="button" onClick={startPayment} disabled={!validAmount || !validPhone || busy}>
                  {busy ? "Processing..." : "Pay with M-Pesa"}
                </Button>
                {status && (
                  <p role="status" aria-live="polite" className="mt-3 rounded-lg bg-muted/60 p-3 text-sm text-foreground">
                    {status}
                  </p>
                )}
              </div>
            </div>
          </div>

          <div className="mt-4 rounded-xl bg-muted/50 p-3 text-xs leading-relaxed text-muted-foreground">
            Sandbox testing only. This does not collect real contributions. A request being accepted is not proof of payment; the website waits for a transaction result from Safaricom.
          </div>

          <div className="mt-6 flex items-start justify-center gap-2 text-center text-xs leading-relaxed text-muted-foreground">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
            <span>Supporting is optional. The hymns remain freely accessible. Real payments must only be enabled after approval of the receiving AIC account and oversight by an authorised adult.</span>
          </div>
        </section>
      </main>
    </>
  );
};

export default Support;
