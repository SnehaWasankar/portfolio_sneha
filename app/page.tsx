"use client";

import { useState, useEffect } from "react";

const NAV_LINKS = [
  { id: "about", label: "About", number: "01" },
  { id: "experience", label: "Experience", number: "02" },
  { id: "skills", label: "Skills", number: "03" },
  { id: "opensource", label: "Open Source", number: "04" },
  { id: "education", label: "Education", number: "05" },
  { id: "contact", label: "Contact", number: "06" },
];


const SKILL_ICONS: { name: string; slug?: string; bg: string; svg?: string; imgUrl?: string }[] = [
  { name: "Node.js",     slug: "nodedotjs",   bg: "#3c873a" },
  { name: "JavaScript", slug: "javascript",   bg: "#f7df1e" },
  { name: "TypeScript", slug: "typescript",   bg: "#3178c6" },
  { name: "Express",    slug: "express",      bg: "#333333" },
  { name: "React",      slug: "react",        bg: "#20232a" },
  { name: "Kafka",      slug: "apachekafka",  bg: "#231f20" },
  { name: "Redis",      slug: "redis",        bg: "#d82c20" },
  { name: "MongoDB",    slug: "mongodb",      bg: "#13aa52" },
  { name: "MySQL",      bg: "#ffffff",        imgUrl: "https://upload.wikimedia.org/wikipedia/en/d/dd/MySQL_logo.svg" },
  { name: "Docker",     slug: "docker",       bg: "#2496ed" },
  { name: "Kubernetes", slug: "kubernetes",   bg: "#326ce5" },
  { name: "AWS",        bg: "#232f3e", imgUrl: "https://upload.wikimedia.org/wikipedia/commons/9/93/Amazon_Web_Services_Logo.svg" },
];

const WHAT_I_DO = [
  "Design, optimise, and scale high-throughput microservices using Node.js, MongoDB & Redis",
  "Architect event-driven workflows with Apache Kafka consolidating 80+ client APIs into generic endpoints",
  "Build production-grade token lifecycle services (JWT/OAuth2) serving 800k+ daily transactions",
  "Drive production reliability using Elastic APM, Grafana, and Kubernetes diagnostics for 100k+ DAU",
];

const EXPERIENCES = [
  {
    company: "Jio Platforms Limited",
    location: "Navi Mumbai, MH",
    role: "Software Development Engineer",
    period: "Feb 2023 - Present",
    headerGradient: "linear-gradient(135deg, #1a56db 0%, #0d3b8e 100%)",
    logo: "https://media.licdn.com/dms/image/v2/C560BAQF0Kq-FjCFUSA/company-logo_200_200/company-logo_200_200/0/1663580286290/jioplatforms_logo?e=1779926400&v=beta&t=bQdFtYiOJlCbvdHOmZDjm2jyeiDliHMqHTwdkHUadtA",
    summary: "Built and owned scalable backend services processing 2M+ daily API calls. Reduced API response time by 60% via Redis caching and MongoDB indexing. Architected Kafka-driven workflows consolidating 80+ client APIs, and owned JWT-based SSO serving 800k+ daily transactions at p95 66ms.",
  },
  {
    company: "Cognizant Technology Solutions",
    location: "Pune, MH",
    role: "Programmer Analyst",
    period: "Jul 2022 - Jan 2023",
    headerGradient: "linear-gradient(135deg, #00a9ce 0%, #003087 100%)",
    logo: "https://media.licdn.com/dms/image/v2/D4E0BAQFZH4svu5BTZA/company-logo_200_200/B4EZk_EfNgHgAM-/0/1757699778309/cognizant_logo?e=1779926400&v=beta&t=ocPtbLhSNZXYCP5-oG9G7LAEsXv7yODkc2HHWCx3DF0",
    summary: "Refactored legacy codebase by removing duplicate logic and introducing reusable abstractions, lifting test coverage from 63% to 90% and significantly improving code reliability and maintainability.",
  },
];

