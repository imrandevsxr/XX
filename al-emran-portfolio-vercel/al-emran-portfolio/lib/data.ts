export type Project = {
  slug: string;
  number: string;
  title: string;
  category: string;
  summary: string;
  overview: string;
  features: string[];
  notes: string;
  stack: string[];
  visual: "automation" | "browser" | "workflow";
  visualLabel: string;
};

export const projects: Project[] = [
  {
    slug: "meta-workflow-automation",
    number: "01",
    title: "Meta Workflow Automation",
    category: "Automation Engineering",
    summary: "An automation-focused project exploring workflow orchestration, email processing, interface interaction, and task handling.",
    overview: "A custom automation project built to explore how repetitive steps can be organized into a controlled workflow. The public-facing description focuses on general automation engineering and authorized testing rather than account creation or platform restriction circumvention.",
    features: ["Workflow orchestration", "Email processing concepts", "Interface element detection", "Task sequencing", "Event and error handling", "Process monitoring"],
    notes: "The original project included automated interactions and email/code handling. This portfolio intentionally avoids promoting mass account creation or bypassing platform safeguards. Add a verified technical stack, screenshots, and a safe demonstration before publishing a public case study.",
    stack: ["Automation", "Workflow design", "Email processing", "UI interaction"],
    visual: "automation",
    visualLabel: "WORKFLOW ENGINE",
  },
  {
    slug: "browser-visual-recognition-research",
    number: "02",
    title: "Browser Visual Recognition Research",
    category: "Browser Extension / Research",
    summary: "A browser-based research project exploring visual recognition and automated interaction in controlled testing environments.",
    overview: "An experimental browser extension concept focused on understanding page elements, visual recognition, and browser automation in controlled environments where testing is authorized.",
    features: ["Browser extension structure", "Visual recognition concepts", "Automation research", "Extension interface design", "Testing and debugging"],
    notes: "This project is presented as authorized research only. It does not offer CAPTCHA bypassing or evasion of website security controls. Add screenshots and a clear description of the permitted test environment before publishing more technical detail.",
    stack: ["Browser extensions", "Visual recognition", "JavaScript", "Testing"],
    visual: "browser",
    visualLabel: "BROWSER RESEARCH",
  },
  {
    slug: "social-video-publishing-workflow",
    number: "03",
    title: "Social Video Publishing Workflow",
    category: "Content Automation / API Integration",
    summary: "A centralized workflow concept for organizing video assets, drafting metadata with AI, scheduling, and publishing through authorized platform APIs.",
    overview: "A content distribution workflow designed around cloud-stored video assets, AI-assisted metadata drafting, scheduling, and publication monitoring. The goal is to make a multi-step publishing process easier to manage from one place.",
    features: ["Google Drive asset organization", "Scheduled publishing workflow", "AI-assisted title and description drafts", "Video content organization", "Supported social platform API integration", "Publication status monitoring", "Error handling and logs"],
    notes: "The project description is based on the supplied overview. The claim of managing 100+ accounts simultaneously should only be added to the public case study when supported by a demonstrable, authorized implementation. Use official APIs, platform limits, and secure account authorization.",
    stack: ["Google Drive", "AI-assisted metadata", "Scheduling", "Social APIs"],
    visual: "workflow",
    visualLabel: "CONTENT PIPELINE",
  },
];

export const skillGroups = [
  {
    title: "Programming languages",
    description: "Languages and web foundations explored through learning and development.",
    items: ["Python", "JavaScript", "TypeScript", "C", "C++", "Java", "PHP", "Kotlin", "Dart", "HTML5", "CSS3", "SQL"],
  },
  {
    title: "Frameworks & platforms",
    description: "Frameworks, application platforms, and development tools.",
    items: ["React", "Next.js", "Node.js", "Express.js", "Flask", "Django", "FastAPI", "Tailwind CSS", "Bootstrap", "Electron", "PyQt", "Android Studio", "Firebase"],
  },
  {
    title: "Databases",
    description: "Relational, document, local, and hosted data technologies.",
    items: ["PostgreSQL", "MySQL", "MongoDB", "SQLite", "Firebase", "Supabase", "Redis"],
  },
  {
    title: "Development & creative areas",
    description: "Areas of practical interest across software and digital content.",
    items: ["Automation tools", "Web applications", "Desktop software", "Android applications", "Bots", "AI-powered tools", "API integrations", "Browser extensions", "Workflow automation", "Microsoft Excel", "Adobe Illustrator", "Video editing", "Writing", "Content creation"],
  },
];
