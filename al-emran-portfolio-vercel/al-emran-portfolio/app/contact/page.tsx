import type { Metadata } from "next";
import { Mail, Phone, Linkedin, MessageCircle, ArrowUpRight, Send } from "lucide-react";
import Reveal from "@/components/reveal";
import ContactForm from "@/components/contact-form";

export const metadata: Metadata = { title: "Contact", description: "Contact AL Emran about software development, automation projects, and professional opportunities." };

export default function ContactPage() {
  return <div className="page-shell section-shell">
    <Reveal><div className="page-kicker">CONTACT / 06</div><h1 className="page-title">Let’s create<br /><span className="gradient-text">something great.</span></h1><p className="page-lead">Have a project, opportunity, or interesting idea? Send a message and tell me what you have in mind.</p></Reveal>
    <div className="contact-layout">
      <Reveal className="contact-info"><div className="eyebrow">GET IN TOUCH</div><h2>Good conversations can lead to great work.</h2><p className="muted-copy">For job opportunities, freelance projects, collaboration, or technical discussions, email is the most reliable way to reach me.</p>
        <a className="contact-method" href="mailto:imrankawsar85@gmail.com"><span className="icon-box"><Mail size={19} /></span><span><small>EMAIL</small><strong>imrankawsar85@gmail.com</strong></span><ArrowUpRight size={16} /></a>
        <a className="contact-method" href="tel:+8801710708356"><span className="icon-box"><Phone size={19} /></span><span><small>PHONE</small><strong>+880 1710-708356</strong></span><ArrowUpRight size={16} /></a>
        <a className="contact-method" href="https://wa.me/8801710708356" target="_blank" rel="noreferrer"><span className="icon-box"><MessageCircle size={19} /></span><span><small>WHATSAPP</small><strong>Primary contact</strong></span><ArrowUpRight size={16} /></a>
        <a className="contact-method" href="https://wa.me/8801865892330" target="_blank" rel="noreferrer"><span className="icon-box"><MessageCircle size={19} /></span><span><small>WHATSAPP</small><strong>Additional contact</strong></span><ArrowUpRight size={16} /></a>
        <a className="contact-method" href="https://www.linkedin.com/in/emran-es" target="_blank" rel="noreferrer"><span className="icon-box"><Linkedin size={19} /></span><span><small>LINKEDIN</small><strong>Connect professionally</strong></span><ArrowUpRight size={16} /></a>
        <div className="telegram-note">Telegram: contact by phone number. A public Telegram username or direct profile link has not been provided.</div>
      </Reveal>
      <Reveal delay={100} className="contact-form-wrap"><div className="form-heading"><Send size={19} /><div><h2>Send an inquiry</h2><p>Complete the fields to prepare an email.</p></div></div><ContactForm /></Reveal>
    </div>
  </div>;
}
