import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Workflow, AppWindow, Monitor, Cable, Bot, Puzzle, Database, WandSparkles } from "lucide-react";
import Reveal from "@/components/reveal";

export const metadata: Metadata = { title: "Services", description: "Software development and automation areas AL Emran is interested in working on." };

const services = [
  { icon: Workflow, title: "Workflow automation", text: "Tools and integrations to simplify repetitive, well-defined business workflows." },
  { icon: AppWindow, title: "Web applications", text: "Responsive web experiences with clear interfaces and maintainable application structure." },
  { icon: Monitor, title: "Desktop software", text: "Custom desktop utilities and productivity-focused software concepts." },
  { icon: Cable, title: "API integrations", text: "Connecting supported services and APIs to move information between systems." },
  { icon: Bot, title: "Bots & utilities", text: "Task-focused bots and small utilities for legitimate, authorized use cases." },
  { icon: Puzzle, title: "Browser extensions", text: "Browser-based tools that improve supported workflows and user productivity." },
  { icon: Database, title: "Data workflows", text: "Organizing data, connecting storage, and building useful processing flows." },
  { icon: WandSparkles, title: "AI-assisted tools", text: "Exploring practical AI features such as metadata drafting, summarization, and assisted workflows." },
];

export default function ServicesPage() {
  return <div className="page-shell section-shell">
    <Reveal><div className="page-kicker">SERVICES / 05</div><h1 className="page-title">Useful software.<br /><span className="gradient-text">Thoughtful execution.</span></h1><p className="page-lead">Areas I’m interested in building across software, automation, and digital productivity. Scope and feasibility are discussed for each project.</p></Reveal>
    <div className="services-grid">{services.map((service, i) => <Reveal delay={i * 45} className="service-card" key={service.title}><span className="icon-box"><service.icon size={21} /></span><span className="card-number">0{i + 1}</span><h2>{service.title}</h2><p>{service.text}</p></Reveal>)}</div>
    <Reveal className="services-cta"><div><div className="eyebrow">HAVE A REQUIREMENT?</div><h2>Let’s discuss what you need to build.</h2></div><Link href="/contact" className="button button-primary">Contact me <ArrowUpRight size={16} /></Link></Reveal>
  </div>;
}
