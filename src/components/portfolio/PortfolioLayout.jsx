import { useEffect, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Navbar from "@/components/portfolio/Navbar";
import Terminal from "@/components/portfolio/Terminal";
import CommandPalette from "@/components/portfolio/CommandPalette";
import { projects } from "@/data/portfolio";

export default function PortfolioLayout() {
  const location = useLocation();
  const [theme, setTheme] = useState(() => localStorage.getItem("portfolio-theme") || "dark");
  const [terminal, setTerminal] = useState(false); const [palette, setPalette] = useState(false);
  const toggleTheme = () => setTheme((v) => v === "dark" ? "light" : "dark");
  useEffect(() => { document.documentElement.classList.toggle("light", theme === "light"); localStorage.setItem("portfolio-theme", theme); }, [theme]);
  useEffect(() => { const parts = location.pathname.split("/"); const section = parts[1]; const project = projects.find((item) => item.slug === parts[2]); const labels = { projects: "Projects", about: "About", services: "Services", contact: "Contact" }; document.title = `${project ? `${project.title} Case Study` : labels[section] || "Mitiku Regassa"} — Product Engineer & Builder`; }, [location.pathname]);
  useEffect(() => { const key = (e) => { if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setPalette(true); } if (e.key === "Escape") { setPalette(false); setTerminal(false); } }; window.addEventListener("keydown", key); return () => window.removeEventListener("keydown", key); }, []);
  return <div className="site-frame"><div className="scroll-progress" aria-hidden="true" /><Navbar theme={theme} onTheme={toggleTheme} onCommand={() => setPalette(true)} /><main><Outlet /></main><Terminal open={terminal} onClose={() => setTerminal(false)} /><CommandPalette open={palette} onClose={() => setPalette(false)} onTheme={toggleTheme} onTerminal={() => { setPalette(false); setTerminal(true); }} /></div>;
}