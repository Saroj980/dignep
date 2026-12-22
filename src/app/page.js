"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import styles from "./home.module.css";
import TechEcosystemAnimation from "@/components/TechEcosystemAnimation";

const SLIDES = [
  {
    url: "/banner-ai-intelligence.jpg",
    badge: "AI & Intelligent Automation",
    title: <>Building <span className="highlight">Intelligent</span><br />AI &amp; Data Systems</>,
    desc: "Deploy custom AI agents, predictive analytics, and machine learning pipelines engineered to automate workflows and accelerate enterprise decisions."
  },
  {
    url: "/web-dev-workspace.png",
    badge: "Custom Software & Websites",
    title: <>Engineering <span className="highlight">Modern</span><br />Software &amp; Websites</>,
    desc: "From high-converting Next.js websites and e-commerce storefronts to custom SaaS platforms and enterprise dashboards — built for speed and scale."
  },
  {
    url: "/mobile-app-studio.png",
    badge: "Mobile & Enterprise Applications",
    title: <>Designing <span className="highlight">Seamless</span><br />Mobile &amp; App Experiences</>,
    desc: "Native and cross-platform iOS, Android, and desktop applications crafted with intuitive UI/UX, offline resilience, and real-time sync."
  },
  {
    url: "/banner-software-apps.jpg",
    badge: "API Engineering & Integrations",
    title: <>Connecting <span className="highlight">Scalable</span><br />APIs &amp; Microservices</>,
    desc: "Architect secure REST and GraphQL APIs, real-time webhooks, and seamless third-party cloud integrations that unify your entire software stack."
  },
  {
    url: "/banner-network-infra.jpg",
    badge: "Networking, Cloud & Security",
    title: <>Powering <span className="highlight">Resilient</span><br />Network Infrastructure</>,
    desc: "Enterprise-grade networking, multi-cloud architecture, Zero-Trust cybersecurity, and 24/7 SOC/NOC operations with guaranteed uptime."
  }
];

const SERVICE_CARDS = [
  {
    href: "/services/ai",
    pill: "AI & ML",
    title: "AI & Machine Learning",
    desc: "Custom AI agents, LLM integrations, predictive analytics, and intelligent automation tailored to your business workflows.",
    cta: "Explore AI Solutions",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2a4 4 0 0 1 4 4v2h2a2 2 0 0 1 2 2v6a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4v-6a2 2 0 0 1 2-2h2V6a4 4 0 0 1 4-4z" />
        <circle cx="9" cy="13" r="1" />
        <circle cx="15" cy="13" r="1" />
        <path d="M9 17h6" />
      </svg>
    )
  },
  {
    href: "/services/software-development",
    pill: "Software",
    title: "Custom Software Engineering",
    desc: "End-to-end enterprise software, SaaS platforms, ERP tools, and scalable backend architectures built for reliability.",
    cta: "Software Engineering",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
        <line x1="14" y1="4" x2="10" y2="20" />
      </svg>
    )
  },
  {
    href: "/services/software",
    pill: "Websites",
    title: "Websites & Web Platforms",
    desc: "High-performance Next.js websites, e-commerce storefronts, client portals, and SEO-optimized digital experiences.",
    cta: "Web Development",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <line x1="2" y1="12" x2="22" y2="12" />
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </svg>
    )
  },
  {
    href: "/services/mobile-app",
    pill: "Applications",
    title: "Mobile & App Development",
    desc: "Sleek iOS, Android, and cross-platform applications designed for intuitive UX, offline sync, and enterprise scale.",
    cta: "Application Studio",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
        <line x1="12" y1="18" x2="12.01" y2="18" />
      </svg>
    )
  },
  {
    href: "/services/automation",
    pill: "APIs & DevOps",
    title: "API & Systems Integration",
    desc: "Secure REST & GraphQL APIs, microservices gateways, payment & CRM connectors, and automated CI/CD pipelines.",
    cta: "API & DevOps",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
        <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
      </svg>
    )
  },
  {
    href: "/services/networking",
    pill: "Network & Sec",
    title: "Networking, Cloud & Security",
    desc: "Enterprise LAN/WAN architecture, multi-cloud hosting, Zero-Trust cybersecurity, and 24/7 SOC/NOC monitoring.",
    cta: "Infrastructure Ops",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="2" width="20" height="8" rx="2" ry="2" />
        <rect x="2" y="14" width="20" height="8" rx="2" ry="2" />
        <line x1="6" y1="6" x2="6.01" y2="6" />
        <line x1="6" y1="18" x2="6.01" y2="18" />
      </svg>
    )
  }
];

