"use client";
import { useState, type FormEvent } from "react";
export function ContactForm({ email }: { email: string }) {
  const [status, setStatus] = useState("");
  const [draft, setDraft] = useState("");
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const message = `From: ${data.get("name")} <${data.get("email")}>\n\n${data.get("message")}`;
    setDraft(message);
    if (email) {
      window.location.href = `mailto:${encodeURIComponent(email)}?subject=${encodeURIComponent("Portfolio enquiry")}&body=${encodeURIComponent(message)}`;
      setStatus("Your email app should open with the draft.");
    } else {
      try { await navigator.clipboard.writeText(message); setStatus("Draft copied. No message has been sent."); }
      catch { setStatus("Copy the draft below. No message has been sent."); }
    }
  }
  return <form className="contact-form" onSubmit={submit}>
    <label>Your name<input name="name" required maxLength={100} placeholder="Name"/></label>
    <label>Your email<input type="email" name="email" required placeholder="you@example.com"/></label>
    <label>Message<textarea name="message" required rows={5} maxLength={5000} placeholder="What would you like to discuss?"/></label>
    <button className="button primary" type="submit">{email ? "Open email draft" : "Copy message draft"} <span>↗</span></button>
    {status && <p role="status" className="muted">{status}</p>}
    {status && !email && <textarea aria-label="Message draft" value={draft} readOnly rows={4}/>}
  </form>;
}
