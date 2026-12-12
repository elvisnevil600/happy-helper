import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import { initializeOfflineSupport } from "./pwa/registerServiceWorker";

void initializeOfflineSupport().catch((error: unknown) => {
  console.error("Offline support could not be initialized.", error);
});

createRoot(document.getElementById("root")!).render(<App />);
