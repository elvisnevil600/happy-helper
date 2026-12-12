# Project architecture notes

- Offline support uses `vite-plugin-pwa` with `generateSW` and one guarded registration wrapper; previews must never register `/sw.js`, so the wrapper owns environment checks and stale-worker cleanup.