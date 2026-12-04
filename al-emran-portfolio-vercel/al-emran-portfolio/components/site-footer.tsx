import Link from "next/link";
import { ArrowUpRight, Linkedin, Mail, MoveUpRight } from "lucide-react";

export default function SiteFooter() {
  return <footer className="site-footer section-shell">
    <div className="footer-main"><div><Link href="/" className="brand footer-brand"><span className="brand-mark">AE</span><span className="brand-name">AL EMRAN<span>DEVELOPER PORTFOLIO</span></span></Link><p className="footer-tagline">Designed with curiosity.<br />Built with purpose.</p></div><div className="footer-nav"><span className="toolkit-label">EXPLORE</span><Link href="/about">About</Link><Link href="/skills">Skills</Link><Link href="/projects">Projects</Link><Link href="/experience">Experience</Link><Link href="/services">Services</Link></div><div className="footer-nav"><span className="toolkit-label">CONNECT</span><a href="mailto:imrankawsar85@gmail.com">Email <ArrowUpRight size={13} /></a><a href="https://www.linkedin.com/in/emran-es" target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={13} /></a><Link href="/contact">Contact <ArrowUpRight size={13} /></Link></div></div>
    <div className="footer-bottom"><span>© {new Date().getFullYear()} AL Emran. All rights reserved.</span><span>SOFTWARE · AUTOMATION · CREATIVE TECHNOLOGY</span><a href="#main-content" aria-label="Back to top"><MoveUpRight size={16} /></a></div>
  </footer>;
}
