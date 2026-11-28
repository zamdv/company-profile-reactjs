import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "./index.css";

// Pasangkan root React dengan mount point yang disediakan di index.html.
createRoot(document.getElementById("root")).render(
  <StrictMode>
    {/* Pemeriksaan ekstra saat development membantu menemukan side effect yang tidak aman. */}
    <App />
  </StrictMode>
);