
"use client";

import { useState } from "react";

const navigation = ["About", "Experience", "Skills", "Projects", "Contact"];

const skillGroups = [
  {
    title: "Programming & Development",
    skills: ["Python", "SQL", "JavaScript", "TypeScript", "HTML", "CSS", "React", "Next.js"],
  },
  {
    title: "AI & Intelligent Automation",
    skills: ["Generative AI", "Prompt Engineering", "AI Agents", "Workflow Automation", "LLM Applications"],
  },
  {
    title: "Data & Business Analytics",
    skills: ["Advanced Excel", "SQL Analytics", "Data Analysis", "Dashboards", "Performance Reporting"],
  },
  {
    title: "Automation & Workflow Tools",
    skills: ["Tampermonkey", "Python Automation", "API Integration", "Process Optimization"],
  },
  {
    title: "Developer Tools & Deployment",
    skills: ["Git", "GitHub", "VS Code", "Node.js", "npm", "Cloudflare Pages"],
  },
  {
    title: "Data Platforms & Operations",
    skills: ["Amazon Redshift", "Amazon S3", "Apache Iceberg", "Last Mile Operations", "Middle Mile Analytics"],
  },
];

const projects = [
  {
    number: "01",
    title: "EU Middle Mile Analytics",
    category: "DATA ANALYTICS",
    status: "Project Experience",
    description:
      "Analytics work focused on transportation operations, operational performance, and identifying opportunities for process improvement.",
    problem:
      "Operational teams need clear visibility into transportation performance and process gaps.",
    approach:
      "Used data analysis and SQL-oriented problem solving to explore operational metrics and support informed decisions.",
    highlights: ["Operational analytics", "SQL-based analysis", "Performance insights"],
    tags: ["SQL", "Excel", "Amazon Redshift", "Analytics"],
  },
  {
    number: "02",
    title: "Salesforce Omni-Channel Tracker",
    category: "WORKFLOW AUTOMATION",
    status: "Working Prototype",
    description:
      "A browser-based tracking prototype designed to monitor case handling time and completed work in Salesforce.",
    problem:
      "Manually tracking case handling time and completed cases can make performance visibility difficult.",
    approach:
      "Developed a Tampermonkey and JavaScript prototype to detect case activity and track time spent on cases.",
    highlights: ["Case time tracking", "Completion tracking", "Live performance visibility"],
    tags: ["JavaScript", "Tampermonkey", "Salesforce", "Automation"],
  },
  {
    number: "03",
    title: "Auditor Self-Service Performance Portal",
    category: "OPERATIONS TECHNOLOGY",
    status: "Proof of Concept",
    description:
      "A portal concept for improving auditor access to case information, performance details, and operational reporting.",
    problem:
      "Finding individual case details and preparing performance reports can involve repetitive manual work.",
    approach:
      "Explored a self-service portal with date filters, case-level views, data exports, and refresh capabilities.",
    highlights: ["Case-level visibility", "Date-based filtering", "Reporting and exports"],
    tags: ["Python", "Salesforce", "Automation", "Reporting"],
  },
  {
    number: "04",
    title: "Last Mile Intelligent Automation",
    category: "AI & PROCESS AUTOMATION",
    status: "Concept",
    description:
      "An intelligent automation concept for streamlining driver disputes, auditor workflows, operational reporting, and resolution tracking.",
    problem:
      "Dispute handling and audit workflows can involve multiple manual steps and handoffs.",
    approach:
      "Designed an automation approach covering dispute intake, workflow coordination, resolution tracking, dashboards, and scorecard visibility.",
    highlights: ["Dispute workflow automation", "AI-assisted insights", "Operational dashboards"],
    tags: ["AI Agents", "Workflow Automation", "Analytics", "Last Mile"],
  },
  {
    number: "05",
    title: "Jarvis – Personal AI Assistant",
    category: "PERSONAL AI PROJECT",
    status: "Working Project",
    description:
      "A personal AI assistant project exploring persistent memory, task management, reminders, and backend services.",
    problem:
      "Personal tasks and useful information can become scattered across different tools and conversations.",
    approach:
      "Built a backend foundation using FastAPI and SQLite to support persistent memory, tasks, and reminders.",
    highlights: ["Persistent memory", "Task management", "Reminder functionality"],
    tags: ["Python", "FastAPI", "SQLite", "AI"],
  },
  {
    number: "06",
    title: "Quick Resolve & Case Workflow",
    category: "PROCESS IMPROVEMENT",
    status: "Workflow Initiative",
    description:
      "A workflow improvement initiative focused on simplifying repetitive case-handling activities and improving operational flow.",
    problem:
      "Repeated case-handling steps can add unnecessary effort to day-to-day operations.",
    approach:
      "Explored streamlined case workflows, quicker resolution steps, and opportunities for automation.",
    highlights: ["Workflow simplification", "Reduced repetitive steps", "Process improvement"],
    tags: ["Process Automation", "Operations", "JavaScript", "Workflow Design"],
  },
];

