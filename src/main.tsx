import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import {BrowserRouter, Routes, Route,} from "react-router-dom";
import "./index.css";
import App from "./App";
import PokemonDetailsPage from "./pages/PokemonDetailsPage";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route
          path="/pokemon/:name"
          element={<PokemonDetailsPage />}
        />
      </Routes>
    </BrowserRouter>
  </StrictMode>
);