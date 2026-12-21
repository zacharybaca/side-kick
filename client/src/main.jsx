import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

// 1. Load CSS custom properties (tokens) first, then global resets/layouts
import "./styles/variables.css";
import "./styles/global.css";

// 2. Context providers from Phase F1


import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
          <App />
    </BrowserRouter>
  </StrictMode>,
);