const experience = [
  {
    role: "Operations & Quality Analytics",
    company: "Amazon",
    period: "Professional Experience",
    description:
      "Experience across Last Mile operations, quality analytics, auditor performance, and operational process improvement.",
    points: [
      "Worked with operational and quality-related workflows in a transportation environment.",
      "Supported performance analysis and reporting to improve operational visibility.",
      "Explored automation opportunities across case handling, audits, and repetitive processes.",
      "Worked with data and internal analytics platforms to support operational problem solving.",
    ],
  },
  {
    role: "EU Middle Mile Analytics",
    company: "Amazon – Transportation Operations",
    period: "Project Experience",
    description:
      "Analytics experience focused on transportation operations and performance visibility.",
    points: [
      "Worked with transportation-related operational data.",
      "Applied analytical problem solving to understand operational performance.",
      "Explored opportunities to improve reporting and decision-making.",
    ],
  },
];

const aiTools = [
  "ChatGPT",
  "Claude",
  "Science Copilot",
  "Insight Crafter",
  "AI for Me",
  "Generative AI",
  "AI-assisted Development",
];

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="mb-12">
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-violet-400">
        {eyebrow}
      </p>
      <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 max-w-2xl leading-7 text-slate-400">
          {description}
        </p>
      )}
    </div>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main className="min-h-screen overflow-hidden bg-[#080a12] text-slate-200">
      <div className="pointer-events-none fixed inset-0 -z-0">
        <div className="absolute left-1/4 top-0 h-[500px] w-[500px] rounded-full bg-violet-700/10 blur-[150px]" />
        <div className="absolute right-0 top-[35%] h-[400px] w-[400px] rounded-full bg-blue-700/10 blur-[150px]" />
      </div>

      {/* NAVIGATION */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#080a12]/85 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-10">
          <a href="#home" className="text-lg font-bold tracking-tight text-white">
            Bhanu Prasad<span className="text-violet-400">.</span>
          </a>

          <div className="hidden items-center gap-8 md:flex">
            {navigation.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-sm text-slate-400 transition hover:text-white"
              >
                {item}
              </a>
            ))}
            <a
              href="mailto:chbhanuprasad1005@gmail.com"
              className="rounded-full border border-violet-400/40 px-5 py-2 text-sm font-medium text-violet-300 transition hover:bg-violet-500/10"
            >
              Contact Me
            </a>
          </div>

          <button
            className="text-sm text-white md:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
          >
            {menuOpen ? "Close" : "Menu"}
          </button>
        </nav>

        {menuOpen && (
          <div className="border-t border-white/10 px-6 py-4 md:hidden">
            {navigation.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={() => setMenuOpen(false)}
                className="block py-3 text-sm text-slate-300"
              >
                {item}
              </a>
            ))}
          </div>
        )}
      </header>

      {/* HERO */}
      <section
        id="home"
        className="relative mx-auto flex min-h-[85vh] max-w-7xl items-center px-6 py-24 lg:px-10"
      >
        <div className="max-w-4xl">
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-violet-400/20 bg-violet-400/5 px-4 py-2 text-sm text-violet-300">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            Operations Analytics · AI · Automation
          </div>

          <p className="mb-5 text-lg font-medium text-slate-400">
            Hello, I&apos;m Bhanu Prasad
          </p>

          <h1 className="text-5xl font-bold leading-[1.12] tracking-tight text-white sm:text-6xl lg:text-7xl">
            Building Intelligent
            <span className="block bg-gradient-to-r from-violet-400 via-blue-400 to-cyan-300 bg-clip-text text-transparent">
              Automation.
            </span>
            Engineering Better Operations.
          </h1>

          <p className="mt-8 max-w-2xl text-base leading-8 text-slate-400 sm:text-lg">
            I work at the intersection of operations, analytics, and
            technology. My focus is building practical automation solutions,
            using data to solve operational problems, and exploring how AI can
            make everyday workflows smarter.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="rounded-full bg-violet-500 px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-violet-400"
            >
              Explore My Work →
            </a>
            <a
              href="https://linkedin.com/in/bhanuprasadchakilam"
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-white/15 px-7 py-3.5 text-sm font-semibold text-white transition hover:border-violet-400/60 hover:bg-white/5"
            >
              Connect on LinkedIn ↗
            </a>
          </div>

          <div className="mt-16 grid max-w-2xl grid-cols-2 gap-6 border-t border-white/10 pt-8 sm:grid-cols-3">
            <div>
              <p className="text-2xl font-bold text-white">3+</p>
              <p className="mt-1 text-sm text-slate-500">Years of experience</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-white">6</p>
              <p className="mt-1 text-sm text-slate-500">Featured projects</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-white">AI + Data</p>
              <p className="mt-1 text-sm text-slate-500">Areas of focus</p>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="relative mx-auto max-w-7xl px-6 py-24 lg:px-10">
        <SectionHeading
          eyebrow="01 — About Me"
          title="Connecting operations with technology."
          description="I enjoy identifying operational challenges and exploring how analytics, software, and intelligent automation can make processes simpler and more effective."
        />

        <div className="grid gap-8 md:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-8">
            <h3 className="mb-4 text-xl font-semibold text-white">
              My approach
            </h3>
            <p className="leading-8 text-slate-400">
              My experience in transportation operations and quality analytics
              has helped me understand real-world operational challenges. I
              am building on that experience through software development,
              Python, SQL, and AI-driven automation.
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-8">
            <h3 className="mb-4 text-xl font-semibold text-white">
              What I&apos;m focused on
            </h3>
            <ul className="space-y-4 text-slate-400">
              {[
                "Automating repetitive operational workflows",
                "Building useful AI-powered applications",
                "Turning operational data into actionable insights",
                "Creating practical tools that improve productivity",
              ].map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="text-violet-400">✦</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section
        id="experience"
        className="relative border-y border-white/5 bg-white/[0.015] py-24"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <SectionHeading
            eyebrow="02 — Experience"
            title="Operations experience. Technology mindset."
            description="Professional and project experience across transportation operations, quality analytics, and process improvement."
          />

          <div className="space-y-6">
            {experience.map((item) => (
              <article
                key={item.role}
                className="rounded-2xl border border-white/10 bg-[#0c0f19] p-7 sm:p-9"
              >
                <div className="flex flex-col justify-between gap-3 sm:flex-row">
                  <div>
                    <p className="text-sm font-medium text-violet-400">
                      {item.company}
                    </p>
                    <h3 className="mt-2 text-xl font-semibold text-white">
                      {item.role}
                    </h3>
                  </div>
                  <span className="h-fit rounded-full border border-white/10 px-4 py-2 text-xs text-slate-400">
                    {item.period}
                  </span>
                </div>

                <p className="mt-5 leading-7 text-slate-400">
                  {item.description}
                </p>

                <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                  {item.points.map((point) => (
                    <li key={point} className="flex gap-3 text-sm leading-6 text-slate-400">
                      <span className="text-violet-400">→</span>
                      {point}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="relative mx-auto max-w-7xl px-6 py-24 lg:px-10">
        <SectionHeading
          eyebrow="03 — Skills"
          title="Tools I work with."
          description="A growing technical toolkit across programming, analytics, automation, AI, and deployment."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group) => (
            <div
              key={group.title}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition hover:border-violet-400/30"
            >
              <h3 className="mb-5 text-lg font-semibold text-white">
                {group.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-xs text-slate-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* AI ECOSYSTEM */}
      <section className="relative border-y border-white/5 bg-white/[0.015] py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <SectionHeading
            eyebrow="04 — AI Ecosystem"
            title="Exploring the possibilities of AI."
            description="AI tools and platforms I have explored as part of analytics, productivity, and intelligent automation workflows."
          />

          <div className="flex flex-wrap gap-3">
            {aiTools.map((tool) => (
              <span
                key={tool}
                className="rounded-xl border border-violet-400/20 bg-violet-400/[0.06] px-5 py-3 text-sm text-violet-200"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="relative mx-auto max-w-7xl px-6 py-24 lg:px-10">
        <SectionHeading
          eyebrow="05 — Projects"
          title="Ideas turned into practical solutions."
          description="A selection of analytics work, automation prototypes, workflow initiatives, and personal technology projects."
        />

        <div className="grid gap-6 lg:grid-cols-2">
          {projects.map((project) => (
            <article
              key={project.number}
              className="group flex flex-col rounded-2xl border border-white/10 bg-[#0c0f19] p-7 transition duration-300 hover:-translate-y-1 hover:border-violet-400/40 sm:p-8"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="text-sm font-semibold tracking-widest text-violet-400">
                  {project.number} / {project.category}
                </span>
                <span className="rounded-full border border-white/10 px-3 py-1.5 text-[11px] text-slate-400">
                  {project.status}
                </span>
              </div>

              <h3 className="mt-6 text-2xl font-semibold text-white transition group-hover:text-violet-300">
                {project.title}
              </h3>

              <p className="mt-4 leading-7 text-slate-400">
                {project.description}
              </p>

              <div className="mt-7 space-y-5">
                <div>
                  <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-300">
                    Challenge
                  </p>
                  <p className="text-sm leading-6 text-slate-500">
                    {project.problem}
                  </p>
                </div>

                <div>
                  <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-300">
                    Approach
                  </p>
                  <p className="text-sm leading-6 text-slate-500">
                    {project.approach}
                  </p>
                </div>

                <div>
                  <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-300">
                    Key focus areas
                  </p>
                  <ul className="grid gap-2 sm:grid-cols-2">
                    {project.highlights.map((highlight) => (
                      <li key={highlight} className="flex gap-2 text-sm text-slate-400">
                        <span className="text-violet-400">✦</span>
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-auto flex flex-wrap gap-2 pt-7">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md bg-white/[0.05] px-3 py-1.5 text-xs text-slate-400"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section
        id="contact"
        className="relative border-t border-white/10 bg-gradient-to-b from-violet-500/[0.06] to-transparent py-28"
      >
        <div className="mx-auto max-w-4xl px-6 text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-violet-400">
            06 — Contact
          </p>

          <h2 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Let&apos;s build something
            <span className="block text-violet-400">meaningful.</span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl leading-8 text-slate-400">
            Interested in automation, AI applications, analytics, or
            technology-driven operations? I&apos;d be happy to connect and
            explore opportunities.
          </p>

          <a
            href="mailto:chbhanuprasad1005@gmail.com"
            className="mt-9 inline-flex rounded-full bg-violet-500 px-8 py-4 text-sm font-semibold text-white transition hover:bg-violet-400"
          >
            Get in Touch →
          </a>

          <div className="mt-12 flex flex-wrap justify-center gap-6 text-sm text-slate-400">
            <a
              href="mailto:chbhanuprasad1005@gmail.com"
              className="transition hover:text-white"
            >
              Email
            </a>
            <a
              href="https://linkedin.com/in/bhanuprasadchakilam"
              target="_blank"
              rel="noreferrer"
              className="transition hover:text-white"
            >
              LinkedIn ↗
            </a>
            <a
              href="https://github.com/chbhanu1005"
              target="_blank"
              rel="noreferrer"
              className="transition hover:text-white"
            >
              GitHub ↗
            </a>
          </div>

          <p className="mt-6 text-sm text-slate-500">
            Hyderabad, India
          </p>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 px-6 py-7">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 text-center text-xs text-slate-500 sm:flex-row">
          <p>© 2026 Bhanu Prasad Chakilam. All rights reserved.</p>
          <p>Building Intelligent Automation. Engineering Better Operations.</p>
        </div>
      </footer>
    </main>
  );
}
