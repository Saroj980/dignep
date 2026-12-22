"use client";
import React from 'react';
import Link from 'next/link';

const IconMission = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>
);
const IconVision = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
);
const IconInnovation = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A5 5 0 0 0 8 8c0 1.3.5 2.6 1.5 3.5.8.8 1.3 1.5 1.5 2.5"/><line x1="9" y1="18" x2="15" y2="18"/><line x1="10" y1="22" x2="14" y2="22"/></svg>
);
const IconIntegrity = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m12 15 2 2 4-4"/><rect x="3" y="4" width="18" height="16" rx="2"/></svg>
);
const IconImpact = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4.5c1.62-1.63 5-2.5 5-2.5"/><path d="M12 15v5s3.03-.55 4.5-2c1.63-1.62 2.5-5 2.5-5"/></svg>
);
const IconBrain = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2a4 4 0 0 1 4 4v2h2a2 2 0 0 1 2 2v6a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4v-6a2 2 0 0 1 2-2h2V6a4 4 0 0 1 4-4z"/><circle cx="9" cy="13" r="1"/><circle cx="15" cy="13" r="1"/></svg>
);
const IconCode = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>
);
const IconCloud = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/></svg>
);
const IconShield = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
);

export default function AboutPage() {
  return (
    <main>
      <div className="page active" id="page-about">

        {/* ── 1. ABOUT HERO ── */}
        <section className="sp-hero">
          <div className="sp-hero-bg-grid" />
          <div className="container sp-hero-inner">
            <div className="text-left">
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
                <span style={{ width: '36px', height: '2px', background: 'var(--green)' }}></span>
                <span style={{ color: 'var(--green-dark)', fontWeight: '800', letterSpacing: '1.8px', textTransform: 'uppercase', fontSize: '12.5px' }}>
                  About DigNep Technologies
                </span>
              </div>
              <h1 className="sp-hero-title">
                Building <span className="highlight">Software, AI</span><br />&amp; Digital Products.
              </h1>
              <p className="sp-hero-desc">
                DigNep is a full-stack technology company operating from Kathmandu and Dhangadhi, serving businesses worldwide. We unite custom software, AI automation, websites, mobile apps, APIs, cloud DevOps, and cybersecurity under one roof.
              </p>
              <div style={{ display: 'flex', gap: '28px', flexWrap: 'wrap', marginBottom: '32px' }}>
                <div>
                  <div style={{ fontSize: '28px', fontWeight: '900', color: 'var(--navy-dark)' }}>5+</div>
                  <div style={{ fontSize: '12px', color: 'var(--blue-dark)', fontWeight: '700', textTransform: 'uppercase' }}>Years Experience</div>
                </div>
                <div style={{ width: '1px', height: '40px', background: 'var(--light-gray)' }}></div>
                <div>
                  <div style={{ fontSize: '28px', fontWeight: '900', color: 'var(--navy-dark)' }}>50+</div>
                  <div style={{ fontSize: '12px', color: 'var(--blue-dark)', fontWeight: '700', textTransform: 'uppercase' }}>Products &amp; Systems</div>
                </div>
                <div style={{ width: '1px', height: '40px', background: 'var(--light-gray)' }}></div>
                <div>
                  <div style={{ fontSize: '28px', fontWeight: '900', color: 'var(--navy-dark)' }}>12+</div>
                  <div style={{ fontSize: '12px', color: 'var(--blue-dark)', fontWeight: '700', textTransform: 'uppercase' }}>Tech Practices</div>
                </div>
              </div>
              <div className="hero-actions">
                <Link href="/contact" className="btn-primary">Start a Project →</Link>
                <Link href="/services" className="btn-secondary">Explore Services</Link>
              </div>
            </div>

            <div className="sp-hero-visual">
              <div className="sp-hero-img-wrap">
                <img src="/bright-software-web.jpg" alt="DigNep Software &amp; Product Engineering" className="sp-hero-img" />
              </div>
            </div>
          </div>
        </section>

        {/* ── 2. OUR STORY, MISSION & VISION ── */}
        <section style={{ padding: '96px 0', background: 'var(--bg-navy)' }}>
          <div className="container">
            <div className="grid-split-hero" style={{ alignItems: 'center', gap: '56px' }}>
              <div>
                <div className="sp-hero-img-wrap">
                  <img src="/bright-ai-automation.jpg" alt="AI &amp; Modern Software Architecture" className="sp-hero-img" />
                </div>
              </div>
              <div className="text-left">
                <span className="section-tag why-tag">Our Story</span>
                <h2 className="section-title why-title" style={{ textAlign: 'left', margin: '16px 0 18px' }}>
                  From Infrastructure Roots to <span className="highlight">Full-Stack Innovation</span>
                </h2>
                <p style={{ color: 'var(--text-body)', fontSize: '16px', lineHeight: '1.8', marginBottom: '26px' }}>
                  DigNep began with a commitment to building rock-solid enterprise systems. Today, we empower startups, SMEs, and global enterprises across every niche—combining clean software architecture, practical AI workflows, high-converting web &amp; mobile apps, and resilient cloud security.
                </p>
                <div className="grid-2-cols" style={{ gap: '20px' }}>
                  <div style={{ padding: '22px', borderRadius: '18px', background: '#ffffff', border: '1px solid rgba(3, 78, 162, 0.08)' }}>
                    <h4 style={{ color: 'var(--navy-dark)', fontWeight: '800', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span style={{ color: 'var(--green-dark)' }}><IconMission /></span> Mission
                    </h4>
                    <p style={{ fontSize: '14px', color: 'var(--text-body)', lineHeight: '1.6' }}>
                      To deliver reliable software, intelligent AI, and secure cloud systems that solve real business bottlenecks.
                    </p>
                  </div>
                  <div style={{ padding: '22px', borderRadius: '18px', background: '#ffffff', border: '1px solid rgba(3, 78, 162, 0.08)' }}>
                    <h4 style={{ color: 'var(--navy-dark)', fontWeight: '800', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span style={{ color: 'var(--blue-dark)' }}><IconVision /></span> Vision
                    </h4>
                    <p style={{ fontSize: '14px', color: 'var(--text-body)', lineHeight: '1.6' }}>
                      To be the most trusted end-to-end engineering partner for ambitious digital brands in Nepal and globally.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── 3. INDUSTRIES & NICHES WE SERVE ── */}
        <section style={{ padding: '96px 0', background: 'var(--white)' }}>
          <div className="container">
            <div style={{ textAlign: 'center', maxWidth: '660px', margin: '0 auto 56px' }}>
              <span className="section-tag">Industries &amp; Niches</span>
              <h2 className="section-title" style={{ marginTop: '12px' }}>
                Built for <span className="highlight">Every Sector</span>
              </h2>
              <p className="section-subtitle" style={{ margin: '0 auto' }}>
                We tailor software, AI, web platforms, and cloud security to the workflows and compliance demands of diverse industries.
              </p>
            </div>

            <div className="grid-3-cols" style={{ gap: '24px' }}>
              {[
                {
                  tag: '01 • MedTech',
                  t: 'Healthcare & MedTech',
                  d: 'Patient booking apps, clinical portals, privacy-first data pipelines, and MedX digital platforms.',
                  img: '/bright-mobile-app.jpg',
                  href: '/services/mobile-app'
                },
                {
                  tag: '02 • Retail',
                  t: 'E-Commerce & Retail',
                  d: 'High-converting Next.js storefronts, mobile shopping apps, payment gateway APIs, and SEO growth.',
                  img: '/bright-seo-marketing.jpg',
                  href: '/services/seo'
                },
                {
                  tag: '03 • Finance',
                  t: 'FinTech & Banking',
                  d: 'Real-time analytics dashboards, encrypted REST/GraphQL APIs, and Zero-Trust security audits.',
                  img: '/bright-software-web.jpg',
                  href: '/services/software-development'
                },
                {
                  tag: '04 • SaaS',
                  t: 'SaaS & Startups',
                  d: 'Rapid MVP engineering, multi-tenant web apps, AI copilots, and scalable AWS/Azure architectures.',
                  img: '/bright-ai-automation.jpg',
                  href: '/services/ai'
                },
                {
                  tag: '05 • Supply Chain',
                  t: 'Logistics & Operations',
                  d: 'Fleet tracking portals, inventory ERPs, automated reporting, and multi-branch SD-WAN connectivity.',
                  img: '/bright-cloud-security.jpg',
                  href: '/services/cloud'
                },
                {
                  tag: '06 • EdTech',
                  t: 'Education & Institutions',
                  d: 'Learning management platforms, campus portals, hands-on IT training, and resilient campus networks.',
                  img: '/web-dev-workspace.png',
                  href: '/training'
                }
              ].map((niche, i) => (
                <Link key={i} href={niche.href} className="sector-card">
                  <div>
                    <div className="sector-img-wrap">
                      <img src={niche.img} alt={niche.t} className="sector-img" />
                    </div>
                    <div className="sector-body">
                      <span className="sector-badge">{niche.tag}</span>
                      <h3 style={{ fontSize: '19px', fontWeight: '800', color: 'var(--navy-dark)', marginBottom: '8px' }}>{niche.t}</h3>
                      <p style={{ fontSize: '14.5px', color: 'var(--text-body)', lineHeight: '1.65', marginBottom: '16px' }}>{niche.d}</p>
                    </div>
                  </div>
                  <div className="sector-body">
                    <span style={{ fontSize: '13.5px', fontWeight: '700', color: 'var(--green-dark)' }}>Explore Solutions →</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ── 4. MULTIDISCIPLINARY TEAMS ── */}
        <section style={{ padding: '96px 0', background: 'linear-gradient(135deg, #021834 0%, #032c5c 100%)', color: '#fff' }}>
          <div className="container">
            <div style={{ textAlign: 'center', maxWidth: '640px', margin: '0 auto 56px' }}>
              <span className="section-tag" style={{ background: 'rgba(20, 184, 166, 0.18)', color: '#44d8c9' }}>Our Engineering Guilds</span>
              <h2 className="section-title" style={{ color: '#fff', marginTop: '12px' }}>
                The Specialists Behind <span style={{ color: '#44d8c9' }}>DigNep</span>
              </h2>
              <p style={{ color: 'rgba(226, 232, 240, 0.85)', fontSize: '16px', lineHeight: '1.7' }}>
                Four specialized engineering teams collaborating seamlessly from product design to 24/7 production operations.
              </p>
            </div>

            <div className="grid-4-cols" style={{ gap: '22px' }}>
              {[
                { n: 'AI & Data Science', r: 'LLMs, RAG & Automation', d: 'Building smart copilots, predictive models, and automated data workflows.', i: <IconBrain />, c: '#14b8a6' },
                { n: 'Software & App Studio', r: 'Web, Mobile & APIs', d: 'Shipping Next.js platforms, iOS/Android apps, and scalable backend APIs.', i: <IconCode />, c: '#0ea5e9' },
                { n: 'Cloud & DevOps', r: 'AWS, Azure & CI/CD', d: 'Automating containerized deployments, observability, and zero-downtime releases.', i: <IconCloud />, c: '#38bdf8' },
                { n: 'Security & NetOps', r: 'Zero-Trust & 24/7 SOC', d: 'Protecting applications, endpoints, and enterprise networks around the clock.', i: <IconShield />, c: '#44d8c9' }
              ].map((team, i) => (
                <div key={i} style={{ background: 'rgba(255,255,255,0.06)', padding: '30px 24px', borderRadius: '22px', border: '1px solid rgba(255,255,255,0.12)' }}>
                  <div style={{ width: '48px', height: '48px', borderRadius: '14px', background: 'rgba(20, 184, 166, 0.16)', color: team.c, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '18px' }}>
                    {team.i}
                  </div>
                  <h3 style={{ fontSize: '18px', fontWeight: '800', marginBottom: '6px', color: '#fff' }}>{team.n}</h3>
                  <div style={{ fontSize: '12.5px', color: '#44d8c9', fontWeight: '700', marginBottom: '12px' }}>{team.r}</div>
                  <p style={{ fontSize: '14px', color: 'rgba(226, 232, 240, 0.8)', lineHeight: '1.6' }}>{team.d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── 5. CORE VALUES ── */}
        <section style={{ padding: '96px 0', background: 'var(--white)' }}>
          <div className="container">
            <div style={{ textAlign: 'center', marginBottom: '52px' }}>
              <span className="section-tag">How We Think</span>
              <h2 className="section-title" style={{ marginTop: '12px' }}>
                Our Core <span className="highlight">Principles</span>
              </h2>
            </div>
            <div className="grid-3-cols" style={{ gap: '24px' }}>
              {[
                { t: 'Innovation With Purpose', d: 'We adopt modern AI, frameworks, and cloud tooling only where they create real speed, clarity, and reliability.', i: <IconInnovation /> },
                { t: 'Radical Transparency', d: 'Clear milestones, clean documented codebases, and honest engineering guidance from day one.', i: <IconIntegrity /> },
                { t: 'Measurable Impact', d: 'Every website, app, API, and system we ship is measured by uptime, conversion, and operational efficiency.', i: <IconImpact /> }
              ].map((val, i) => (
                <div key={i} style={{ padding: '34px', background: 'var(--bg-navy)', borderRadius: '22px', border: '1px solid rgba(15,23,42,0.06)' }}>
                  <div style={{ width: '46px', height: '46px', borderRadius: '12px', background: 'rgba(3, 78, 162, 0.08)', color: 'var(--navy)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '18px' }}>
                    {val.i}
                  </div>
                  <h3 style={{ fontSize: '20px', fontWeight: '800', color: 'var(--navy-dark)', marginBottom: '10px' }}>{val.t}</h3>
                  <p style={{ color: 'var(--text-body)', fontSize: '14.5px', lineHeight: '1.65' }}>{val.d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── 6. OFFICES & CTA ── */}
        <section style={{ padding: '80px 0', background: 'var(--bg-navy)' }}>
          <div className="container">
            <div style={{ borderRadius: '32px', padding: '64px 36px', background: 'linear-gradient(135deg, #021d40 0%, #034EA2 65%, #063970 100%)', textAlign: 'center', color: '#fff', boxShadow: '0 24px 60px rgba(2, 36, 77, 0.18)' }}>
              <h2 style={{ fontSize: 'clamp(1.8rem, 3vw, 2.5rem)', fontWeight: '900', marginBottom: '14px' }}>
                Let&apos;s Build Something <span style={{ color: '#44d8c9' }}>Remarkable</span>
              </h2>
              <p style={{ color: 'rgba(226, 232, 240, 0.9)', maxWidth: '640px', margin: '0 auto 28px', fontSize: '16px', lineHeight: '1.7' }}>
                Visit us in Kathmandu (Subarna Marg, Buddhanagar - 10, New Baneshwor) or Dhangadhi -04, or reach our team directly at contact@dignep.com.
              </p>
              <div className="hero-actions" style={{ justifyContent: 'center' }}>
                <Link href="/contact" className="btn-primary">Start a Project →</Link>
                <a href="mailto:contact@dignep.com" className="btn-secondary">✉️ contact@dignep.com</a>
                <Link href="/training" className="btn-secondary">View Training</Link>
              </div>
            </div>
          </div>
        </section>

      </div>
    </main>
  );
}
