"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import styles from "./TechEcosystemAnimation.module.css";

const LEFT_TECHS = [
  {
    id: 0,
    title: "AI & Machine Learning",
    desc: "LLM agents, RAG & predictive automation",
    href: "/services/ai",
    path: "M 500 270 C 415 270, 395 54, 330 54",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2a4 4 0 0 1 4 4v2h2a2 2 0 0 1 2 2v6a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4v-6a2 2 0 0 1 2-2h2V6a4 4 0 0 1 4-4z" />
        <circle cx="9" cy="13" r="1" />
        <circle cx="15" cy="13" r="1" />
        <path d="M9 17h6" />
      </svg>
    )
  },
  {
    id: 1,
    title: "Custom Software",
    desc: "SaaS platforms, ERPs & enterprise tools",
    href: "/services/software-development",
    path: "M 500 270 C 420 270, 395 162, 330 162",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
        <line x1="14" y1="4" x2="10" y2="20" />
      </svg>
    )
  },
  {
    id: 2,
    title: "Websites & Portals",
    desc: "Next.js web apps, storefronts & SEO",
    href: "/services/software",
    path: "M 500 270 L 330 270",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <line x1="2" y1="12" x2="22" y2="12" />
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </svg>
    )
  },
  {
    id: 3,
    title: "Mobile Applications",
    desc: "iOS, Android & cross-platform apps",
    href: "/services/mobile-app",
    path: "M 500 270 C 420 270, 395 378, 330 378",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
        <line x1="12" y1="18" x2="12.01" y2="18" />
      </svg>
    )
  },
  {
    id: 4,
    title: "APIs & Integrations",
    desc: "REST, GraphQL, webhooks & gateways",
    href: "/services/automation",
    path: "M 500 270 C 415 270, 395 486, 330 486",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
        <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
      </svg>
    )
  }
];

const RIGHT_TECHS = [
  {
    id: 5,
    title: "Cloud & DevOps",
    desc: "AWS, Azure, Docker & CI/CD pipelines",
    href: "/services/cloud",
    path: "M 500 270 C 585 270, 605 54, 670 54",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z" />
      </svg>
    )
  },
  {
    id: 6,
    title: "Enterprise Networking",
    desc: "SD-WAN, routing, switching & fiber",
    href: "/services/networking",
    path: "M 500 270 C 580 270, 605 162, 670 162",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="9" y="2" width="6" height="6" rx="1" />
        <rect x="2" y="16" width="6" height="6" rx="1" />
        <rect x="16" y="16" width="6" height="6" rx="1" />
        <path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3" />
        <path d="M12 12V8" />
      </svg>
    )
  },
  {
    id: 7,
    title: "Cyber Security",
    desc: "Zero-Trust firewalls & threat defense",
    href: "/services/security",
    path: "M 500 270 L 670 270",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    )
  },
  {
    id: 8,
    title: "Data Centers",
    desc: "Tier-certified server hubs & N+1 power",
    href: "/services/data-center",
    path: "M 500 270 C 580 270, 605 378, 670 378",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="2" width="20" height="8" rx="2" ry="2" />
        <rect x="2" y="14" width="20" height="8" rx="2" ry="2" />
        <line x1="6" y1="6" x2="6.01" y2="6" />
        <line x1="6" y1="18" x2="6.01" y2="18" />
      </svg>
    )
  },
  {
    id: 9,
    title: "SOC & NOC 24/7",
    desc: "Continuous telemetry & rapid response",
    href: "/services/soc-noc",
    path: "M 500 270 C 585 270, 605 486, 670 486",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
      </svg>
    )
  }
];

const ALL_TECHS = [...LEFT_TECHS, ...RIGHT_TECHS];

export default function TechEcosystemAnimation() {
  const [activeId, setActiveId] = useState(0);
  const [hoveredId, setHoveredId] = useState(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveId((prev) => (prev + 1) % ALL_TECHS.length);
    }, 2200);
    return () => clearInterval(timer);
  }, []);

  const currentId = hoveredId !== null ? hoveredId : activeId;

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.tag}>10 Core Technology Pillars</span>
          <h2 className={styles.title}>
            How <span className={styles.titleAccent}>DigNep</span> Powers Every Layer
          </h2>
          <p className={styles.subtitle}>
            From AI, custom software, websites, mobile apps, and APIs to cloud, networking, and 24/7 cybersecurity — watch how our 10 integrated disciplines connect into one unified stack.
          </p>
        </div>

        <div className={styles.board}>
          {/* Animated SVG Flow Lines & Data Packets */}
          <svg
            className={styles.svgLayer}
            viewBox="0 0 1000 540"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            {ALL_TECHS.map((tech, idx) => {
              const isActive = currentId === tech.id;
              return (
                <g key={tech.id}>
                  <path
                    d={tech.path}
                    className={`${styles.flowLine} ${isActive ? styles.flowLineActive : ""}`}
                  />
                  <path d={tech.path} className={styles.flowDash} />
                  <circle
                    r={isActive ? "5.5" : "4"}
                    fill={isActive ? "#14b8a6" : "#0ea5e9"}
                    opacity={isActive ? "1" : "0.75"}
                  >
                    <animateMotion
                      dur={`${2.4 + (idx % 3) * 0.45}s`}
                      repeatCount="indefinite"
                      begin={`${(idx % 5) * 0.35}s`}
                      path={tech.path}
                    />
                  </circle>
                </g>
              );
            })}
          </svg>

          {/* Left Column: AI, Software, Web, Mobile, APIs */}
          <div className={styles.column}>
            {LEFT_TECHS.map((tech) => {
              const isActive = currentId === tech.id;
              return (
                <Link
                  key={tech.id}
                  href={tech.href}
                  className={`${styles.nodeCard} ${isActive ? styles.nodeCardActive : ""}`}
                  onMouseEnter={() => setHoveredId(tech.id)}
                  onMouseLeave={() => setHoveredId(null)}
                >
                  <div className={styles.nodeIcon}>{tech.icon}</div>
                  <div className={styles.nodeText}>
                    <div className={styles.nodeTitle}>{tech.title}</div>
                    <div className={styles.nodeDesc}>{tech.desc}</div>
                  </div>
                  <span className={styles.nodeDot} />
                </Link>
              );
            })}
          </div>

          {/* Center Pulsing DigNep Core */}
          <div className={styles.hubWrap}>
            <div className={styles.pulseRing} />
            <div className={`${styles.pulseRing} ${styles.pulseRingDelay}`} />
            <div className={styles.orbitRing} />
            <div className={styles.hubCore}>
              <img
                src="/dignep-favicon.png"
                alt="DigNep Core"
                className={styles.hubLogo}
              />
              <div className={styles.hubName}>DigNep</div>
              <div className={styles.hubSub}>10+ Tech Pillars</div>
            </div>
          </div>

          {/* Right Column: Cloud, Networking, Security, Data Centers, SOC/NOC */}
          <div className={styles.column}>
            {RIGHT_TECHS.map((tech) => {
              const isActive = currentId === tech.id;
              return (
                <Link
                  key={tech.id}
                  href={tech.href}
                  className={`${styles.nodeCard} ${isActive ? styles.nodeCardActive : ""}`}
                  onMouseEnter={() => setHoveredId(tech.id)}
                  onMouseLeave={() => setHoveredId(null)}
                >
                  <span className={styles.nodeDot} />
                  <div className={styles.nodeIcon}>{tech.icon}</div>
                  <div className={styles.nodeText}>
                    <div className={styles.nodeTitle}>{tech.title}</div>
                    <div className={styles.nodeDesc}>{tech.desc}</div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

