import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import { AuthProvider } from "./contexts/AuthProvider";
import { FlashMessageProvider } from "./contexts/FlashMessageProvider";
import FlashMessage from "./components/FlashMessage";
import ScrollToTop from "./components/ScrollToTop";
import App from "./App";
import "./index.css";

const root = document.getElementById("root");
if (!root) {
  throw new Error("Root element not found.");
}

createRoot(root).render(
  <StrictMode>
    <BrowserRouter>
      <ScrollToTop />
      <FlashMessageProvider>
        <AuthProvider>
          <App />
          <FlashMessage />
        </AuthProvider>
      </FlashMessageProvider>
    </BrowserRouter>
  </StrictMode>,
);
