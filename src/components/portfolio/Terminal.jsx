import { useState } from "react";
import { X } from "lucide-react";
import { portfolio, projects } from "@/data/portfolio";

const output = {
  help: "Commands: about · skills · projects · contact · github · clear",
  about: `${portfolio.profile.name} — ${portfolio.profile.role}. ${portfolio.profile.bio}`,
  skills: portfolio.trustSkills.join(" · "),
  projects: projects.map((p) => p.title).join(" · "),
  contact: `Email: ${portfolio.profile.email}`,
  github: portfolio.social.github,
};

export default function Terminal({ open, onClose }) {
  const [lines, setLines] = useState([{ cmd: "system", text: "Portfolio shell ready. Type ‘help’ to explore." }]);
  const [value, setValue] = useState("");
  if (!open) return null;
  const submit = (e) => { e.preventDefault(); const cmd = value.trim().toLowerCase(); setValue(""); if (!cmd) return; if (cmd === "clear") return setLines([]); setLines((l) => [...l, { cmd, text: output[cmd] || `Command not found: ${cmd}` }]); };
  return <div className="overlay" role="dialog" aria-modal="true" aria-label="Developer terminal"><div className="terminal-panel">
    <div className="terminal-bar"><span><i /> developer@portfolio:~</span><button onClick={onClose} aria-label="Close terminal"><X size={17} /></button></div>
    <div className="terminal-body">{lines.map((line, i) => <div key={i}><b>› {line.cmd}</b><p>{line.text}</p></div>)}</div>
    <form onSubmit={submit} className="terminal-input"><span>›</span><input autoFocus value={value} onChange={(e) => setValue(e.target.value)} aria-label="Terminal command" placeholder="Type a command…" /></form>
  </div></div>;
}