const PROJECTS = [
  {
    name: "ArchScope",
    urlLabel: "archscope-app.vercel.app",
    url: "https://archscope-app.vercel.app",
    techStack: "Next.js, React, TypeScript, TailwindCSS, React Flow",
    description:
      "Core contributor to an interactive HLD Analyser for designing distributed systems using components like load balancers, caches, messaging queues, and databases. Built a simulation engine with configurable traffic patterns and real-time performance analysis with bottleneck detection.",
  },
  {
    name: "VanillaBean.ai",
    urlLabel: "github.com/SnehaWasankar/VanillaBean.ai",
    url: "https://github.com/SnehaWasankar/VanillaBean.ai",
    techStack: "Manifest V3, JavaScript, OpenAI API",
    description:
      "AI-assisted form filling Chrome extension for job applications. Integrates ChatGPT to provide context-aware responses based on your candidate profile and job descriptions, with persistent settings and a modern, accessible UI.",
  },
  {
    name: "Technical Blog",
    urlLabel: "dev.to/sneha_wasankar",
    url: "https://dev.to/sneha_wasankar",
    description:
      "Authored deep-dive technical articles on Kafka consumer patterns, Redis caching strategies, and production observability with Elastic APM, distilling practical insights for the developer community.",
  },
];


export default function Home() {
  const [activeTab, setActiveTab] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [jioExpanded, setJioExpanded] = useState(false);
  const [archscopeExpanded, setArchscopeExpanded] = useState(false);
  const [vanillaBeanExpanded, setVanillaBeanExpanded] = useState(false);
  const [blogExpanded, setBlogExpanded] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id: string) => {
    setMenuOpen(false);
    setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  return (
    <div style={{ backgroundColor: "var(--navy)", color: "var(--slate)" }} className="min-h-screen">

      {/* ── NAVBAR ── */}
      <header
        style={{
          backgroundColor: scrolled ? "rgba(10,25,47,0.95)" : "transparent",
          borderBottom: scrolled ? "1px solid var(--lightest-navy)" : "none",
          backdropFilter: scrolled ? "blur(10px)" : "none",
        }}
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      >
        <div className="w-full px-8 md:px-16 lg:px-24 h-16 flex items-center justify-between">
          {/* Logo */}
          <a
            href="#"
            onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }}
            style={{ color: "var(--green)" }}
            className="text-lg font-bold"
          >
            SW
          </a>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollTo(link.id)}
                style={{ fontFamily: "var(--font-fira-code)", color: "var(--slate)" }}
                className="text-sm hover:text-[var(--green)] transition-colors cursor-pointer"
              >
                <span style={{ color: "var(--green)" }}>{link.number}. </span>
                {link.label}
              </button>
            ))}
            <a
              href="/Sneha_Wasankar_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "var(--green)", borderColor: "var(--green)", fontFamily: "var(--font-fira-code)" }}
              className="text-sm border px-4 py-2 rounded hover:bg-[var(--green-tint)] transition-colors"
            >
              Resume
            </a>
          </nav>

          {/* Mobile hamburger */}
          <button
            className="md:hidden flex flex-col gap-1.5 p-2"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                style={{ backgroundColor: "var(--green)" }}
                className="block w-6 h-0.5 transition-all duration-300"
              />
            ))}
          </button>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div
            style={{ backgroundColor: "var(--light-navy)", borderTop: "1px solid var(--lightest-navy)" }}
            className="md:hidden py-6 px-6 flex flex-col items-center gap-6"
          >
            {NAV_LINKS.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollTo(link.id)}
                style={{ fontFamily: "var(--font-fira-code)", color: "var(--slate)" }}
                className="text-sm hover:text-[var(--green)] transition-colors cursor-pointer"
              >
                <span style={{ color: "var(--green)" }}>{link.number}. </span>
                {link.label}
              </button>
            ))}
            <a
              href="/Sneha_Wasankar_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "var(--green)", borderColor: "var(--green)", fontFamily: "var(--font-fira-code)" }}
              className="text-sm border px-6 py-2 rounded hover:bg-[var(--green-tint)] transition-colors"
            >
              Resume
            </a>
          </div>
        )}
      </header>

      {/* ── LEFT SIDEBAR ── */}
      <div className="hidden lg:flex fixed left-8 bottom-0 flex-col items-center gap-5 z-40">
        <a href="https://github.com/SnehaWasankar" target="_blank" rel="noopener noreferrer"
          style={{ color: "var(--slate)" }}
          className="hover:text-[var(--green)] hover:-translate-y-1 transition-all"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
          </svg>
        </a>
        <a href="https://linkedin.com/in/sneha-wasankar-a6a29b1a3" target="_blank" rel="noopener noreferrer"
          style={{ color: "var(--slate)" }}
          className="hover:text-[var(--green)] hover:-translate-y-1 transition-all"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
          </svg>
        </a>
        <a href="mailto:wasankar.sneha@gmail.com"
          style={{ color: "var(--slate)" }}
          className="hover:text-[var(--green)] hover:-translate-y-1 transition-all"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>
          </svg>
        </a>
        <div style={{ width: 1, height: 90, backgroundColor: "var(--slate)" }} />
      </div>

      {/* ── RIGHT SIDEBAR ── */}
      <div className="hidden lg:flex fixed right-8 bottom-0 flex-col items-center gap-5 z-40">
        <a
          href="mailto:wasankar.sneha@gmail.com"
          style={{
            color: "var(--slate)",
            fontFamily: "var(--font-fira-code)",
            fontSize: 12,
            letterSpacing: "0.15em",
            writingMode: "vertical-rl",
          }}
          className="hover:text-[var(--green)] hover:-translate-y-1 transition-all"
        >
          wasankar.sneha@gmail.com
        </a>
        <div style={{ width: 1, height: 90, backgroundColor: "var(--slate)" }} />
      </div>

      {/* ── MAIN CONTENT ── */}
      <main className="w-full px-8 md:px-16 lg:px-24">

        {/* ── HERO ── */}
        <section className="min-h-screen flex flex-col justify-center pt-16">
          <p
            style={{ color: "var(--green)", fontFamily: "var(--font-fira-code)" }}
            className="text-base mb-5"
          >
            Hi, my name is
          </p>
          <h1
            style={{ color: "var(--lightest-slate)" }}
            className="text-5xl sm:text-7xl font-bold mb-4 leading-tight"
          >
            Sneha Wasankar.
          </h1>
          <h2
            style={{ color: "var(--slate)" }}
            className="text-3xl sm:text-5xl font-bold mb-6 leading-tight"
          >
            Backend Engineer specializing in scalable systems.
          </h2>
          <p style={{ color: "var(--slate)" }} className="max-w-lg mb-12 leading-relaxed">
            Backend Engineer with ~4 years of experience building and owning scalable backend
            services at Jio Platforms Limited, processing{" "}
            <span style={{ color: "var(--lightest-slate)" }} className="font-medium">2M+ daily API calls</span>.
            Deep expertise in event-driven systems (Kafka), caching infrastructure (Redis),
            and production observability. Proven track record of reducing latency by{" "}
            <span style={{ color: "var(--lightest-slate)" }} className="font-medium">60%</span>.
          </p>
          <div className="flex flex-wrap gap-4">
            <button
              onClick={() => scrollTo("experience")}
              style={{ color: "var(--green)", borderColor: "var(--green)", fontFamily: "var(--font-fira-code)" }}
              className="px-7 py-4 border rounded text-sm hover:bg-[var(--green-tint)] transition-colors cursor-pointer"
            >
              View My Work
            </button>
            <button
              onClick={() => scrollTo("contact")}
              style={{ color: "var(--lightest-slate)", fontFamily: "var(--font-fira-code)" }}
              className="px-7 py-4 text-sm hover:text-[var(--green)] transition-colors cursor-pointer"
            >
              Get In Touch →
            </button>
          </div>
        </section>

        {/* ── ABOUT ── */}
        <section id="about" className="py-24 scroll-mt-20">
          <SectionHeading number="01" title="About Me" />
          <div className="mt-8">
            <p style={{ color: "var(--slate)" }} className="mb-4 leading-relaxed">
              I&apos;m a Backend Engineer with ~4 years of experience specializing in the design, optimization,
              and scaling of high-throughput microservices. Currently at{" "}
              <span style={{ color: "var(--green)" }}>Jio Platforms Limited</span>, I own backend services
              processing 2M+ daily API calls - from event-driven Kafka pipelines to JWT-based SSO
              systems and Redis-optimized APIs.
            </p>
            <p style={{ color: "var(--slate)" }} className="mb-4 leading-relaxed">
              I thrive on solving complex distributed systems problems, designing clean API contracts, and
              championing production reliability. Proven ability to reduce latency by{" "}
              <span style={{ color: "var(--lightest-slate)" }} className="font-medium">60%</span> and build
              batch systems that handle thousands of records with zero downtime.
            </p>
            <p style={{ color: "var(--slate)" }} className="mb-0 leading-relaxed">
              Outside of work, I contribute to open source tools, write deep-dive technical articles on
              Kafka, Redis, and Elastic APM, and actively mentor engineers navigating backend systems.
            </p>
          </div>
        </section>

        {/* ── EXPERIENCE ── */}
        <section id="experience" className="py-24 scroll-mt-20">
          <SectionHeading number="02" title="Experiences" />
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-2 gap-8">
            {EXPERIENCES.map((exp) => (
              <div
                key={exp.company}
                style={{ backgroundColor: "var(--light-navy)", border: "1px solid var(--lightest-navy)" }}
                className="rounded-xl overflow-hidden"
              >
                {/* Colored header band */}
                <div
                  style={{ background: exp.headerGradient }}
                  className="px-6 py-8 flex flex-col items-center justify-center gap-3"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={exp.logo}
                    alt={exp.company}
                    width={56}
                    height={56}
                    style={{ borderRadius: "50%", objectFit: "cover", backgroundColor: "rgba(255,255,255,0.15)" }}
                  />
                  <h3 className="text-white text-lg font-bold text-center">{exp.company}</h3>
                </div>
                {/* Card body */}
                <div className="px-6 py-5">
                  <p style={{ color: "var(--lightest-slate)" }} className="font-semibold text-base mb-1">{exp.role}</p>
                  <p style={{ color: "var(--green)", fontFamily: "var(--font-fira-code)" }} className="text-sm mb-4">
                    {exp.period}
                  </p>
                  <p style={{ color: "var(--slate)" }} className="text-sm leading-relaxed">{exp.summary}</p>
                  {exp.company === "Jio Platforms Limited" && (
                    <div className="mt-3">
                      <button
                        onClick={() => setJioExpanded((v) => !v)}
                        style={{ color: "var(--green)", fontFamily: "var(--font-fira-code)" }}
                        className="text-xs hover:underline cursor-pointer"
                      >
                        {jioExpanded ? "Show less ↑" : "Read more ↓"}
                      </button>
                      {jioExpanded && (
                        <ul className="mt-3 space-y-2">
                          {[
                            "Consolidated 80+ client-specific APIs into two generic endpoints via internal payload transformation using Kafka, significantly reducing integration complexity and operational overhead.",
                            "Optimized a high-traffic API with Redis caching, MongoDB query tuning, and composite indexing — cutting response time from 30ms to 12ms (60% reduction).",
                            "Owned the token lifecycle service (short-lived token strategies, JWT-based SSO) serving 12+ internal microservices at p95 latency of 66ms.",
                            "Leveraged APM insights and Kubernetes diagnostics to detect, resolve, and prevent production incidents for 100,000+ daily active users.",
                            "Implemented a high-availability scheduled batch processing system handling ~2,000 records daily from Oracle DB during low-traffic windows, with failure capture in MongoDB and controlled retries with backoff.",
                          ].map((point, i) => (
                            <li key={i} className="flex gap-2 items-start">
                              <span style={{ color: "var(--green)" }} className="shrink-0 mt-0.5 text-xs">▹</span>
                              <span style={{ color: "var(--slate)" }} className="text-xs leading-relaxed">{point}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── SKILLS ── */}
        <section id="skills" className="py-24 scroll-mt-20">
          <SectionHeading number="03" title="Skills" />
          <div className="mt-8">
            {/* Icon grid */}
            <div className="grid grid-cols-4 sm:grid-cols-6 lg:grid-cols-8 xl:grid-cols-12 gap-4 mb-10">
              {SKILL_ICONS.map((skill) => (
                <div
                  key={skill.name}
                  style={{ backgroundColor: "var(--light-navy)", border: "1px solid var(--lightest-navy)" }}
                  className="rounded-lg p-3 flex flex-col items-center gap-2"
                >
                  <div
                    style={{ backgroundColor: skill.bg, width: 44, height: 44, borderRadius: 8 }}
                    className="flex items-center justify-center p-2"
                  >
                    {skill.svg ? (
                      <div
                        style={{ width: 28, height: 28 }}
                        dangerouslySetInnerHTML={{ __html: skill.svg }}
                      />
                    ) : skill.imgUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={skill.imgUrl}
                        alt={skill.name}
                        width={28}
                        height={28}
                        style={{ objectFit: "contain" }}
                      />
                    ) : (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={`https://cdn.simpleicons.org/${skill.slug}/white`}
                        alt={skill.name}
                        width={28}
                        height={28}
                        style={{ objectFit: "contain" }}
                      />
                    )}
                  </div>
                  <span style={{ color: "var(--slate)", fontFamily: "var(--font-fira-code)" }} className="text-xs text-center">
                    {skill.name}
                  </span>
                </div>
              ))}
            </div>
            {/* What I do bullets */}
            <p
              style={{ color: "var(--lightest-slate)", fontFamily: "var(--font-fira-code)" }}
              className="text-xs uppercase tracking-widest mb-4"
            >
              Full-Stack Engineer who loves building scalable systems
            </p>
            <div className="space-y-3">
              {WHAT_I_DO.map((item, i) => (
                <div key={i} className="flex gap-3 items-start">
                  <span style={{ color: "var(--green)" }} className="shrink-0 mt-0.5">⚡</span>
                  <span style={{ color: "var(--slate)" }} className="text-sm leading-relaxed">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── OPEN SOURCE ── */} 
        <section id="opensource" className="py-24 scroll-mt-20">
          <SectionHeading number="04" title="Open Source" />
          <div className="mt-8 grid sm:grid-cols-2 xl:grid-cols-2 gap-6">
            {PROJECTS.map((project) => (
              <div
                key={project.name}
                style={{ backgroundColor: "var(--light-navy)", border: "1px solid var(--lightest-navy)" }}
                className="rounded-lg p-6 flex flex-col"
              >
                {/* Name header — exactly like Arpit */}
                <div className="flex flex-wrap items-center gap-2 mb-3">
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: "var(--green)" }}
                    className="font-semibold text-base hover:underline"
                  >
                    {project.name}
                  </a>
                  {project.techStack && (
                    <>
                      <span style={{ color: "var(--lightest-navy)" }}>|</span>
                      <p style={{ color: "var(--slate)", fontStyle: "italic" }} className="text-xs">
                        {project.techStack}
                      </p>
                    </>
                  )}
                </div>
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: "var(--green)", fontFamily: "var(--font-fira-code)" }}
                    className="text-xs hover:underline"
                  >
                    {project.urlLabel}
                  </a>
                </div>
                <p style={{ color: "var(--slate)" }} className="text-sm leading-relaxed">{project.description}</p>
                {project.name === "Technical Blog" && (
                  <div className="mt-3">
                    <button
                      onClick={() => setBlogExpanded((v) => !v)}
                      style={{ color: "var(--green)", fontFamily: "var(--font-fira-code)" }}
                      className="text-xs hover:underline cursor-pointer"
                    >
                      {blogExpanded ? "Show less ↑" : "Read more ↓"}
                    </button>
                    {blogExpanded && (
                      <ul className="mt-3 space-y-2">
                        {[
                          {
                            title: "Kafka Consumer Patterns: What You Actually Need in Production",
                            url: "https://dev.to/sneha_wasankar/kafka-consumer-patterns-what-you-actually-need-in-production-2fne",
                            summary: "Covers at-most-once vs at-least-once delivery, idempotent consumers, DLQ-based retry strategies, and common failure points like offset mismanagement and rebalance interruptions.",
                          },
                          {
                            title: "Redis Caching Strategies: What Actually Works in Production",
                            url: "https://dev.to/sneha_wasankar/redis-caching-strategies-what-actually-works-in-production-3l1h",
                            summary: "Breaks down cache-aside, write-through, write-behind, and TTL patterns — with practical guidance on cache invalidation, stampede prevention, and hot key mitigation.",
                          },
                          {
                            title: "Production Observability with Elastic APM",
                            url: "https://dev.to/sneha_wasankar/production-observability-with-elastic-apm-56jp",
                            summary: "Explains how to correlate traces, metrics, and logs across microservices using Elastic APM — covering distributed tracing, service maps, error tracking, and alerting best practices.",
                          },
                        ].map((article, i) => (
                          <li key={i} className="flex gap-2 items-start">
                            <span style={{ color: "var(--green)" }} className="shrink-0 mt-0.5 text-xs">▹</span>
                            <div>
                              <a
                                href={article.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                style={{ color: "var(--lightest-slate)" }}
                                className="text-sm font-medium leading-snug hover:text-[var(--green)] transition-colors"
                              >
                                {article.title}
                              </a>
                              <p style={{ color: "var(--slate)" }} className="text-xs leading-relaxed mt-0.5">{article.summary}</p>
                            </div>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                )}
                {project.name === "ArchScope" && (
                  <div className="mt-3">
                    <button
                      onClick={() => setArchscopeExpanded((v) => !v)}
                      style={{ color: "var(--green)", fontFamily: "var(--font-fira-code)" }}
                      className="text-xs hover:underline cursor-pointer"
                    >
                      {archscopeExpanded ? "Show less ↑" : "Read more ↓"}
                    </button>
                    {archscopeExpanded && (
                      <ul className="mt-3 space-y-2">
                        {[
                          "Owned the entire frontend — designed and built the drag-and-drop architecture canvas from scratch, supporting 9 component types (load balancers, caches, queues, databases, CDNs, etc.) with multi-select, undo/redo, and a collapsible component palette.",
                          "Built the config panel and simulation controls UI — per-node configuration (rate limits, cache settings, cost overrides) and RPS-based load preview inputs, wired to the simulation engine.",
                          "Designed the analytics UI — report panel and live client panel displaying real-time latency, throughput, cost breakdowns, and bottleneck highlights as time-series visualisations post-simulation.",
                          "Crafted the landing page, guide page, and overall design system (Next.js + shadcn/ui + Tailwind), including responsive layout, mobile detection, and preset-loading flows for pre-built architecture examples.",
                        ].map((point, i) => (
                          <li key={i} className="flex gap-2 items-start">
                            <span style={{ color: "var(--green)" }} className="shrink-0 mt-0.5 text-xs">▹</span>
                            <span style={{ color: "var(--slate)" }} className="text-xs leading-relaxed">{point}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                )}
                {project.name === "VanillaBean.ai" && (
                  <div className="mt-3">
                    <button
                      onClick={() => setVanillaBeanExpanded((v) => !v)}
                      style={{ color: "var(--green)", fontFamily: "var(--font-fira-code)" }}
                      className="text-xs hover:underline cursor-pointer"
                    >
                      {vanillaBeanExpanded ? "Show less ↑" : "Read more ↓"}
                    </button>
                    {vanillaBeanExpanded && (
                      <ul className="mt-3 space-y-2">
                        {[
                          "ChatGPT Integration: Get personalized advice about job applications by interacting with ChatGPT directly in the extension side panel.",
                          "Context-Aware Responses: ChatGPT answers based on your candidate profile and the job description for tailored advice.",
                          "Persistent Settings: Your candidate profile and job descriptions are saved locally in Chrome storage for convenience.",
                          "Modern UI: Clean, gradient-based design with smooth animations and accessibility features (ARIA labels, keyboard navigation).",
                          "Built with Manifest V3 architecture using content script injection for DOM manipulation and Chrome Storage API for data persistence.",
                        ].map((point, i) => (
                          <li key={i} className="flex gap-2 items-start">
                            <span style={{ color: "var(--green)" }} className="shrink-0 mt-0.5 text-xs">▹</span>
                            <span style={{ color: "var(--slate)" }} className="text-xs leading-relaxed">{point}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* ── EDUCATION ── */}
        <section id="education" className="py-24 scroll-mt-20">
          <SectionHeading number="05" title="Education" />
          <div className="mt-10 flex items-start gap-5">
            {/* University logo */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://media.licdn.com/dms/image/v2/C560BAQHl5RQxz3Q9Sg/company-logo_200_200/company-logo_200_200/0/1630629827542?e=1779926400&v=beta&t=AQoOXime_wDvsf46XQgLgnEkAm5MAsT8LdMwCfOGEmM"
              alt="D.Y Patil College of Engineering"
              width={72}
              height={72}
              style={{ objectFit: "contain", flexShrink: 0, borderRadius: 8 }}
            />
            <div>
              <h3 style={{ color: "var(--lightest-slate)" }} className="text-xl font-bold mb-1">
                D.Y Patil College of Engineering, Akurdi
              </h3>
              <p style={{ color: "var(--slate)", fontFamily: "var(--font-fira-code)" }} className="text-sm mb-1">
                B.Tech. in Electronics and Telecommunication Engineering
              </p>
              <p style={{ color: "var(--slate)", fontFamily: "var(--font-fira-code)" }} className="text-sm">
                2018 - 2022
              </p>
            </div>
          </div>
        </section>

        {/* ── CONTACT ── */}
        <section id="contact" className="py-24 scroll-mt-20 text-center">
          <h2 style={{ color: "var(--lightest-slate)" }} className="text-4xl sm:text-5xl font-bold mb-5">
            Get In Touch
          </h2>
          <p style={{ color: "var(--slate)" }} className="max-w-md mx-auto mb-10 leading-relaxed">
            I&apos;m always open to new opportunities and interesting conversations.
            Whether you have a question, a project idea, or just want to say hi, feel free to reach out!
          </p>
          <a
            href="mailto:wasankar.sneha@gmail.com"
            style={{ color: "var(--green)", borderColor: "var(--green)", fontFamily: "var(--font-fira-code)" }}
            className="inline-block border px-8 py-4 rounded text-sm hover:bg-[var(--green-tint)] transition-colors mb-8"
          >
            Say Hello
          </a>
          <div className="flex items-center justify-center gap-6">
            <a href="tel:+918830893166" style={{ color: "var(--slate)", fontFamily: "var(--font-fira-code)" }} className="flex items-center gap-2 text-sm hover:text-[var(--green)] transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13.6a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 3h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 10.6a16 16 0 0 0 6 6l.91-.91a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
              </svg>
              +91 8830893166
            </a>
            <span style={{ color: "var(--lightest-navy)" }}>·</span>
            <a href="https://linkedin.com/in/sneha-wasankar-a6a29b1a3" target="_blank" rel="noopener noreferrer" style={{ color: "var(--slate)" }} className="flex items-center gap-2 text-sm hover:text-[var(--green)] transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
              linkedin.com/in/sneha-wasankar
            </a>
          </div>
        </section>

        {/* ── FOOTER ── */}
        <footer className="py-8 text-center">
          <p style={{ color: "var(--slate)", fontFamily: "var(--font-fira-code)" }} className="text-xs">
            Designed &amp; Built by Sneha Wasankar
          </p>
        </footer>
      </main>
    </div>
  );
}

function SectionHeading({ number, title }: { number: string; title: string }) {
  return (
    <div className="flex items-center gap-4">
      <span style={{ color: "var(--green)", fontFamily: "var(--font-fira-code)" }} className="text-xl">
        {number}.
      </span>
      <h2 style={{ color: "var(--lightest-slate)" }} className="text-2xl font-bold">
        {title}
      </h2>
      <div style={{ backgroundColor: "var(--lightest-navy)" }} className="flex-1 h-px" />
    </div>
  );
}
