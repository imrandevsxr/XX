import type { Metadata } from "next";
import { Compass, Lightbulb, PenTool, Video, Globe2, BookOpen, Sparkles } from "lucide-react";
import Reveal from "@/components/reveal";

export const metadata: Metadata = { title: "About", description: "Learn more about AL Emran's interests, development journey, and approach to building software." };

const interests = [
  { icon: Video, title: "Video editing", text: "An interest in shaping visual stories and editing digital content." },
  { icon: PenTool, title: "Illustration & design", text: "Experience exploring visual communication with Adobe Illustrator." },
  { icon: BookOpen, title: "Writing & content", text: "Writing, documentation, and earlier YouTube content creation." },
  { icon: Sparkles, title: "AI exploration", text: "Using AI tools to support ideas, research, and software development." },
];

export default function AboutPage() {
  return <div className="page-shell section-shell">
    <Reveal><div className="page-kicker">ABOUT / 01</div><h1 className="page-title">Curious by nature.<br /><span className="gradient-text">Driven by technology.</span></h1><p className="page-lead">I’m AL Emran, a software developer from Bangladesh with an interest in automation, custom applications, and the possibilities of emerging technology.</p></Reveal>
    <div className="about-feature">
      <Reveal className="about-monogram"><div className="monogram-orbit" /><span>AE</span><small>AL EMRAN · DEVELOPER</small></Reveal>
      <Reveal delay={100} className="about-copy"><div className="eyebrow">A LITTLE ABOUT ME</div><h2>I like understanding how things work — then finding a better way to make them work.</h2><p>My development journey has been shaped by self-directed learning, experimentation, and building projects that solve practical problems. I enjoy exploring different technologies, connecting systems, and turning an idea into something people can use.</p><p>I also bring creative interests into my work, including video editing, visual design, writing, and content creation. I believe curiosity across different fields can lead to better ideas and more thoughtful digital experiences.</p></Reveal>
    </div>
    <section className="section">
      <Reveal><div className="section-heading"><div><div className="eyebrow">MY JOURNEY</div><h2>Learning by <span className="gradient-text">building.</span></h2></div><p className="section-intro">A self-directed path shaped by exploration and hands-on projects, rather than a list of invented milestones.</p></div></Reveal>
      <div className="timeline">
        {[
          ["01", "Explore the foundations", "Learning programming concepts and exploring languages, tools, and development environments."],
          ["02", "Build practical tools", "Creating personal software projects, automation experiments, and custom utilities."],
          ["03", "Work with real requests", "Taking on independent and project-based work for individuals and clients."],
          ["04", "Keep expanding", "Exploring AI-assisted workflows, new frameworks, and better ways to design and deliver software."],
        ].map(([n, title, text], i) => <Reveal delay={i * 70} key={n} className="timeline-item"><span className="timeline-number">{n}</span><div><h3>{title}</h3><p>{text}</p></div></Reveal>)}
      </div>
    </section>
    <section className="section">
      <Reveal><div className="eyebrow">BEYOND CODING</div><h2 className="section-title">A creative side to <span className="gradient-text">technology.</span></h2></Reveal>
      <div className="interest-grid">{interests.map((item, i) => <Reveal delay={i * 70} className="interest-card" key={item.title}><item.icon size={22} /><h3>{item.title}</h3><p>{item.text}</p></Reveal>)}</div>
    </section>
    <section className="travel-panel">
      <Reveal><div className="travel-art"><Globe2 size={100} strokeWidth={0.8} /><span className="orbit-dot" /></div><div><div className="eyebrow">BEYOND THE SCREEN</div><h2>The world is my <span className="gradient-text">next classroom.</span></h2><p>One of my biggest personal ambitions is to travel, experience different cultures, and see more of the world. I see exploration as another way to stay curious, open-minded, and inspired.</p></div></Reveal>
    </section>
  </div>;
}
