import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { BrowserRouter, Routes, Route } from "react-router";
import MoviePage from "./components/MoviePage";
import Home from "./components/home";
import Layout from "./components/layout";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/Movie/:id" element={<MoviePage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>,
);
