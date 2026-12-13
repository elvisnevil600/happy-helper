import { describe, expect, it } from "vitest";
import { shouldRegisterServiceWorker } from "./registrationPolicy";

const delegatedPreviewHostname =
  "id-preview--2d616a0f-284b-452d-8cc2-2ca282b6c09c.lovable.app";

function context(
  overrides: Partial<Parameters<typeof shouldRegisterServiceWorker>[0]> = {},
) {
  return {
    production: true,
    hostname: "luo-hymnal.example.org",
    isInFrame: false,
    search: "",
    delegatedPreviewHostname,
    ...overrides,
  };
}

describe("service worker registration policy", () => {
  it("does not register outside production", () => {
    expect(shouldRegisterServiceWorker(context({ production: false }))).toBe(false);
  });

  it("does not register inside an iframe", () => {
    expect(shouldRegisterServiceWorker(context({ isInFrame: true }))).toBe(false);
  });

  it("does not register on the delegated project preview", () => {
    expect(
      shouldRegisterServiceWorker(
        context({ hostname: delegatedPreviewHostname }),
      ),
    ).toBe(false);
  });

  it("does not register on Lovable preview hosts", () => {
    expect(
      shouldRegisterServiceWorker(
        context({ hostname: "preview-v2--luo-hymnal.lovable.app" }),
      ),
    ).toBe(false);
  });

  it("does not register on project development hosts", () => {
    expect(
      shouldRegisterServiceWorker(
        context({ hostname: "project--abc123-dev.gpt-eng.com" }),
      ),
    ).toBe(false);
  });

  it.each([
    "lovableproject.com",
    "draft.lovableproject.com",
    "lovableproject-dev.com",
    "draft.lovableproject-dev.com",
    "beta.lovable.dev",
    "draft.beta.lovable.dev",
  ])("does not register on restricted Lovable host %s", (hostname) => {
    expect(shouldRegisterServiceWorker(context({ hostname }))).toBe(false);
  });

  it("supports the ?sw=off cleanup switch", () => {
    expect(shouldRegisterServiceWorker(context({ search: "?sw=off" }))).toBe(false);
  });

  it("allows registration on a published custom domain", () => {
    expect(
      shouldRegisterServiceWorker(
        context({ hostname: "hymnal.church.example" }),
      ),
    ).toBe(true);
  });

  it("does not block preview-like names on unrelated domains", () => {
    expect(
      shouldRegisterServiceWorker(
        context({ hostname: "preview-v2--hymnal.example.org" }),
      ),
    ).toBe(true);
  });
});