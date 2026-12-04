 "use client";

import { FormEvent, useState } from "react";
import { ArrowUpRight } from "lucide-react";

export default function ContactForm() {
  const [status, setStatus] = useState("");
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const subject = String(data.get("subject") ?? "").trim();
    const type = String(data.get("type") ?? "General inquiry");
    const message = String(data.get("message") ?? "").trim();
    const body = `Hello AL Emran,\n\n${message}\n\nFrom: ${name}\nReply email: ${email}\nInquiry type: ${type}`;
    const url = `mailto:imrankawsar85@gmail.com?subject=${encodeURIComponent(subject || type)}&body=${encodeURIComponent(body)}`;
    setStatus("Your email app should open with the message prepared. Please review and send it there.");
    window.location.href = url;
  }
  return <form className="contact-form" onSubmit={handleSubmit}>
    <div className="form-row"><label>Full name<input name="name" type="text" placeholder="Your name" autoComplete="name" required maxLength={100} /></label><label>Email address<input name="email" type="email" placeholder="you@example.com" autoComplete="email" required maxLength={160} /></label></div>
    <label>Inquiry type<select name="type" defaultValue="Job Opportunity"><option>Job Opportunity</option><option>Freelance Project</option><option>Collaboration</option><option>Technical Discussion</option><option>Other</option></select></label>
    <label>Subject<input name="subject" type="text" placeholder="What would you like to discuss?" maxLength={160} /></label>
    <label>Message<textarea name="message" placeholder="Tell me a little about your opportunity or project..." rows={5} required maxLength={5000} /></label>
    <button className="button button-primary form-submit" type="submit">Prepare email <ArrowUpRight size={16} /></button>
    <p className="form-note">This form prepares an email in your default email application. It does not send or store your message on this website.</p>
    {status && <p className="form-status" role="status">{status}</p>}
  </form>;
}
