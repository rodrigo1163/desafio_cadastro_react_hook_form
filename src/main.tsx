import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { GlobalStyles } from "./global";
import { Router } from "./Router";
import { BrowserRouter } from "react-router-dom";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <Router />
    </BrowserRouter>
    <GlobalStyles />
  </StrictMode>
);
