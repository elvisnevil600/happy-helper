export interface ServiceWorkerRegistrationContext {
  production: boolean;
  hostname: string;
  isInFrame: boolean;
  search: string;
  delegatedPreviewHostname: string;
}

const PREVIEW_HOST_SUFFIXES = [
  ".lovable.app",
  ".gpt-eng.com",
  ".gptengineer.run",
];

const PREVIEW_LABEL_PATTERN = /^(?:id-preview|preview)(?:-[a-z0-9]+)?--.+$/;
const PROJECT_DEV_HOST_PATTERN =
  /^project--[^.]+-dev\.(?:lovable\.app|gpt-eng\.com|gptengineer\.run)$/;

function isLovablePreviewHost(hostname: string): boolean {
  const firstLabel = hostname.split(".")[0];
  return (
    firstLabel !== undefined &&
    PREVIEW_LABEL_PATTERN.test(firstLabel) &&
    PREVIEW_HOST_SUFFIXES.some((suffix) => hostname.endsWith(suffix))
  );
}

function isLovableWorkspaceHost(hostname: string): boolean {
  const restrictedDomains = ["lovableproject.com", "lovableproject-dev.com"];
  return restrictedDomains.some(
    (domain) => hostname === domain || hostname.endsWith(`.${domain}`),
  );
}

function isBetaLovableHost(hostname: string): boolean {
  return hostname === "beta.lovable.dev" || hostname.endsWith(".beta.lovable.dev");
}

export function shouldRegisterServiceWorker(
  context: ServiceWorkerRegistrationContext,
): boolean {
  const hostname = context.hostname.toLowerCase();
  const delegatedPreviewHostname = context.delegatedPreviewHostname.toLowerCase();

  if (
    !context.production ||
    context.isInFrame ||
    hostname === delegatedPreviewHostname ||
    new URLSearchParams(context.search).get("sw") === "off"
  ) {
    return false;
  }

  if (
    isLovablePreviewHost(hostname) ||
    PROJECT_DEV_HOST_PATTERN.test(hostname) ||
    isLovableWorkspaceHost(hostname) ||
    isBetaLovableHost(hostname)
  ) {
    return false;
  }

  return true;
}