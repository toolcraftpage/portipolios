import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X, Command } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import ThemeToggle from "@/components/portfolio/ThemeToggle";

const links = [["Work", "/#work"], ["About", "/about"], ["Services", "/services"], ["Skills", "/#skills"], ["Contact", "/contact"]];

export default function Navbar({ theme, onTheme, onCommand }) {
  const [open, setOpen] = useState(false);
  return <header className="nav-shell">
    <nav className="nav-island" aria-label="Primary navigation">
      <Link to="/" className="brand" aria-label="Home"><span>{portfolio.profile.initials}</span>{portfolio.profile.name}</Link>
      <div className="nav-links">{links.map(([label, to]) => <Link key={label} to={to}>{label}</Link>)}</div>
      <div className="nav-actions"><button className="command-trigger" onClick={onCommand}><Command size={15} /><span>⌘K</span></button><ThemeToggle theme={theme} onToggle={onTheme} /><Link className="button button-small" to="/contact">Let’s Talk</Link><button className="menu-button" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle navigation">{open ? <X /> : <Menu />}</button></div>
    </nav>
    {open && <div className="mobile-menu">{links.map(([label, to]) => <Link key={label} to={to} onClick={() => setOpen(false)}>{label}<span>↗</span></Link>)}</div>}
  </header>;
}