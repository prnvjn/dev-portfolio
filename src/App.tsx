import { useEffect } from "react";
import { useRoutes, useLocation } from "react-router-dom";
import { Nav } from "./components/layout/Nav";
import { Footer } from "./components/sections/Footer";
import { HomePage } from "./pages/HomePage";
import { ProjectPage } from "./pages/ProjectPage";
import { ThanksPage } from "./pages/ThanksPage";

function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const el = document.querySelector(hash);
      if (el) { el.scrollIntoView(); return; }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

export default function App() {
  const element = useRoutes([
    { path: "/", element: <HomePage /> },
    { path: "/work/:slug", element: <ProjectPage /> },
    { path: "/thanks", element: <ThanksPage /> },
    { path: "*", element: <ProjectPage /> },
  ]);
  return (
    <>
      <ScrollManager />
      <Nav />
      {element}
      <Footer />
    </>
  );
}
