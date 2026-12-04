import Link from "next/link";
import { ArrowUpRight, Workflow, PanelsTopLeft, Video } from "lucide-react";
import type { Project } from "@/lib/data";
import Reveal from "@/components/reveal";

export default function ProjectCard({ project, index }: { project: Project; index: number }) {
  const Icon = project.visual === "workflow" ? Workflow : project.visual === "browser" ? PanelsTopLeft : Video;
  return <Reveal delay={index * 80} className="project-card-wrap"><Link href={`/projects/${project.slug}`} className={`project-card project-card-${project.visual}`}>
    <div className="project-card-visual"><div className="project-visual-grid" /><div className="project-visual-icon"><Icon size={30} strokeWidth={1.4} /></div><span className="project-visual-tag">{project.visualLabel}</span><span className="project-visual-index">0{index + 1}</span></div>
    <div className="project-card-body"><span className="toolkit-label">{project.category}</span><h3>{project.title}</h3><p>{project.summary}</p><div className="project-card-bottom"><div className="mini-tags">{project.stack.slice(0, 3).map((x) => <span key={x}>{x}</span>)}</div><span className="round-arrow"><ArrowUpRight size={17} /></span></div></div>
  </Link></Reveal>;
}
