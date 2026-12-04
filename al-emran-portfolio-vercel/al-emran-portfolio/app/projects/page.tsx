import type { Metadata } from "next";
import Reveal from "@/components/reveal";
import ProjectCard from "@/components/project-card";
import { projects } from "@/lib/data";

export const metadata: Metadata = { title: "Projects", description: "Selected automation, browser research, and content workflow projects by AL Emran." };

export default function ProjectsPage() {
  return <div className="page-shell section-shell">
    <Reveal><div className="page-kicker">PROJECTS / 03</div><h1 className="page-title">Ideas made <span className="gradient-text">tangible.</span></h1><p className="page-lead">A selection of personal and project-based work exploring automation, integrations, and practical software experiences.</p></Reveal>
    <div className="project-grid project-grid-page">{projects.map((project, index) => <ProjectCard key={project.slug} project={project} index={index} />)}</div>
    <Reveal className="project-disclaimer"><strong>Project transparency</strong><p>Descriptions are based on the information currently available. Technical stacks, screenshots, outcomes, and public demonstrations should be added only when they can be verified.</p></Reveal>
  </div>;
}
