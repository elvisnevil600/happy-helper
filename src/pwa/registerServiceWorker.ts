import { shouldRegisterServiceWorker } from "./registrationPolicy";

const DELEGATED_PREVIEW_HOSTNAME =
  "id-preview--2d616a0f-284b-452d-8cc2-2ca282b6c09c.lovable.app";
const APP_SERVICE_WORKER_PATH = "/sw.js";

function isAppServiceWorkerRegistration(
  registration: ServiceWorkerRegistration,
): boolean {
  return [registration.active, registration.waiting, registration.installing].some(
    (worker) => {
      if (!worker) return false;

      try {
        const scriptUrl = new URL(worker.scriptURL);
        return (
          scriptUrl.origin === window.location.origin &&
          scriptUrl.pathname === APP_SERVICE_WORKER_PATH
        );
      } catch {
        return false;
      }
    },
  );
}

async function unregisterAppServiceWorkers(): Promise<void> {
  const registrations = await navigator.serviceWorker.getRegistrations();
  await Promise.all(
    registrations
      .filter(isAppServiceWorkerRegistration)
      .map((registration) => registration.unregister()),
  );
}

export async function initializeOfflineSupport(): Promise<void> {
  if (!("serviceWorker" in navigator)) return;

  const allowed = shouldRegisterServiceWorker({
    production: import.meta.env.PROD,
    hostname: window.location.hostname.toLowerCase(),
    isInFrame: window.self !== window.top,
    search: window.location.search,
    delegatedPreviewHostname: DELEGATED_PREVIEW_HOSTNAME,
  });

  if (!allowed) {
    await unregisterAppServiceWorkers();
    return;
  }

  const { registerSW } = await import("virtual:pwa-register");
  await registerSW({ immediate: true });
}