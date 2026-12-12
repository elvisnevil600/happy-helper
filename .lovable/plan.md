# Offline access for Luo Hymnal

Add production-only offline support without changing hymn content, navigation, search, favourites, or worship features.

## What will change
- Use `vite-plugin-pwa` with its generated service worker; cache the app shell, hashed app assets, and `public/hymns.json` so the library and core reading/search flows can reopen offline.
- Keep page navigations network-first, exclude `/~oauth`, and cache the same-origin uploaded cover after it is first opened.
- Add one registration wrapper that registers only on published production origins, removes this app's stale `/sw.js` registration in development/preview, and supports `?sw=off` cleanup.
- Add a web manifest and connect the existing Luo Hymnal app icons and AIC brand colors.
- Record the PWA structure in `AGENTS.md`; test the registration guard and check generated output and preview behavior.

## Not included
No changes to the hymn database or existing features, no new user-facing screens, and no claim that offline use works inside the editor preview. Offline use applies to the published app after its first successful online visit.

## Technical details
Vite 5 + React; Workbox `generateSW`; a single wrapper called from `src/main.tsx`; exact delegated preview hostname is excluded from registration. The production shell and the full hymn JSON are precached, while HTML navigations use `NetworkFirst`.
