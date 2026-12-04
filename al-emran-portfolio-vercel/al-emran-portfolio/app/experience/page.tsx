import type { Metadata } from "next";
import { BriefcaseBusiness, Code2, Lightbulb, Sparkles } from "lucide-react";
import Reveal from "@/components/reveal";

export const metadata: Metadata = { title: "Experience", description: "Independent software development and project-based experience of AL Emran." };

const items = [
  { icon: Code2, title: "Independent software development", type: "PERSONAL PROJECTS", text: "Developing personal software projects, experimenting with automation workflows, and building custom utilities to explore practical solutions." },
  { icon: BriefcaseBusiness, title: "Freelance & project-based work", type: "INDEPENDENT ENGAGEMENTS", text: "Taking on requests from individuals and online communities, discussing requirements, and creating software tools for specific needs." },
  { icon: Lightbulb, title: "Software tool development", type: "HANDS-ON DEVELOPMENT", text: "Exploring the design, implementation, testing, debugging, and refinement of custom applications and automation tools." },
  { icon: Sparkles, title: "AI-assisted development", type: "CONTINUOUS LEARNING", text: "Using AI tools to support research, code exploration, prototyping, troubleshooting, and development productivity." },
];

export default function ExperiencePage() {
  return <div className="page-shell section-shell">
    <Reveal><div className="page-kicker">EXPERIENCE / 04</div><h1 className="page-title">Experience through<br /><span className="gradient-text">making things.</span></h1><p className="page-lead">My background is built around independent learning, personal projects, and project-based software work.</p></Reveal>
    <div className="experience-list">{items.map((item, i) => <Reveal delay={i * 80} className="experience-item" key={item.title}><div className="experience-icon"><item.icon size={21} /></div><div className="experience-content"><span className="toolkit-label">{item.type}</span><h2>{item.title}</h2><p>{item.text}</p></div><span className="experience-index">0{i + 1}</span></Reveal>)}</div>
    <Reveal className="experience-footnote"><p><strong>About dates and employers:</strong> Specific employment dates, company names, client identities, and formal job titles have not been supplied, so they are intentionally not invented here.</p></Reveal>
  </div>;
}
