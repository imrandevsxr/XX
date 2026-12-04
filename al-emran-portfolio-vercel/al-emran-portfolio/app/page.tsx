import Link from "next/link";
import {
  ArrowDownRight,
  ArrowUpRight,
  Code2,
  Cpu,
  Layers3,
  Workflow,
  Sparkles,
  Terminal,
  Braces,
} from "lucide-react";
import Reveal from "@/components/reveal";
import ProjectCard from "@/components/project-card";
import { projects, skillGroups } from "@/lib/data";

export default function HomePage() {
  return (
    <>
      <section className="hero section-shell">
        <div className="hero-grid" aria-hidden="true" />
        <div className="hero-orb hero-orb-one" aria-hidden="true" />
        <div className="hero-orb hero-orb-two" aria-hidden="true" />
        <div className="hero-content">
          <Reveal>
            <div className="eyebrow"><span className="status-dot" /> SOFTWARE ENGINEER · BANGLADESH</div>
          </Reveal>
          <Reveal delay={90}>
            <h1 className="hero-title">Building ideas into <span className="gradient-text">intelligent</span> digital solutions.</h1>
          </Reveal>
          <Reveal delay={170}>
            <p className="hero-lead">Hi, I’m <strong>AL Emran</strong> — a software developer interested in automation, application development, and turning complex workflows into useful tools.</p>
          </Reveal>
          <Reveal delay={240}>
            <div className="hero-actions">
              <Link className="button button-primary" href="/projects">Explore my work <ArrowUpRight size={17} /></Link>
              <Link className="button button-ghost" href="/contact">Let’s connect <ArrowUpRight size={17} /></Link>
            </div>
          </Reveal>
          <Reveal delay={310}>
            <div className="hero-meta">
              <span><span className="meta-line" /> Independent & project-based work</span>
              <span>Remote · Worldwide</span>
            </div>
          </Reveal>
        </div>
        <Reveal delay={180} className="hero-art-wrap">
          <div className="hero-art" aria-label="Abstract illustrated technology emblem">
            <div className="art-ring art-ring-a" />
            <div className="art-ring art-ring-b" />
            <div className="art-core">
              <span className="core-mark">AE</span>
              <span className="core-caption">DIGITAL<br />CRAFT</span>
            </div>
            <div className="floating-chip chip-one"><Code2 size={17} /><span>CODE</span></div>
            <div className="floating-chip chip-two"><Workflow size={17} /><span>AUTOMATE</span></div>
            <div className="floating-chip chip-three"><Cpu size={17} /><span>CREATE</span></div>
            <div className="art-cross cross-one">+</div>
            <div className="art-cross cross-two">+</div>
          </div>
          <div className="art-note"><span className="note-pulse" /> CURIOUS BY NATURE. BUILT TO EXPLORE.</div>
        </Reveal>
        <a className="scroll-cue" href="#focus"><span>SCROLL TO EXPLORE</span><ArrowDownRight size={16} /></a>
      </section>

      <section className="ticker" aria-label="Professional interests">
        <div className="ticker-track">
          {Array.from({ length: 2 }).map((_, i) => (
            <div className="ticker-group" key={i}>
              {["SOFTWARE ENGINEERING", "AUTOMATION DEVELOPMENT", "AI-ASSISTED WORKFLOWS", "APPLICATION DEVELOPMENT", "CREATIVE TECHNOLOGY"].map((item) => <span key={item}>{item}<i>✳</i></span>)}
            </div>
          ))}
        </div>
      </section>

      <section className="section section-shell" id="focus">
        <Reveal><div className="section-heading"><div><div className="eyebrow">01 / WHAT I FOCUS ON</div><h2>Curiosity turned into <span className="gradient-text">capability.</span></h2></div><p className="section-intro">I enjoy learning how systems work, finding opportunities to simplify tasks, and building digital experiences with a clear purpose.</p></div></Reveal>
        <div className="focus-grid">
          {[
            { icon: Workflow, number: "01", title: "Automation systems", text: "Designing tools and workflows that reduce repetitive work and connect useful services." },
            { icon: Layers3, number: "02", title: "Application development", text: "Exploring web, desktop, and mobile applications with a focus on usability and maintainability." },
            { icon: Sparkles, number: "03", title: "AI-assisted building", text: "Using AI tools to support research, prototyping, debugging, and development workflows." },
          ].map((item, index) => <Reveal delay={index * 90} key={item.number}><article className="focus-card"><div className="card-top"><span className="icon-box"><item.icon size={20} /></span><span className="card-number">{item.number}</span></div><h3>{item.title}</h3><p>{item.text}</p><span className="card-arrow"><ArrowUpRight size={17} /></span></article></Reveal>)}
        </div>
      </section>

      <section className="section section-shell section-projects">
        <Reveal><div className="section-heading"><div><div className="eyebrow">02 / SELECTED WORK</div><h2>Projects with a <span className="gradient-text">purpose.</span></h2></div><Link className="text-link" href="/projects">View all projects <ArrowUpRight size={16} /></Link></div></Reveal>
        <div className="project-grid">
          {projects.slice(0, 3).map((project, index) => <ProjectCard key={project.slug} project={project} index={index} />)}
        </div>
      </section>

      <section className="section section-shell">
        <Reveal><div className="section-heading"><div><div className="eyebrow">03 / TOOLKIT</div><h2>Technologies I <span className="gradient-text">explore.</span></h2></div><Link className="text-link" href="/skills">Explore skills <ArrowUpRight size={16} /></Link></div></Reveal>
        <div className="toolkit-panel">
          <div className="toolkit-aside"><Terminal size={25} /><span>MY TOOLKIT</span><p>A broad, evolving set of technologies across programming, frameworks, databases, and creative tools.</p></div>
          <div className="toolkit-groups">{skillGroups.slice(0, 3).map((group) => <div className="toolkit-group" key={group.title}><span className="toolkit-label">{group.title}</span><div className="skill-pills">{group.items.slice(0, 7).map((skill) => <span className="skill-pill" key={skill}>{skill}</span>)}</div></div>)}</div>
        </div>
      </section>

      <section className="cta-section section-shell">
        <Reveal className="cta-card"><div className="cta-glow" /><div className="eyebrow">HAVE AN IDEA?</div><h2>Let’s build something <span className="gradient-text">meaningful.</span></h2><p>I’m interested in thoughtful projects, challenging problems, and opportunities to keep learning.</p><Link className="button button-primary" href="/contact">Start a conversation <ArrowUpRight size={17} /></Link><Braces className="cta-decoration" size={118} /></Reveal>
      </section>
    </>
  );
}
