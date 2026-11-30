import { createRoot, hydrateRoot } from "react-dom/client";
import { HelmetProvider } from "react-helmet-async";
import App from "./App.tsx";
import "./index.css";
import { registerEvenzaWebMCP } from "./lib/webmcp";
import { initTelemetry } from "./lib/analytics";

// Initialize UTM attribution, Web Vitals listener & optional GA4 loader
initTelemetry();

// Register W3C/Chrome WebMCP agent tools cleanly via document.modelContext
registerEvenzaWebMCP();

const container = document.getElementById("root")!;
const app = (
  <HelmetProvider>
    <App />
  </HelmetProvider>
);

if (container.getAttribute("data-prerendered") === "true") {
  hydrateRoot(container, app);
} else {
  createRoot(container).render(app);
}
