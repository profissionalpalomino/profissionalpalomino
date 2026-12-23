import './fontes/fontes.css';
import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.tsx";
import "./index.css";

// Service Worker para PWA instalável no Android / Chrome / iOS
if ("serviceWorker" in navigator) {
  const registerSw = () => {
    navigator.serviceWorker.register("/sw.js").catch(() => {});
  };
  if (document.readyState === "complete") {
    registerSw();
  } else {
    window.addEventListener("load", registerSw);
  }
}

const root = document.getElementById("root")!;
const app = (
  <BrowserRouter>
    <App />
  </BrowserRouter>
);
// "/" e "/apps" chegam com o HTML pronto (scripts/pre-gerar.mjs); em dev e no 404 a página nasce aqui.
if (root.hasChildNodes()) hydrateRoot(root, app);
else createRoot(root).render(app);
