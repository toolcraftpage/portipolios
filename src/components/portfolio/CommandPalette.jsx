import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search } from "lucide-react";
import { portfolio } from "@/data/portfolio";

const navItems = [["Go Home", "/"], ["View Projects", "/projects"], ["About Me", "/about"], ["Services", "/services"], ["Skills", "/#skills"], ["Contact", "/contact"]];
export default function CommandPalette({ open, onClose, onTheme, onTerminal }) {
  const [query, setQuery] = useState(""); const navigate = useNavigate();
  useEffect(() => { if (!open) setQuery(""); }, [open]);
  if (!open) return null;
  const run = (action) => { onClose(); if (typeof action === "string") navigate(action); else action(); };
  const items = [...navItems, ["GitHub", () => window.open(portfolio.social.github, "_blank")], ["LinkedIn", () => window.open(portfolio.social.linkedin, "_blank")], ["Toggle Theme", onTheme], ["Open Terminal", onTerminal]].filter(([label]) => label.toLowerCase().includes(query.toLowerCase()));
  return <div className="overlay palette-overlay" onMouseDown={(e) => e.target === e.currentTarget && onClose()} role="dialog" aria-modal="true" aria-label="Command palette"><div className="palette">
    <label><Search size={18} /><input autoFocus value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Type a command…" /></label>
    <div className="palette-list">{items.length ? items.map(([label, action]) => <button key={label} onClick={() => run(action)}><span>{label}</span><small>↵</small></button>) : <p className="empty-state">No matching commands.</p>}</div>
  </div></div>;
}