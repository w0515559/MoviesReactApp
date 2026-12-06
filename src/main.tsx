import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { BrowserRouter, Routes, Route } from "react-router";
import MoviePage from "./components/MoviePage";
import Home from "./components/home";
import Layout from "./components/layout";
import { createTheme, ThemeProvider } from "flowbite-react";
import { ThemeInit } from "../.flowbite-react/init";

const customTheme = createTheme({
  card: {
    root: {
      base: "flex rounded-lg border border-primary-300 bg-zinc-200 shadow-md dark:bg-gray-800",
    },
  },
  navbar: {
    root: {
      base: "bg-zinc-200",
    },
  },
});

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ThemeInit />
    <ThemeProvider theme={customTheme}>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Home />} />
            <Route path="/Movie/:id" element={<MoviePage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  </StrictMode>,
);
