import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from "lucide-react";
import Reveal from "@/components/reveal";
import { projects } from "@/lib/data";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  return { title: project?.title ?? "Project", description: project?.summary ?? "Project case study by AL Emran." };
}

export default async function ProjectDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();

  return <div className="page-shell section-shell">
    <Link href="/projects" className="back-link"><ArrowLeft size={16} /> All projects</Link>
    <Reveal><div className="page-kicker">CASE STUDY / {project.number}</div><div className="detail-category">{project.category}</div><h1 className="page-title detail-title">{project.title}<span className="gradient-text">.</span></h1><p className="page-lead">{project.summary}</p></Reveal>
    <Reveal className={`project-visual project-visual-${project.visual}`}><div className="visual-grid" /><div className="visual-window"><div className="window-bar"><i /><i /><i /><span>{project.visualLabel}</span></div><div className="window-content">{project.visual === "workflow" ? <div className="workflow-demo">{["DRIVE", "PROCESS", "AI METADATA", "SCHEDULE", "PUBLISH"].map((x, i) => <div className="workflow-step" key={x}><span>0{i + 1}</span><strong>{x}</strong></div>)}</div> : project.visual === "browser" ? <div className="browser-demo"><div className="browser-sidebar" /><div className="browser-main"><div className="browser-line wide" /><div className="browser-line" /><div className="browser-boxes"><i /><i /><i /></div><div className="browser-line wide" /></div></div> : <div className="automation-demo"><div className="automation-node"><span>01</span><strong>INPUT</strong></div><div className="automation-connector" /><div className="automation-node active"><span>02</span><strong>WORKFLOW</strong></div><div className="automation-connector" /><div className="automation-node"><span>03</span><strong>OUTPUT</strong></div></div>}</div></div></Reveal>
    <div className="detail-layout">
      <div className="detail-main">
        <section className="detail-section"><div className="eyebrow">OVERVIEW</div><h2>What it is</h2><p>{project.overview}</p></section>
        <section className="detail-section"><div className="eyebrow">CAPABILITIES</div><h2>Areas explored</h2><ul className="feature-list">{project.features.map((feature) => <li key={feature}><CheckCircle2 size={17} />{feature}</li>)}</ul></section>
        <section className="detail-section"><div className="eyebrow">DEVELOPMENT NOTES</div><h2>Built with intention</h2><p>{project.notes}</p><p className="muted-copy">Detailed architecture, verified results, and public demo links can be added when project evidence is available.</p></section>
      </div>
      <aside className="detail-sidebar"><div className="sidebar-card"><span className="toolkit-label">PROJECT TYPE</span><strong>{project.category}</strong><span className="toolkit-label">TECHNOLOGIES</span><div className="skill-pills">{project.stack.map((item) => <span className="skill-pill" key={item}>{item}</span>)}</div><span className="toolkit-label">AVAILABILITY</span><strong className="muted-copy">Private / demo not supplied</strong><Link className="button button-primary button-full" href="/contact">Discuss a project <ArrowUpRight size={16} /></Link></div></aside>
    </div>
    <div className="detail-next"><span>HAVE A SIMILAR CHALLENGE?</span><Link href="/contact">Let’s talk <ArrowUpRight size={17} /></Link></div>
  </div>;
}
