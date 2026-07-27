import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";
import "./components/styles/minesweeper.css";
import "./components/styles/pixel-cat-easter-egg.css";
import "./components/styles/terminal-easter-egg.css";
import {
  applyTheme,
  getInitialTheme,
} from "./theme";

const rootElement =
  document.getElementById("root");

if (!rootElement) {
  throw new Error(
    "Elemento #root não encontrado.",
  );
}

applyTheme(getInitialTheme());

createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>,
);