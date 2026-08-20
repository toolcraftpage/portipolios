import { useState } from "react";
import { Copy, Check, Github, Linkedin, Mail } from "lucide-react";
import ContactForm from "@/components/portfolio/ContactForm";
import Footer from "@/components/portfolio/Footer";
import { portfolio } from "@/data/portfolio";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const copyEmail = async () => {
    const text = portfolio.profile.email;
    let ok = false;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        ok = true;
      }
    } catch {}
    if (!ok) {
      try {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.focus();
        ta.select();
        ok = document.execCommand("copy");
        document.body.removeChild(ta);
      } catch {}
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <>
      <section className="page-hero contact-hero blueprint">
        <p className="eyebrow">Contact / start a conversation</p>
        <h1>Have an idea worth building?</h1>
        <p>Tell me what you’re working on. If I can help, let’s build it.</p>
      </section>
      <section className="section contact-layout">
        <div className="contact-details">
          <p className="eyebrow">Direct channels</p>
          <button className="email-chip" type="button" onClick={copyEmail} aria-label={`Copy email address ${portfolio.profile.email}`}>
            <span className="email-chip-icon">{copied ? <Check size={18} /> : <Mail size={18} />}</span>
            <span className="email-chip-text">
              <small>{copied ? "Copied to clipboard" : "Email — tap to copy"}</small>
              {portfolio.profile.email}
            </span>
            <span className="email-chip-action">{copied ? <Check size={16} /> : <Copy size={16} />}</span>
          </button>
          <a href={portfolio.social.github}><Github /> <span><small>GitHub</small>View profile</span></a>
          <a href={portfolio.social.linkedin}><Linkedin /> <span><small>LinkedIn</small>Connect professionally</span></a>
          <p className="contact-note">Based {portfolio.profile.location}. Open to freelance work, product collaborations, and thoughtful engineering conversations.</p>
        </div>
        <ContactForm />
      </section>
      <Footer />
    </>
  );
}