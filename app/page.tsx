
"use client";

import { useState } from "react";

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navigation = ["About", "Experience", "Skills", "Projects", "Contact"];

  return (
    <main className="min-h-screen bg-[#09090f] text-white selection:bg-purple-500/40">
      {/* Navigation */}
      <nav className="fixed top-0 z-50 w-full border-b border-white/10 bg-[#09090f]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <a href="#" className="text-xl font-bold tracking-tight">
            Bhanu Prasad Chakilam<span className="text-purple-400">.</span>
          </a>

          <div className="hidden items-center gap-8 md:flex">
            {navigation.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-sm text-gray-400 transition hover:text-white"
              >
                {item}
              </a>
            ))}
          </div>

          <a
            href="mailto:chbhanuprasad1005@gmail.com"
            className="hidden rounded-full border border-purple-400/50 px-5 py-2 text-sm transition hover:bg-purple-500 md:block"
          >
            Let's Connect ↗
          </a>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-2xl md:hidden"
            aria-label="Toggle navigation"
          >
            {menuOpen ? "×" : "☰"}
          </button>
        </div>

        {menuOpen && (
          <div className="flex flex-col gap-5 border-t border-white/10 px-6 py-6 md:hidden">
            {navigation.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={() => setMenuOpen(false)}
                className="text-gray-300"
              >
                {item}
              </a>
            ))}
          </div>
        )}
      </nav>

      {/* Hero */}
      <section className="relative flex min-h-screen items-center overflow-hidden px-6 pt-24">
        <div className="absolute -left-40 top-32 h-96 w-96 rounded-full bg-purple-700/20 blur-[130px]" />
        <div className="absolute -right-40 bottom-10 h-96 w-96 rounded-full bg-blue-700/20 blur-[130px]" />

        <div className="relative mx-auto w-full max-w-7xl py-24">
          <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-4 py-2">
            <span className="h-2 w-2 animate-pulse rounded-full bg-green-400" />
            <span className="text-xs tracking-wide text-gray-300">
              OPEN TO EXCITING OPPORTUNITIES
            </span>
          </div>

          <p className="mb-5 text-sm font-medium uppercase tracking-[0.35em] text-purple-400">
            AI AUTOMATION · ANALYTICS · OPERATIONS
          </p>

          <h1 className="max-w-5xl text-5xl font-bold leading-tight tracking-tight sm:text-6xl md:text-8xl">
            Building Intelligent
            <span className="block bg-gradient-to-r from-purple-400 via-blue-400 to-cyan-300 bg-clip-text text-transparent">
              Automation.
            </span>
            Engineering Better Operations.
          </h1>

          <p className="mt-8 max-w-2xl text-lg leading-8 text-gray-400">
            I'm Bhanu Prasad Chakilam. I work at the intersection of
            operational excellence, business analytics and intelligent
            automation — transforming complex workflows into smarter
            solutions.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="rounded-full bg-purple-600 px-8 py-4 font-semibold transition hover:bg-purple-500"
            >
              Explore My Work ↗
            </a>
            <a
              href="#contact"
              className="rounded-full border border-white/20 px-8 py-4 font-semibold transition hover:bg-white/10"
            >
              Contact Me
            </a>
          </div>

          <div className="mt-20 grid max-w-3xl grid-cols-2 gap-8 border-t border-white/10 pt-8 sm:grid-cols-3">
            <div>
              <p className="text-3xl font-bold">3+</p>
              <p className="mt-2 text-sm text-gray-500">Years of Experience</p>
            </div>
            <div>
              <p className="text-3xl font-bold">AI +</p>
              <p className="mt-2 text-sm text-gray-500">Automation Focus</p>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <p className="text-3xl font-bold">End-to-End</p>
              <p className="mt-2 text-sm text-gray-500">Operations Thinking</p>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="mx-auto max-w-7xl px-6 py-28">
        <p className="mb-4 text-sm uppercase tracking-[0.3em] text-purple-400">
          01 / ABOUT ME
        </p>
        <h2 className="max-w-3xl text-4xl font-bold leading-tight md:text-6xl">
          Turning operational challenges into intelligent solutions.
        </h2>
        <p className="mt-8 max-w-3xl text-lg leading-8 text-gray-400">
          My professional journey combines logistics operations, quality
          analytics, process improvement and technology. I enjoy identifying
          inefficiencies, building automation solutions and creating
          data-driven workflows that make operations more effective.
        </p>
      </section>

      {/* Experience */}
      <section id="experience" className="border-y border-white/10 bg-white/[0.02] px-6 py-28">
        <div className="mx-auto max-w-7xl">
          <p className="mb-4 text-sm uppercase tracking-[0.3em] text-purple-400">
            02 / EXPERIENCE
          </p>
          <h2 className="mb-12 text-4xl font-bold md:text-6xl">
            Where I've worked.
          </h2>
          <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-8 md:p-12">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h3 className="text-2xl font-bold">Amazon</h3>
                <p className="mt-2 text-gray-400">
                  Last Mile Operations & Quality Analytics
                </p>
              </div>
              <span className="rounded-full border border-purple-400/30 px-4 py-2 text-sm text-purple-300">
                3+ Years
              </span>
            </div>
            <p className="mt-8 max-w-3xl leading-8 text-gray-400">
              Working across logistics operations, quality processes,
              performance analysis, reporting and workflow improvement.
              Exploring automation and AI-driven approaches to simplify
              operational processes.
            </p>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="mx-auto max-w-7xl px-6 py-28">
        <p className="mb-4 text-sm uppercase tracking-[0.3em] text-purple-400">
          03 / SKILLS
        </p>
        <h2 className="mb-12 text-4xl font-bold md:text-6xl">
          My technical toolkit.
        </h2>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { title: "Data & Analytics", skills: "SQL · Excel · Dashboards · Reporting" },
            { title: "Programming", skills: "Python · JavaScript · TypeScript" },
            { title: "AI & Automation", skills: "LLMs · Prompt Engineering · AI Workflows" },
            { title: "Web Development", skills: "React · Next.js · Tailwind CSS" },
            { title: "Tools & Platforms", skills: "Git · GitHub · VS Code · Salesforce" },
            { title: "Operations", skills: "Last Mile · Quality Analytics · Process Improvement" },
          ].map((group) => (
            <div
              key={group.title}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-7 transition hover:-translate-y-1 hover:border-purple-400/40"
            >
              <h3 className="mb-4 text-xl font-semibold">{group.title}</h3>
              <p className="leading-7 text-gray-400">{group.skills}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="border-y border-white/10 bg-white/[0.02] px-6 py-28">
        <div className="mx-auto max-w-7xl">
          <p className="mb-4 text-sm uppercase tracking-[0.3em] text-purple-400">
            04 / SELECTED WORK
          </p>
          <h2 className="mb-12 text-4xl font-bold md:text-6xl">
            Projects & experiments.
          </h2>

          <div className="grid gap-6 md:grid-cols-2">
            {[
              {
                number: "01",
                title: "EU Middle Mile Analytics",
                description: "Logistics analytics and operational performance insights across middle-mile processes.",
                tags: "SQL · Analytics · Operations",
              },
              {
                number: "02",
                title: "Salesforce Omni-Channel Tracker",
                description: "A workflow-tracking prototype designed to measure case handling and completion time.",
                tags: "JavaScript · Tampermonkey · Salesforce",
              },
              {
                number: "03",
                title: "Jarvis AI Assistant",
                description: "A personal AI assistant project exploring persistent memory, tasks and automation.",
                tags: "Python · FastAPI · SQLite",
              },
              {
                number: "04",
                title: "AI Operational Automation",
                description: "Exploring agentic AI workflows for operational processes, dispute handling and reporting.",
                tags: "AI · Automation · Workflow Design",
              },
            ].map((project) => (
              <article
                key={project.number}
                className="group rounded-3xl border border-white/10 bg-[#0d0d16] p-8 transition hover:border-purple-400/40"
              >
                <p className="mb-10 text-sm text-purple-400">{project.number}</p>
                <h3 className="text-2xl font-bold transition group-hover:text-purple-300">
                  {project.title}
                </h3>
                <p className="mt-4 leading-7 text-gray-400">
                  {project.description}
                </p>
                <p className="mt-8 text-sm text-purple-300">{project.tags}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="mx-auto max-w-7xl px-6 py-32">
        <p className="mb-4 text-sm uppercase tracking-[0.3em] text-purple-400">
          05 / CONTACT
        </p>
        <h2 className="max-w-4xl text-5xl font-bold leading-tight md:text-7xl">
          Have an interesting opportunity?
          <span className="block text-purple-400">Let's connect.</span>
        </h2>

        <a
          href="mailto:chbhanuprasad1005@gmail.com"
          className="mt-10 inline-block rounded-full bg-purple-600 px-8 py-4 font-semibold transition hover:bg-purple-500"
        >
          Get in Touch ↗
        </a>

        <div className="mt-20 flex flex-wrap gap-8 border-t border-white/10 pt-8 text-sm text-gray-400">
          <a href="mailto:chbhanuprasad1005@gmail.com" className="hover:text-white">
            Email
          </a>
          <a
            href="https://linkedin.com/in/bhanuprasadchakilam"
            target="_blank"
            rel="noreferrer"
            className="hover:text-white"
          >
            LinkedIn ↗
          </a>
          <span>Hyderabad, India</span>
        </div>
      </section>

      <footer className="border-t border-white/10 px-6 py-8 text-center text-sm text-gray-500">
       © 2026 Bhanu Prasad Chakilam. Built with Next.js.
      </footer>
    </main>
  );
}
