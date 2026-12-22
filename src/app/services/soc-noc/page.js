"use client";
import React from 'react';
import Link from 'next/link';
import { RelatedBlogs } from '@/components/BlogComponents';
import { blogs } from '@/data/blogs';

const IconShield = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
);
const IconNOC = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><line x1="12" y1="3" x2="12" y2="21"/><line x1="3" y1="12" x2="21" y2="12"/></svg>
);
const IconActivity = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>
);
const IconAlert = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
);
const IconZap = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
);

export default function SocNocServicePage() {
  return (
    <main style={{ background: '#fff', color: '#034EA2' }}>
      <div className="page active" id="page-service-soc-noc">

        {/* ── 1. SOC & NOC HERO ── */}
        <section className="sp-hero">
          <div className="sp-hero-bg-grid" />
          <div className="container sp-hero-inner">
            <div className="text-left">
              <div className="section-tag why-tag mb-16" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                <IconShield />
                <span>24/7/365 Observability &amp; Defense</span>
              </div>
              <h1 className="sp-hero-title">
                Unified <span className="highlight">SOC &amp; NOC</span><br />Operations.
              </h1>
              <p className="sp-hero-desc">
                Keep your apps, APIs, cloud workloads, and networks online and protected around the clock. We combine real-time SIEM threat detection with proactive performance monitoring.
              </p>
              <div className="hero-actions">
                <Link href="/contact" className="btn-primary">Connect With Experts →</Link>
                <a href="#pillars" className="btn-secondary">Explore Capabilities</a>
              </div>
            </div>

            <div className="sp-hero-visual">
              <div className="sp-hero-img-wrap">
                <img src="/bright-cloud-security.jpg" alt="SOC &amp; NOC Cloud &amp; Security Operations" className="sp-hero-img" />
              </div>
            </div>
          </div>
        </section>

        {/* ── 2. CAPABILITY PILLARS ── */}
        <section id="pillars" style={{ padding: '96px 0', background: 'var(--bg-deep)' }}>
          <div className="container">
            <div style={{ textAlign: 'center', maxWidth: '640px', margin: '0 auto 56px' }}>
              <span className="section-tag">Core Operations</span>
              <h2 className="section-title" style={{ marginTop: '12px' }}>
                Always-On <span className="highlight">Protection &amp; Uptime</span>
              </h2>
              <p className="section-subtitle" style={{ margin: '0 auto' }}>
                Unified security and infrastructure operations built to detect anomalies before they impact your users.
              </p>
            </div>

            <div className="grid-3-cols" style={{ gap: '24px' }}>
              {[
                { t: 'Security Operations (SOC)', d: '24/7 threat hunting, SIEM log correlation, vulnerability triage, and rapid incident containment.', i: <IconShield /> },
                { t: 'Network & App Ops (NOC)', d: 'Continuous uptime checks for APIs, cloud servers, databases, and enterprise network links.', i: <IconNOC /> },
                { t: 'Live Telemetry & SLAs', d: 'Transparent executive dashboards, automated escalation, and real-time latency diagnostics.', i: <IconActivity /> }
              ].map((pillar, i) => (
                <div key={i} style={{ padding: '36px 30px', background: '#ffffff', borderRadius: '24px', border: '1px solid rgba(3, 78, 162, 0.08)', boxShadow: '0 8px 24px rgba(3, 78, 162, 0.04)' }}>
                  <div style={{ width: '50px', height: '50px', borderRadius: '14px', background: 'rgba(14, 165, 233, 0.1)', color: 'var(--blue-dark)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '22px' }}>
                    {pillar.i}
                  </div>
                  <h3 style={{ fontSize: '20px', fontWeight: '800', color: 'var(--navy-dark)', marginBottom: '12px' }}>{pillar.t}</h3>
                  <p style={{ color: 'var(--text-body)', lineHeight: '1.7', fontSize: '15px' }}>{pillar.d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── 3. REAL-TIME TELEMETRY OVERVIEW ── */}
        <section style={{ padding: '96px 0', background: 'var(--white)' }}>
          <div className="container">
            <div className="grid-split-hero" style={{ alignItems: 'center', gap: '56px' }}>
              <div>
                <div className="sp-hero-img-wrap">
                  <img src="/bright-software-web.jpg" alt="Real-Time Telemetry &amp; Observability Dashboard" className="sp-hero-img" />
                </div>
              </div>
              <div className="text-left">
                <span className="section-tag why-tag mb-16">Proactive Observability</span>
                <h2 className="section-title" style={{ textAlign: 'left', marginTop: '10px' }}>
                  Absolute Control, <span className="highlight">Complete Vigilance.</span>
                </h2>
                <p className="section-subtitle" style={{ textAlign: 'left', marginLeft: '0', marginBottom: '28px' }}>
                  We don&apos;t wait for outages or security incidents to be reported by customers. Automated anomaly detection and 24/7 engineers resolve issues before downtime occurs.
                </p>
                <div className="grid-2-cols" style={{ gap: '16px' }}>
                  <div style={{ display: 'flex', gap: '12px', alignItems: 'center', padding: '14px 18px', borderRadius: '14px', background: 'var(--off-white)', border: '1px solid rgba(15,23,42,0.06)' }}>
                    <div style={{ color: 'var(--green-dark)' }}><IconZap /></div>
                    <span style={{ fontWeight: '700', fontSize: '14px', color: 'var(--navy-dark)' }}>Automated Containment</span>
                  </div>
                  <div style={{ display: 'flex', gap: '12px', alignItems: 'center', padding: '14px 18px', borderRadius: '14px', background: 'var(--off-white)', border: '1px solid rgba(15,23,42,0.06)' }}>
                    <div style={{ color: 'var(--blue-dark)' }}><IconAlert /></div>
                    <span style={{ fontWeight: '700', fontSize: '14px', color: 'var(--navy-dark)' }}>SIEM &amp; APM Analytics</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── 4. CTA ── */}
        <section style={{ padding: '80px 0', background: 'var(--bg-deep)' }}>
          <div className="container">
            <div style={{ borderRadius: '32px', padding: '64px 36px', background: 'linear-gradient(135deg, #021d40 0%, #034EA2 65%, #063970 100%)', textAlign: 'center', color: '#fff', boxShadow: '0 24px 60px rgba(2, 36, 77, 0.18)' }}>
              <h2 style={{ fontSize: 'clamp(1.8rem, 3vw, 2.5rem)', fontWeight: '900', marginBottom: '16px' }}>
                Ready for <span style={{ color: '#44d8c9' }}>Always-On</span> Monitoring?
              </h2>
              <p style={{ color: 'rgba(226, 232, 240, 0.9)', maxWidth: '580px', margin: '0 auto 32px', fontSize: '16.5px', lineHeight: '1.7' }}>
                Protect your software, cloud APIs, and enterprise networks with 24/7 SOC &amp; NOC coverage.
              </p>
              <Link href="/contact" className="btn-primary">Schedule Consultation →</Link>
            </div>
          </div>
        </section>

        {/* ── 5. RELATED BLOGS ── */}
        <RelatedBlogs
          blogs={blogs.filter(b => b.service === 'networking' || b.service === 'security')}
          serviceName="SOC & NOC"
        />

      </div>
    </main>
  );
}
