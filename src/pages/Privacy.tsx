import { useEffect } from "react";
import AppHeader from "@/components/AppHeader";
import { Link } from "react-router-dom";
import { ShieldCheck } from "lucide-react";

const Privacy = () => {
  useEffect(() => {
    const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    const previousCanonical = canonical?.href;
    const pageTitle = document.title;
    const description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    const previousDescription = description?.content;

    if (canonical) canonical.href = "https://wende-nyasaye.vercel.app/privacy";
    document.title = "Privacy Policy | Kitap Wende Nyasaye Molos Manyien";
    if (description) {
      description.content = "Read the Privacy Policy for Kitap Wende Nyasaye Molos Manyien, including information about data, cookies, analytics and advertising.";
    }

    return () => {
      if (canonical && previousCanonical) canonical.href = previousCanonical;
      document.title = pageTitle;
      if (description && previousDescription) description.content = previousDescription;
    };
  }, []);

  return (
  <>
    <AppHeader />
    <main className="container max-w-4xl pb-28 pt-10 md:pt-14">
      <article className="rounded-3xl border border-border/70 bg-card/85 p-6 shadow-soft sm:p-10">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
          <ShieldCheck className="h-6 w-6" aria-hidden />
        </div>
        <p className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-brand">Your privacy</p>
        <h1 className="mt-2 font-display text-3xl font-semibold text-foreground sm:text-4xl">Privacy Policy</h1>
        <p className="mt-3 text-sm text-muted-foreground">Last updated: 23 December 2026</p>

        <div className="mt-8 space-y-7 text-sm leading-7 text-muted-foreground">
          <section>
            <h2 className="font-display text-lg font-semibold text-foreground">1. About this policy</h2>
            <p className="mt-2">This Privacy Policy explains how Wende Nyasaye (the “website”, “we” or “us”) handles information when you visit or use the digital Dholuo hymnal at wende-nyasaye.vercel.app. It applies to information collected through this website and its available features.</p>
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold text-foreground">2. Information that may be processed</h2>
            <ul className="mt-2 list-disc space-y-2 pl-5">
              <li><strong className="text-foreground">Usage and device information:</strong> pages visited, interactions, browser type, device information, approximate location derived from network information, and similar technical data.</li>
              <li><strong className="text-foreground">Saved library preferences:</strong> hymn favourites and recently viewed hymns may be saved in your browser's local storage so they remain available on that device.</li>
              <li><strong className="text-foreground">Account information:</strong> if you use a sign-in feature, information needed to create and manage that account may be processed by our authentication and database provider, Supabase.</li>
              <li><strong className="text-foreground">Support payment test information:</strong> if you use the support form, the amount and phone number you enter are sent to the website's payment integration to initiate a request. The support page currently identifies this feature as sandbox testing, not a confirmed real contribution.</li>
            </ul>
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold text-foreground">3. Cookies, analytics and advertising</h2>
            <p className="mt-2">We use Google technologies, including Google Tag Manager and Google Analytics, to understand how visitors use the website and help us improve it. These services may use cookies or similar technologies to collect usage and device information.</p>
            <p className="mt-2">We also use Google AdSense, or intend to use it when the site is approved, to display advertisements. Google and its partners may use cookies or similar technologies to serve, measure and personalise ads, subject to your settings, consent choices and applicable requirements. Third-party vendors, including Google, may use information about visits to this and other websites to provide advertising.</p>
            <p className="mt-2">You can manage Google's advertising personalisation through <a className="font-medium text-brand underline underline-offset-4" href="https://myadcenter.google.com/" target="_blank" rel="noreferrer">Google My Ad Center</a>. You can also control cookies through your browser settings. Blocking some cookies may affect parts of the website.</p>
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold text-foreground">4. How information is used</h2>
            <p className="mt-2">Information may be used to operate and secure the hymnal, remember on-device preferences, provide account features, understand website usage, support advertising, respond to support requests and troubleshoot technical problems.</p>
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold text-foreground">5. Sharing with service providers</h2>
            <p className="mt-2">Some information is processed by service providers that help operate the website, including Google services for analytics and advertising, Supabase for applicable account/database features, and the payment integration provider when the support test feature is used. These providers process information under their own terms and privacy policies. We do not control the privacy practices of external websites or services.</p>
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold text-foreground">6. Data retention and security</h2>
            <p className="mt-2">Information is kept only for as long as reasonably needed for the purposes described in this policy or as required by law. Saved favourites and recently viewed hymns can be cleared using your browser's site-data settings. We take reasonable steps to protect information, but no internet transmission or storage system can be guaranteed to be completely secure.</p>
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold text-foreground">7. Children's privacy</h2>
            <p className="mt-2">The website is a general religious and educational resource and is not intended to knowingly collect personal information from children. Parents or guardians who believe a child has provided personal information may contact the website administrator to request assistance.</p>
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold text-foreground">8. Your choices and rights</h2>
            <p className="mt-2">Depending on your location and applicable law, you may have rights to request access to, correction or deletion of personal information, or to object to or restrict certain processing. You can also manage browser storage and advertising preferences using the controls described above.</p>
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold text-foreground">9. Changes to this policy</h2>
            <p className="mt-2">We may update this policy when the website's features, service providers or legal requirements change. The latest version will be published on this page with its updated date.</p>
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold text-foreground">10. Contact</h2>
            <p className="mt-2">For questions or privacy requests, contact the website administrator using the official contact details published for Wende Nyasaye. A dedicated privacy contact email should be added here before this policy is treated as final.</p>
          </section>
        </div>

        <div className="mt-10 border-t border-border/70 pt-6">
          <Link to="/" className="text-sm font-semibold text-brand underline underline-offset-4 hover:opacity-80">Return to the hymnal</Link>
        </div>
      </article>
    </main>
  </>
  );
};

export default Privacy;
