import { createRoot } from "react-dom/client";
import App from "./app/App";
import "./styles/index.css";
import { SettingsProvider } from "./app/contexts/SettingsContext";

createRoot(document.getElementById("root")!).render(
  <SettingsProvider>
    <App />
  </SettingsProvider>
);