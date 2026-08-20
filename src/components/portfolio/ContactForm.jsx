import { useState } from "react";
import { Send, Loader2 } from "lucide-react";
import { portfolio } from "@/data/portfolio";

const FORMSPREE_ENDPOINT = "https://formspree.io/f/xqpzkgnl";

export default function ContactForm() {
  const params = new URLSearchParams(window.location.search);
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    setError(""); setSending(true);
    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
      method: "POST",
      body: data,
      headers: { Accept: "application/json" },
    });
    if (!res.ok) {
      let detail = `Submission failed (${res.status}).`;
      try { const j = await res.json(); if (j?.errors) detail = Object.values(j.errors).map(e => e?.message || e).join(" · ") || detail; } catch {}
      throw new Error(detail);
    }
    setSent(true);
  } catch (err) {
    setError((err?.message || "Something went wrong sending your message.") + " You can also email me directly at " + portfolio.profile.email);
  } finally {
      setSending(false);
    }
  };

  if (sent) {
    return (
      <div className="contact-form" style={{ textAlign: "center" }}>
        <Send size={28} style={{ color: "var(--amber)" }} />
        <h3 style={{ margin: "18px 0 8px", font: "600 22px ui-monospace,monospace" }}>Message sent</h3>
        <p style={{ color: "var(--muted)", margin: 0 }}>Thanks for reaching out — I’ll get back to you shortly.</p>
      </div>
    );
  }

  return (
    <form className="contact-form" onSubmit={submit}>
      <input type="hidden" name="_subject" value="New project inquiry — portfolio" />
      <div className="form-row">
        <label>Name<input required name="name" autoComplete="name" disabled={sending} /></label>
        <label>Email<input required type="email" name="email" autoComplete="email" disabled={sending} /></label>
      </div>
      <div className="form-row">
        <label>Project type<select name="type" defaultValue={params.get("type") || "Web Application Development"} disabled={sending}>{portfolio.services.map((s) => <option key={s.title}>{s.title}</option>)}</select></label>
        <label>Budget range<select name="budget" defaultValue="Let’s discuss" disabled={sending}><option>Let’s discuss</option><option>Under $2,500</option><option>$2,500–$7,500</option><option>$7,500+</option></select></label>
      </div>
      <label>What are you building?<textarea required name="message" rows={6} disabled={sending} placeholder="Share the idea, current stage, and what a useful outcome looks like…" /></label>
      {error && <small style={{ color: "#f87171", display: "block", marginBottom: 12 }}>{error}</small>}
      <div className="form-submit">
        <button className="button" type="submit" disabled={sending}>
          {sending ? <>Sending… <Loader2 size={16} className="animate-spin" /></> : <>Start a Conversation <Send size={16} /></>}
        </button>
        <small>{sending ? "Sending your message…" : "Sent securely to my inbox."}</small>
      </div>
    </form>
  );
}