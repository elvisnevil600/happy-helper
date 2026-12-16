import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";

// Remove the previously deployed app service worker so old installations
// and cached PWA behaviour are no longer maintained by this website.
if ("serviceWorker" in navigator) {
  void navigator.serviceWorker.getRegistrations().then((registrations) =>
    Promise.all(
      registrations
        .filter((registration) =>
          [registration.active, registration.waiting, registration.installing].some(
            (worker) => {
              if (!worker) return false;
              try {
                const script = new URL(worker.scriptURL);
                return script.origin === window.location.origin && script.pathname === "/sw.js";
              } catch {
                return false;
              }
            },
          ),
        )
        .map((registration) => registration.unregister()),
    ),
  );
}

createRoot(document.getElementById("root")!).render(<App />);