export default function Home() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % SLIDES.length);
    }, 5500);
    return () => clearInterval(timer);
  }, []);

  const current = SLIDES[activeSlide];

  return (
    <main>
      <div className="page active" id="page-home">
        {/*  HERO  */}
        <section className="hero">
          <div className="hero-slider">
            {SLIDES.map((slide, i) => (
              <div
                key={i}
                className={`hero-slide ${i === activeSlide ? "active" : ""}`}
                style={{
                  position: "absolute",
                  inset: 0,
                  backgroundImage: `url('${slide.url}')`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  backgroundRepeat: "no-repeat",
                  opacity: i === activeSlide ? 1 : 0,
                  transition: "opacity 1.2s cubic-bezier(0.4, 0, 0.2, 1)",
                  zIndex: 1,
                  pointerEvents: "none"
                }}
              ></div>
            ))}
          </div>
          <div
            className="hero-video-overlay"
            style={{
              position: "absolute",
              inset: 0,
              background:
                "radial-gradient(circle at 50% 50%, rgba(20, 184, 166, 0.18), transparent 60%), linear-gradient(135deg, rgba(2, 24, 52, 0.78) 0%, rgba(1, 15, 30, 0.88) 100%)",
              zIndex: 2,
              pointerEvents: "none"
            }}
          ></div>

          <div className="hero-content" key={activeSlide}>
            <div className="hero-badge">
              <span className="dot"></span>
              {current.badge}
            </div>
            <h1 className="hero-title">{current.title}</h1>
            <p className="hero-desc">{current.desc}</p>
            <div className="hero-actions">
              <Link href="/services" className="btn-primary">
                Explore Our Solutions →
              </Link>
              <Link href="/contact" className="btn-secondary">
                Get Free Consultation
              </Link>
            </div>
            <div className="hero-stats">
              <div className="stat-item">
                <div className="stat-num">10<span>+</span></div>
                <div className="stat-label">Years Tech Engineering</div>
              </div>
              <div className="stat-item">
                <div className="stat-num">500<span>+</span></div>
                <div className="stat-label">Apps, AI &amp; Networks Built</div>
              </div>
              <div className="stat-item">
                <div className="stat-num">99.9<span>%</span></div>
                <div className="stat-label">Uptime &amp; API SLA</div>
              </div>
            </div>

            <div
              style={{
                display: "flex",
                justifyContent: "center",
                gap: "10px",
                marginTop: "28px"
              }}
              aria-label="Hero slide controls"
            >
              {SLIDES.map((slide, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setActiveSlide(i)}
                  aria-label={`Show slide ${i + 1}: ${slide.badge}`}
                  style={{
                    width: i === activeSlide ? "32px" : "10px",
                    height: "10px",
                    borderRadius: "999px",
                    border: "none",
                    cursor: "pointer",
                    background:
                      i === activeSlide
                        ? "var(--green)"
                        : "rgba(255, 255, 255, 0.35)",
                    transition: "all 0.3s ease"
                  }}
                />
              ))}
            </div>
          </div>
        </section>

        {/*  TRUST BAR  */}
        <div className="trust-bar">
          <div className="trust-inner">
            <span className="trust-label">Full-Stack Technology Ecosystem</span>
            <div className="trust-items">
              <div className="trust-slider">
                {[0, 1].map((dup) => (
                  <React.Fragment key={dup}>
                    <div className="brand-card">
                      <div className="brand-icon-box">
                        <img src="/AWS.png" alt="AWS Cloud" className="brand-icon" />
                      </div>
                      <span className="brand-name">AWS Cloud</span>
                    </div>
                    <div className="brand-card">
                      <div className="brand-icon-box">
                        <img src="/azure.png" alt="Microsoft Azure" className="brand-icon" />
                      </div>
                      <span className="brand-name">Microsoft Azure</span>
                    </div>
                    <div className="brand-card">
                      <div className="brand-icon-box">
                        <img src="https://cdn.simpleicons.org/openai/0F172A" alt="AI & LLMs" className="brand-icon" />
                      </div>
                      <span className="brand-name">AI &amp; LLM Stack</span>
                    </div>
                    <div className="brand-card">
                      <div className="brand-icon-box">
                        <img src="https://cdn.simpleicons.org/nextdotjs/0F172A" alt="Next.js" className="brand-icon" />
                      </div>
                      <span className="brand-name">Next.js &amp; Web</span>
                    </div>
                    <div className="brand-card">
                      <div className="brand-icon-box">
                        <img src="https://cdn.simpleicons.org/docker/2496ED" alt="Docker & APIs" className="brand-icon" />
                      </div>
                      <span className="brand-name">APIs &amp; Containers</span>
                    </div>
                    <div className="brand-card">
                      <div className="brand-icon-box">
                        <img src="https://cdn.simpleicons.org/cisco/126BC5" alt="Cisco" className="brand-icon" />
                      </div>
                      <span className="brand-name">Cisco Systems</span>
                    </div>
                    <div className="brand-card">
                      <div className="brand-icon-box">
                        <img src="https://cdn.simpleicons.org/fortinet/EE3124" alt="Fortinet" className="brand-icon" />
                      </div>
                      <span className="brand-name">Fortinet Security</span>
                    </div>
                  </React.Fragment>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/*  SERVICES PREVIEW  */}
        <section className={`${styles.section} ${styles.sectionAlt}`}>
          <div className={styles.container}>
            <div className={styles.sectionHeader}>
              <span className={styles.tag}>What We Build &amp; Manage</span>
              <h2 className={styles.heading}>
                Complete <span className={styles.headingAccent}>AI, Software, Web</span> &amp; Network Solutions
              </h2>
              <p className={styles.subtitle}>
                From intelligent AI systems, custom software, responsive websites, and mobile apps to high-throughput APIs and resilient network infrastructure — we power your entire digital stack.
              </p>
            </div>

            <div className={styles.servicesGrid}>
              {SERVICE_CARDS.map((item) => (
                <Link key={item.href} href={item.href} className={styles.serviceCard}>
                  <div>
                    <div className={styles.serviceTop}>
                      <div className={styles.serviceIcon}>{item.icon}</div>
                      <span className={styles.servicePill}>{item.pill}</span>
                    </div>
                    <h3 className={styles.serviceTitle}>{item.title}</h3>
                    <p className={styles.serviceDesc}>{item.desc}</p>
                  </div>
                  <span className={styles.serviceCta}>{item.cta} →</span>
                </Link>
              ))}
            </div>

            <div className={styles.centerBtnWrap}>
              <Link href="/services" className="btn-primary">
                Explore All Services →
              </Link>
            </div>
          </div>
        </section>

        {/*  ANIMATED 10-TECHNOLOGY ECOSYSTEM  */}
        <TechEcosystemAnimation />

        {/* ── VISUAL SECTION 1: SOFTWARE, WEBSITES & APPLICATIONS ── */}
        <section className={`${styles.section} ${styles.sectionWhite}`}>
          <div className={styles.container}>
            <div className={styles.splitGrid}>
              <div className={styles.mediaFrame}>
                <img
                  src="/banner-software-apps.jpg"
                  alt="Custom Software, Websites & Mobile Applications"
                  className={styles.mediaImg}
                />
                <div className={styles.floatPill}>
                  <span className={styles.floatDot}></span>
                  Next.js • Mobile Apps • Enterprise SaaS
                </div>
              </div>
              <div>
                <span className={styles.tag}>Digital Product Studio</span>
                <h2 className={styles.splitTitle}>
                  Custom <span className={styles.headingAccent}>Software, Websites</span> &amp; Apps
                </h2>
                <p className={styles.splitDesc}>
                  We design and ship modern digital products that turn complex operations into intuitive experiences — from fast corporate websites and e-commerce engines to full-featured SaaS software and mobile apps.
                </p>
                <div className={styles.featureList}>
                  {[
                    "Responsive, SEO-ready websites built on Next.js & modern cloud stacks.",
                    "Cross-platform iOS, Android, and desktop applications tailored to users.",
                    "Custom enterprise software, dashboards, and role-based portals."
                  ].map((text, i) => (
                    <div key={i} className={styles.lightFeature}>
                      <span className={styles.lightCheck}>✓</span>
                      <span>{text}</span>
                    </div>
                  ))}
                </div>
                <Link href="/services/software-development" className="btn-primary">
                  Explore Software &amp; Apps →
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ── VISUAL SECTION 2 (DARK TECH): AI & API ECOSYSTEMS ── */}
        <section className={styles.darkShowcase}>
          <div className={styles.container} style={{ position: "relative", zIndex: 2 }}>
            <div className={styles.splitGrid}>
              <div>
                <span className={`${styles.tag} ${styles.tagDark}`}>AI &amp; Connected APIs</span>
                <h2 className={`${styles.splitTitle} ${styles.splitTitleDark}`}>
                  Intelligent <span style={{ color: "#44d8c9" }}>AI Workflows</span> &amp; APIs
                </h2>
                <p className={`${styles.splitDesc} ${styles.splitDescDark}`}>
                  Supercharge your applications with production-grade AI models and rock-solid APIs. We connect your databases, CRMs, payment gateways, and AI copilots through secure, low-latency microservices.
                </p>
                <div className={styles.featureList}>
                  {[
                    "Custom AI chatbots, RAG knowledge bases & workflow automation.",
                    "High-throughput REST, GraphQL & webhook API architectures.",
                    "Automated testing, rate-limiting, OAuth2 security & observability."
                  ].map((text, i) => (
                    <div key={i} className={styles.darkFeature}>
                      <span className={styles.darkCheck}>✓</span>
                      <span>{text}</span>
                    </div>
                  ))}
                </div>
                <Link href="/services/ai" className="btn-primary">
                  Explore AI &amp; API Engineering →
                </Link>
              </div>
              <div className={`${styles.mediaFrame} ${styles.mediaFrameDark}`}>
                <img
                  src="/banner-ai-intelligence.jpg"
                  alt="AI Intelligence & API Architecture"
                  className={styles.mediaImg}
                />
                <div className={styles.floatPill}>
                  <span className={styles.floatDot}></span>
                  LLMs • REST &amp; GraphQL • Microservices
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── VISUAL SECTION 3: NETWORKING, CLOUD & CYBER SECURITY ── */}
        <section className={`${styles.section} ${styles.sectionWhite}`}>
          <div className={styles.container}>
            <div className={styles.splitGrid}>
              <div className={styles.mediaFrame}>
                <img
                  src="/banner-network-infra.jpg"
                  alt="Enterprise Networking, Cloud & Cyber Security"
                  className={styles.mediaImg}
                />
                <div className={styles.floatPill}>
                  <span className={styles.floatDot}></span>
                  99.9% Uptime • 24/7 SOC &amp; NOC
                </div>
              </div>
              <div>
                <span className={styles.tag}>Infrastructure &amp; Defense</span>
                <h2 className={styles.splitTitle}>
                  Enterprise <span className={styles.headingAccent}>Networking</span> &amp; Cyber Security
                </h2>
                <p className={styles.splitDesc}>
                  Keep every application, API, and branch office connected and protected. We engineer redundant multi-cloud networks, Zero-Trust firewalls, and round-the-clock SOC/NOC visibility.
                </p>
                <div className={styles.featureList}>
                  {[
                    "High-density server hubs, SD-WAN & multi-cloud networking.",
                    "Zero-Trust access perimeters & next-generation firewall defense.",
                    "24/7/365 proactive SOC/NOC monitoring with rapid incident response."
                  ].map((text, i) => (
                    <div key={i} className={styles.lightFeature}>
                      <span className={styles.lightCheck}>✓</span>
                      <span>{text}</span>
                    </div>
                  ))}
                </div>
                <Link href="/services/security" className="btn-primary">
                  Explore Network &amp; Security →
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/*  WHY CHOOSE US  */}
        <section className={`${styles.section} ${styles.sectionAlt}`}>
          <div className={styles.container}>
            <div className={styles.whyGrid}>
              <div>
                <span className={`${styles.tag} ${styles.tagTeal}`}>Why DigNep</span>
                <h2 className={styles.splitTitle}>
                  One Partner for <span className={styles.headingAccent}>Code, AI</span> &amp; Infrastructure
                </h2>
                <p className={styles.subtitle}>
                  Instead of juggling separate agencies for software, websites, APIs, AI, and networking, DigNep delivers unified engineering from the server rack to the user interface.
                </p>
                <div className={styles.whyFeatures}>
                  <div className={styles.whyCard}>
                    <div className={styles.whyIcon}>⚡</div>
                    <div>
                      <h4 className={styles.whyCardTitle}>Full-Stack Delivery Under One Roof</h4>
                      <p className={styles.whyCardDesc}>Cross-functional teams covering AI, web &amp; mobile apps, backend APIs, cloud DevOps, and enterprise networking.</p>
                    </div>
                  </div>
                  <div className={styles.whyCard}>
                    <div className={styles.whyIcon}>🛡️</div>
                    <div>
                      <h4 className={styles.whyCardTitle}>Security-First Engineering</h4>
                      <p className={styles.whyCardDesc}>Zero-Trust architecture, encrypted APIs, and 24/7 SOC/NOC monitoring baked into every deployment.</p>
                    </div>
                  </div>
                  <div className={styles.whyCard}>
                    <div className={styles.whyIcon}>🌐</div>
                    <div>
                      <h4 className={styles.whyCardTitle}>Built to Scale Globally</h4>
                      <p className={styles.whyCardDesc}>Cloud-native microservices and high-availability network topologies engineered for 99.9% uptime.</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className={styles.metricsGrid}>
                <div className={`${styles.metricCard} ${styles.metricCardAccent}`}>
                  <div className={styles.metricNum}>10<span>+</span></div>
                  <div className={styles.metricLabel}>Years Engineering</div>
                </div>
                <div className={styles.metricCard}>
                  <div className={styles.metricNum}>500<span>+</span></div>
                  <div className={styles.metricLabel}>Apps, Sites &amp; Nodes</div>
                </div>
                <div className={styles.metricCard}>
                  <div className={styles.metricNum}>99.9<span>%</span></div>
                  <div className={styles.metricLabel}>API &amp; Network SLA</div>
                </div>
                <div className={`${styles.metricCard} ${styles.metricCardAccent}`}>
                  <div className={styles.metricNum}>12<span>+</span></div>
                  <div className={styles.metricLabel}>Tech Specializations</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/*  PARTNERSHIP & TECH MATRIX  */}
        <section className={`${styles.section} ${styles.sectionWhite}`}>
          <div className={styles.container}>
            <div className={styles.sectionHeader}>
              <span className={styles.tag}>Capability Matrix</span>
              <h2 className={styles.heading}>
                Modern <span className={styles.headingAccent}>Technology</span> Stack
              </h2>
              <p className={styles.subtitle}>
                We combine leading AI frameworks, web &amp; mobile stacks, API gateways, and enterprise cloud/network platforms into cohesive solutions.
              </p>
            </div>

            <div className="partnership-matrix-container">
              <table className="partnership-matrix">
                <thead>
                  <tr>
                    <th className="matrix-header-cell">
                      <h3 style={{ fontSize: "20px", fontWeight: "900", color: "var(--navy-dark)" }}>
                        Capabilities
                      </h3>
                      <p style={{ fontSize: "13px", color: "var(--text-muted)", fontWeight: "500" }}>
                        Full-Stack Delivery
                      </p>
                    </th>
                    {[
                      { name: "AI & Python", icon: "python", color: "3776AB" },
                      { name: "Next.js & Web", icon: "nextdotjs", color: "0F172A" },
                      { name: "APIs & Docker", icon: "docker", color: "2496ED" },
                      { name: "AWS Cloud", isLocal: true, src: "/AWS.png" },
                      { name: "Cisco & Sec", icon: "cisco", color: "126BC5" }
                    ].map((vendor, i) => (
                      <th key={i} className="matrix-header-cell">
                        <img
                          src={
                            vendor.isLocal
                              ? vendor.src
                              : `https://cdn.simpleicons.org/${vendor.icon}/${vendor.color}`
                          }
                          alt={vendor.name}
                          className="matrix-vendor-logo"
                          style={vendor.isLocal ? { filter: "none", opacity: 1 } : {}}
                        />
                        <span className="matrix-vendor-name">{vendor.name}</span>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[
                    {
                      title: "AI & Intelligent Automation",
                      desc: "LLM copilots, RAG pipelines, and predictive analytics.",
                      checks: [true, true, true, true, false]
                    },
                    {
                      title: "Websites, Software & Apps",
                      desc: "Responsive web platforms, SaaS tools, and mobile apps.",
                      checks: [true, true, true, true, false]
                    },
                    {
                      title: "API & Microservices",
                      desc: "REST/GraphQL endpoints, webhooks, and cloud integrations.",
                      checks: [true, true, true, true, true]
                    },
                    {
                      title: "Cloud & Enterprise Networking",
                      desc: "Multi-cloud deployment, SD-WAN, and 24/7 SOC/NOC.",
                      checks: [false, false, true, true, true]
                    }
                  ].map((row, i) => (
                    <tr key={i} className="matrix-row">
                      <td className="matrix-label-cell">
                        <span className="matrix-feature-title">{row.title}</span>
                        <span className="matrix-feature-desc">{row.desc}</span>
                      </td>
                      {row.checks.map((check, j) => (
                        <td key={j} className="matrix-check-cell">
                          {check && (
                            <div className="matrix-check">
                              <svg
                                width="14"
                                height="14"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="4"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              >
                                <polyline points="20 6 9 17 4 12" />
                              </svg>
                            </div>
                          )}
                        </td>
                      ))}
                    </tr>
                  ))}
                  <tr>
                    <td className="matrix-footer-cell">
                      <span
                        style={{
                          fontSize: "12px",
                          fontWeight: "800",
                          color: "var(--mid-gray)",
                          textTransform: "uppercase"
                        }}
                      >
                        Explore Practice
                      </span>
                    </td>
                    {[
                      "/services/ai",
                      "/services/software",
                      "/services/automation",
                      "/services/cloud",
                      "/services/networking"
                    ].map((url, i) => (
                      <td key={i} className="matrix-footer-cell">
                        <Link href={url} className="matrix-learn-btn">
                          Learn more
                          <svg
                            width="12"
                            height="12"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="3"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <line x1="5" y1="12" x2="19" y2="12" />
                            <polyline points="12 5 19 12 12 19" />
                          </svg>
                        </Link>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/*  HOW WE WORK  */}
        <section className={`${styles.section} ${styles.sectionAlt}`}>
          <div className={styles.container}>
            <div className={styles.sectionHeader}>
              <span className={styles.tag}>Our Process</span>
              <h2 className={styles.heading}>
                How We <span className={styles.headingAccent}>Deliver</span> Excellence
              </h2>
              <p className={styles.subtitle}>
                A proven 4-step methodology that ensures every software, AI, API, and network project is delivered on time and built to scale.
              </p>
            </div>

            <div className={styles.processGrid}>
              {[
                {
                  num: "01",
                  title: "Discovery & Assessment",
                  desc: "We audit your workflows, software stack, and infrastructure to identify high-impact opportunities for AI, apps, and network optimization."
                },
                {
                  num: "02",
                  title: "Architecture & Design",
                  desc: "Our engineers blueprint the UI/UX, API contracts, AI pipelines, security layers, and network topology aligned with your goals."
                },
                {
                  num: "03",
                  title: "Build & Integration",
                  desc: "Agile development, automated testing, and zero-downtime deployment across web, mobile, cloud APIs, and enterprise networks."
                },
                {
                  num: "04",
                  title: "Monitor & Scale",
                  desc: "Continuous 24/7 observability, proactive maintenance, and iterative improvements to keep your digital ecosystem performing at peak."
                }
              ].map((step) => (
                <div key={step.num} className={styles.processCard}>
                  <div className={styles.processNum}>{step.num}</div>
                  <h3 className={styles.processTitle}>{step.title}</h3>
                  <p className={styles.processDesc}>{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/*  TESTIMONIALS  */}
        <section className={`${styles.section} ${styles.sectionWhite}`}>
          <div className={styles.container}>
            <div className={styles.sectionHeader}>
              <span className={styles.tag}>Client Reviews</span>
              <h2 className={styles.heading}>
                What Our <span className={styles.headingAccent}>Clients</span> Say
              </h2>
              <p className={styles.subtitle}>
                Trusted by fast-growing startups, enterprises, and global organizations.
              </p>
            </div>

            <div className={styles.testimonialsGrid}>
              <div className={styles.testimonialCard}>
                <div>
                  <div className={styles.stars}>★★★★★</div>
                  <p className={styles.testimonialText}>
                    &quot;DigNep completely transformed our office network infrastructure. The team was professional, efficient, and the new system has dramatically improved our productivity. Their support is outstanding.&quot;
                  </p>
                </div>
                <div className={styles.authorRow}>
                  <div
                    className={styles.avatar}
                    style={{ background: "linear-gradient(135deg, #034ea2, #0ea5e9)" }}
                  >
                    RK
                  </div>
                  <div>
                    <div className={styles.authorName}>Robert K.</div>
                    <div className={styles.authorRole}>Director, Global Logistics Corp.</div>
                  </div>
                </div>
              </div>

              <div className={styles.testimonialCard}>
                <div>
                  <div className={styles.stars}>★★★★★</div>
                  <p className={styles.testimonialText}>
                    &quot;The cybersecurity audit and custom API integrations delivered by DigNep gave us complete peace of mind. They connected our clinical portals securely and automated our reporting within weeks.&quot;
                  </p>
                </div>
                <div className={styles.authorRow}>
                  <div
                    className={styles.avatar}
                    style={{ background: "linear-gradient(135deg, #0d8c7f, #14b8a6)" }}
                  >
                    SP
                  </div>
                  <div>
                    <div className={styles.authorName}>Sarah P.</div>
                    <div className={styles.authorRole}>IT Manager, HealthCity Networks</div>
                  </div>
                </div>
              </div>

              <div className={styles.testimonialCard}>
                <div>
                  <div className={styles.stars}>★★★★★</div>
                  <p className={styles.testimonialText}>
                    &quot;Our e-commerce website and mobile app built by DigNep perform excellently. Sales have increased 40% since launch. Their software team truly understands business needs.&quot;
                  </p>
                </div>
                <div className={styles.authorRow}>
                  <div
                    className={styles.avatar}
                    style={{ background: "linear-gradient(135deg, #8b4513, #c47a3a)" }}
                  >
                    BT
                  </div>
                  <div>
                    <div className={styles.authorName}>Benjamin T.</div>
                    <div className={styles.authorRole}>Owner, Artisan Worldwide</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/*  CTA  */}
        <section className={`${styles.section} ${styles.sectionAlt}`}>
          <div className={styles.container}>
            <div className={styles.ctaCard}>
              <div className={styles.ctaInner}>
                <h2 className={styles.ctaTitle}>
                  Ready to Build Your Next <span>Digital Solution?</span>
                </h2>
                <p className={styles.ctaDesc}>
                  Whether you need AI automation, custom software, a high-converting website, a mobile app, scalable APIs, or enterprise networking — get a free consultation tailored to your goals.
                </p>
                <div className={styles.ctaActions}>
                  <Link href="/contact" className="btn-primary">
                    Get Free Consultation →
                  </Link>
                  <a href="tel:9828031562" className="btn-secondary">
                    📞 Call: 9828031562
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
      {/*  SCROLL TOP  */}
      <button
        className="scroll-top"
        id="scrollTop"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        ↑
      </button>
    </main>
  );
}
