import type { Metadata } from "next";
import Link from "next/link";
import { Download, FileText, Mail, Linkedin } from "lucide-react";
import Reveal from "@/components/reveal";

export const metadata: Metadata = { title: "Resume", description: "Resume information and contact details for AL Emran." };

export default function ResumePage() {
  return <div className="page-shell section-shell">
    <Reveal><div className="page-kicker">RESUME / 07</div><h1 className="page-title">A clear view of<br /><span className="gradient-text">my experience.</span></h1><p className="page-lead">A concise overview of my current professional focus. The original CV file has not been uploaded to this project yet.</p></Reveal>
    <Reveal className="resume-card"><div className="resume-top"><div className="resume-icon"><FileText size={34} /></div><span className="resume-label">CV DOCUMENT</span></div><h2>AL Emran</h2><h3>Software Engineer & Automation Tools Developer</h3><p>Bangladesh · Remote / Worldwide</p><div className="resume-rule" /><div className="resume-summary"><span>PROFILE</span><p>Software developer interested in automation systems, custom application development, API integrations, and AI-assisted workflows. Also experienced in creative and productivity tools including video editing, Adobe Illustrator, Microsoft Excel, and writing.</p></div><div className="resume-summary"><span>CONTACT</span><p>imrankawsar85@gmail.com<br />+8801710708356<br />linkedin.com/in/emran-es</p></div><div className="resume-placeholder"><FileText size={19} /><div><strong>Original CV not attached</strong><p>Upload your verified CV PDF to <code>public/AL-Emran-CV.pdf</code> and add the download link when ready.</p></div></div><div className="resume-actions"><Link className="button button-primary" href="/contact"><Mail size={16} /> Request CV by email</Link><a className="button button-ghost" href="https://www.linkedin.com/in/emran-es" target="_blank" rel="noreferrer"><Linkedin size={16} /> LinkedIn profile</a></div></Reveal>
  </div>;
}
