"use client";

import { useMemo, useState } from "react";

type Project = {
  name: string;
  eyebrow: string;
  description: string;
  tags: string[];
  href: string;
  className: string;
  index: string;
};

const projects: Project[] = [
  {
    name: "BlackHole",
    eyebrow: "AI-native QA command center",
    description:
      "Turns messy test assets into structured, reviewable coverage—and helps teams turn product intent into executable quality work.",
    tags: ["TypeScript", "AI", "Quality"],
    href: "https://github.com/ug2454/BlackHole",
    className: "feature-card blackhole",
    index: "01",
  },
  {
    name: "Zenitsu",
    eyebrow: "Developer utility bench",
    description:
      "A monochrome command center for the everyday work: diffing, decoding, validating, converting, and sharing.",
    tags: ["React", "Vite", "Utilities"],
    href: "https://github.com/ug2454/Zenitsu",
    className: "feature-card zenitsu",
    index: "02",
  },
  {
    name: "Jarvis Local AI",
    eyebrow: "Personal operating system",
    description:
      "Local models, persistent memory, deterministic tools, and web knowledge—designed to be useful before it is impressive.",
    tags: ["Python", "Local AI", "Memory"],
    href: "https://github.com/ug2454/jarvis-local-ai",
    className: "feature-card jarvis",
    index: "03",
  },
  {
    name: "SubTrack",
    eyebrow: "Private finance companion",
    description:
      "An offline Android subscription tracker that recognizes 45+ services directly from bank SMS, with no cloud dependency.",
    tags: ["Kotlin", "Compose", "Offline-first"],
    href: "https://github.com/ug2454/subtrack-android",
    className: "project-card subtrack",
    index: "04",
  },
  {
    name: "ANDF",
    eyebrow: "AI-native document format",
    description:
      "A browser-native document format that remains beautifully readable to humans and effortlessly structured for AI.",
    tags: ["Python", "Open format"],
    href: "https://github.com/ug2454/ANDF",
    className: "project-card andf",
    index: "05",
  },
  {
    name: "Auto Ad Muter",
    eyebrow: "Physical computing",
    description:
      "A Raspberry Pi and iOS build that uses on-device vision to detect TV ads and control a Sony TV in real time.",
    tags: ["SwiftUI", "Vision", "Raspberry Pi"],
    href: "https://github.com/ug2454/AutoAdMuter",
    className: "project-card automuter",
    index: "06",
  },
];

const disciplines = ["AI systems", "Quality engineering", "Mobile craft", "Local-first software", "Developer tools", "Product prototyping"];

