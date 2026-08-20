import { Link } from "react-router-dom";
import { ArrowLeft, Mail, MapPin, Github, Linkedin, Printer, Code2 } from "lucide-react";
import { portfolio } from "@/data/portfolio";

export default function Resume() {
  const p = portfolio.profile;
  return (
    <>
      <section className="resume-hero">
        <div className="resume-hero-inner">
          <div>
            <p className="eyebrow">{p.role}</p>
            <h1>{p.name}</h1>
            <p className="resume-tagline">{p.bio}</p>
            <div className="resume-meta">
              <a href={`mailto:${p.email}`}><Mail size={15} /> {p.email}</a>
              <span><MapPin size={15} /> {p.location}</span>
              <a href={portfolio.social.github} target="_blank" rel="noreferrer"><Github size={15} /> GitHub</a>
              <a href={portfolio.social.linkedin} target="_blank" rel="noreferrer"><Linkedin size={15} /> LinkedIn</a>
            </div>
          </div>
          <div className="resume-actions">
            <button className="button" type="button" onClick={() => window.print()}>
              <Printer size={16} /> Save as PDF
            </button>
            <Link className="button button-ghost" to="/"><ArrowLeft size={16} /> Back to site</Link>
          </div>
        </div>
      </section>

      <section className="section resume-body">
        <div className="resume-side">
          <p className="eyebrow"><Code2 size={13} style={{ display: "inline", marginRight: 6, verticalAlign: "-2px" }} />Capabilities</p>
          <div className="skill-grid">
            {portfolio.skillGroups.map((g) => (
              <div className="skill-group" key={g.title}>
                <h3>{g.title}</h3>
                <div>{g.items.map((i) => <span key={i}>{i}</span>)}</div>
              </div>
            ))}
          </div>
          <div className="resume-trust">
            <p className="eyebrow">Also fluent in</p>
            <div className="tech-row" style={{ marginTop: 14 }}>
              {portfolio.trustSkills.map((t) => <span key={t}>{t}</span>)}
            </div>
          </div>
        </div>

        <div className="resume-main">
          <p className="eyebrow">Experience</p>
          <div className="resume-timeline">
            {portfolio.experience.map((e, i) => (
              <article key={i}>
                <span>{e.date}</span>
                <h3>{e.role}</h3>
                <small>{e.project}</small>
                <p>{e.detail}</p>
                <div className="tech-row">{e.tech.map((t) => <span key={t}>{t}</span>)}</div>
              </article>
            ))}
          </div>

          <p className="eyebrow" style={{ marginTop: 48, display: "block" }}>What I build</p>
          <div className="resume-services">
            {portfolio.services.map((s) => (
              <div key={s.title}>
                <h4>{s.title}</h4>
                <p>{s.description}</p>
              </div>
            ))}
          </div>

          <div className="resume-cta">
            <h3>Let’s build something.</h3>
            <Link className="button" to="/contact">Start a conversation <ArrowLeft size={15} style={{ transform: "rotate(180deg)" }} /></Link>
          </div>
        </div>
      </section>
    </>
  );
}