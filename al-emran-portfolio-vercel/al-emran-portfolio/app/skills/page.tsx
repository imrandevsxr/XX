import type { Metadata } from "next";
import { Code2, Database, Layers3, Wrench } from "lucide-react";
import Reveal from "@/components/reveal";
import { skillGroups } from "@/lib/data";

export const metadata: Metadata = { title: "Skills", description: "Programming languages, frameworks, databases, and development areas explored by AL Emran." };

const icons = [Code2, Layers3, Database, Wrench];

export default function SkillsPage() {
  return <div className="page-shell section-shell">
    <Reveal><div className="page-kicker">SKILLS / 02</div><h1 className="page-title">A toolkit built<br />through <span className="gradient-text">exploration.</span></h1><p className="page-lead">A broad collection of technologies and creative tools I have explored through learning and hands-on development. Proficiency varies by technology.</p></Reveal>
    <div className="skills-lab"><div className="lab-top"><span className="lab-indicator" /> TECHNICAL TOOLKIT <span className="lab-code">AE / SKILLS_001</span></div>
      <div className="skills-grid">{skillGroups.map((group, i) => { const Icon = icons[i] ?? Wrench; return <Reveal delay={i * 80} className="skill-category" key={group.title}><div className="skill-category-head"><span className="icon-box"><Icon size={20} /></span><span className="card-number">0{i + 1}</span></div><h2>{group.title}</h2><p>{group.description}</p><div className="skill-pills">{group.items.map((item) => <span className="skill-pill" key={item}>{item}</span>)}</div></Reveal>; })}</div>
    </div>
    <Reveal className="skills-note"><span className="note-symbol">i</span><p>These are technologies and tools I have explored or worked with. This list is not a claim of equal proficiency in every item; I continue to strengthen my practical experience through projects.</p></Reveal>
  </div>;
}