export default function Home() {
  const [filter, setFilter] = useState("All");
  const [menuOpen, setMenuOpen] = useState(false);
  const visibleProjects = useMemo(() => {
    if (filter === "All") return projects;
    return projects.filter((project) => project.tags.some((tag) => tag.toLowerCase().includes(filter.toLowerCase())));
  }, [filter]);

  return (
    <main>
      <div className="grain" />
      <nav className="nav shell" aria-label="Primary navigation">
        <a href="#top" className="wordmark" aria-label="Uday home">U/</a>
        <div className={`nav-links ${menuOpen ? "open" : ""}`}>
          <a href="#work" onClick={() => setMenuOpen(false)}>Selected work</a>
          <a href="#approach" onClick={() => setMenuOpen(false)}>Approach</a>
          <a href="https://github.com/ug2454" target="_blank" rel="noreferrer">GitHub ↗</a>
        </div>
        <button className="menu" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-label="Toggle menu"><span /><span /></button>
      </nav>

      <section className="hero shell" id="top">
        <div className="hero-copy">
          <p className="kicker"><span className="pulse" /> AVAILABLE FOR CURIOUS PROBLEMS</p>
          <h1>Building the<br /><em>useful</em> future.</h1>
          <p className="hero-text">I’m Uday—an engineer who makes AI, quality, mobile, and local-first software feel more human, more deliberate, and more fun to use.</p>
          <div className="hero-actions">
            <a className="button primary" href="#work">Explore selected work <b>↓</b></a>
            <a className="text-link" href="https://github.com/ug2454" target="_blank" rel="noreferrer">Visit GitHub <span>↗</span></a>
          </div>
        </div>
        <div className="orbital" aria-hidden="true">
          <div className="orbit orbit-a" /><div className="orbit orbit-b" /><div className="orbit orbit-c" />
          <div className="core"><span>U</span></div>
          <i className="star s1" /><i className="star s2" /><i className="star s3" /><i className="star s4" />
          <div className="orbital-note note-one">79 public<br />repositories</div>
          <div className="orbital-note note-two">2019—now</div>
        </div>
        <div className="hero-footer"><span>SCROLL TO TRACE THE WORK</span><span className="line" /><span>INDIA · REMOTE</span></div>
      </section>

      <section className="marquee" aria-label="Areas of work"><div>{[...disciplines, ...disciplines].map((item, i) => <span key={`${item}-${i}`}>{item}<b>✦</b></span>)}</div></section>

      <section className="work shell" id="work">
        <div className="section-heading"><div><p className="kicker">01 / SELECTED SIGNALS</p><h2>Projects with<br /><em>intent.</em></h2></div><p>I’ve built across platforms and paradigms. These are the projects that best show how I think—starting with a real constraint, then making the answer feel inevitable.</p></div>
        <div className="filters" role="group" aria-label="Filter projects">
          {["All", "AI", "Quality", "Kotlin", "Python", "SwiftUI"].map((label) => <button key={label} className={filter === label ? "active" : ""} onClick={() => setFilter(label)}>{label}</button>)}
        </div>
        <div className="project-grid">
          {visibleProjects.map((project) => <a className={project.className} key={project.name} href={project.href} target="_blank" rel="noreferrer">
            <div className="card-top"><span>{project.index}</span><span className="arrow">↗</span></div>
            <div className="visual" aria-hidden="true"><div className="visual-mark">{project.name === "BlackHole" ? "◉" : project.name === "Zenitsu" ? "⟨/⟩" : project.name === "Jarvis Local AI" ? "J" : project.name === "SubTrack" ? "₹" : project.name === "ANDF" ? "A/" : "◌"}</div></div>
            <div className="card-copy"><p>{project.eyebrow}</p><h3>{project.name}</h3><div className="tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div><p className="description">{project.description}</p></div>
          </a>)}
        </div>
        {visibleProjects.length === 0 && <p className="empty">That signal is in the wider archive—try another lens.</p>}
        <a href="https://github.com/ug2454?tab=repositories" className="archive-link" target="_blank" rel="noreferrer">View the complete 79-repository archive <span>↗</span></a>
      </section>

      <section className="approach" id="approach"><div className="shell approach-grid"><div><p className="kicker">02 / HOW I BUILD</p><h2>Good software<br />has a <em>point of view.</em></h2></div><div className="principles"><article><span>01</span><h3>Make it real</h3><p>Start where the friction lives. A useful tool earns its place by respecting the actual work around it.</p></article><article><span>02</span><h3>Keep the human in control</h3><p>Use AI as a partner and an accelerator—not a black box. Deterministic systems where they matter.</p></article><article><span>03</span><h3>Obsess over the last mile</h3><p>Great ideas deserve a polished interface, clear edge cases, and the confidence to run in the real world.</p></article></div></div></section>

      <section className="closing shell"><p className="kicker">03 / NEXT CONNECTION</p><h2>Let’s make<br />something <em>matter.</em></h2><div className="closing-row"><p>Have a difficult problem, an ambitious prototype, or a product that needs a sharper point of view? Find me on GitHub.</p><a className="button primary" href="https://github.com/ug2454" target="_blank" rel="noreferrer">Start a conversation <b>↗</b></a></div></section>
      <footer className="shell"><span>© 2026 UDAY</span><span>BUILT FROM THE ARCHIVE</span><a href="#top">BACK TO TOP ↑</a></footer>
    </main>
  );
}
