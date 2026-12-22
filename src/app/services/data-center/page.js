"use client";
import React from 'react';
import Link from 'next/link';
import { RelatedBlogs } from '@/components/BlogComponents';
import { blogs } from '@/data/blogs';

const IconServer = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="8" x="2" y="2" rx="2" ry="2"/><rect width="20" height="8" x="2" y="14" rx="2" ry="2"/><line x1="6" y1="6" x2="6" y2="6"/><line x1="6" y1="18" x2="6" y2="18"/></svg>
);
const IconDatabase = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>
);
const IconActivity = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>
);
const IconShield = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
);
const IconThermometer = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 14.76V3.5a2.5 2.5 0 0 0-5 0v11.26a4.5 4.5 0 1 0 5 0z"/></svg>
);
const IconZap = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
);

export default function DataCenterServicePage() {
  return (
    <main style={{ background: '#fff', color: '#034EA2' }}>
      <div className="page active" id="page-service-datacenter">

        {/* ── 1. HERO ── */}
        <section className="sp-hero">
          <div className="sp-hero-bg-grid" />
          <div className="container sp-hero-inner">
            <div className="text-left">
              <div className="section-tag why-tag mb-16" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                <IconServer />
                <span>Tier-Ready Cloud &amp; Compute Hubs</span>
              </div>
              <h1 className="sp-hero-title">
                High-Availability <span className="highlight">Data Centers</span><br />for Modern Workloads.
              </h1>
              <p className="sp-hero-desc">
                Power AI clusters, SaaS platforms, and mission-critical enterprise applications with N+1 redundant power, precision cooling, and hybrid cloud interconnectivity.
              </p>
              <div className="hero-actions">
                <Link href="/contact" className="btn-primary">Design Your Infrastructure →</Link>
                <a href="#metrics" className="btn-secondary">View Uptime Metrics</a>
              </div>
            </div>

            <div className="sp-hero-visual">
              <div className="sp-hero-img-wrap">
                <img src="/bright-cloud-security.jpg" alt="Modern Data Center &amp; Cloud Compute Hub" className="sp-hero-img" />
              </div>
            </div>
          </div>
        </section>

        {/* ── 2. PERFORMANCE METRICS STRIP ── */}
        <section id="metrics" style={{ background: 'linear-gradient(135deg, #021d40 0%, #034EA2 100%)', padding: '48px 0', color: '#fff' }}>
          <div className="container">
            <div className="grid-4-cols" style={{ textAlign: 'center', gap: '24px' }}>
              {[
                { val: '99.99%', label: 'Uptime SLA' },
                { val: 'Tier III+', label: 'Design Standards' },
                { val: '1.2 PUE', label: 'Power Efficiency' },
                { val: '24/7/365', label: 'On-Site & Remote Ops' }
              ].map((m, i) => (
                <div key={i} style={{ padding: '16px', borderRadius: '16px', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)' }}>
                  <div style={{ fontSize: '30px', fontWeight: '900', color: '#44d8c9', marginBottom: '4px' }}>{m.val}</div>
                  <div style={{ fontSize: '12px', opacity: 0.85, fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.06em' }}>{m.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── 3. DATA CENTER CAPABILITIES ── */}
        <section style={{ padding: '96px 0', background: 'var(--bg-deep)' }}>
          <div className="container">
            <div style={{ textAlign: 'center', maxWidth: '640px', margin: '0 auto 56px' }}>
              <span className="section-tag">Core Capabilities</span>
              <h2 className="section-title" style={{ marginTop: '12px' }}>
                Built for <span className="highlight">AI, Cloud &amp; Scale.</span>
              </h2>
              <p className="section-subtitle" style={{ margin: '0 auto' }}>
                Engineered to run demanding software workloads, private clouds, and GPU compute clusters with zero unplanned downtime.
              </p>
            </div>

            <div className="grid-3-cols" style={{ gap: '24px' }}>
              {[
                { t: 'High-Density AI Racking', d: 'Rack power and thermal layouts optimized for GPU clusters and high-draw enterprise servers.', i: <IconServer /> },
                { t: 'N+1 Power Redundancy', d: 'Dual-grid failover, smart UPS banks, and automated generator transfer for continuous power.', i: <IconZap /> },
                { t: 'Precision Cooling', d: 'Smart hot/cold aisle containment and real-time thermal telemetry for peak hardware health.', i: <IconThermometer /> },
                { t: 'Zero-Trust Physical Security', d: 'Biometric access control, cage isolation, and 24/7 monitored perimeter security.', i: <IconShield /> },
                { t: 'Disaster Recovery & Backups', d: 'Real-time geo-replicated storage, snapshot automation, and rapid failover recovery.', i: <IconDatabase /> },
                { t: 'Hybrid Cloud Interconnect', d: 'Low-latency fiber links connecting on-premise racks directly to AWS, Azure, and edge nodes.', i: <IconActivity /> }
              ].map((cap, i) => (
                <div key={i} style={{ padding: '32px', background: '#ffffff', borderRadius: '22px', border: '1px solid rgba(3, 78, 162, 0.08)', boxShadow: '0 8px 24px rgba(3, 78, 162, 0.04)' }}>
                  <div style={{ width: '48px', height: '48px', borderRadius: '14px', background: 'rgba(20, 184, 166, 0.12)', color: 'var(--green-dark)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '20px' }}>
                    {cap.i}
                  </div>
                  <h3 style={{ fontSize: '19px', fontWeight: '800', color: 'var(--navy-dark)', marginBottom: '10px' }}>{cap.t}</h3>
                  <p style={{ color: 'var(--text-body)', fontSize: '14.5px', lineHeight: '1.65' }}>{cap.d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── 4. CTA ── */}
        <section style={{ padding: '80px 0', background: 'var(--white)' }}>
          <div className="container">
            <div style={{ borderRadius: '32px', padding: '64px 36px', background: 'linear-gradient(135deg, #021d40 0%, #034EA2 65%, #063970 100%)', textAlign: 'center', color: '#fff', boxShadow: '0 24px 60px rgba(2, 36, 77, 0.18)' }}>
              <h2 style={{ fontSize: 'clamp(1.8rem, 3vw, 2.5rem)', fontWeight: '900', marginBottom: '16px' }}>
                Ready to Scale Your <span style={{ color: '#44d8c9' }}>Compute &amp; Cloud?</span>
              </h2>
              <p style={{ color: 'rgba(226, 232, 240, 0.9)', maxWidth: '600px', margin: '0 auto 32px', fontSize: '16.5px', lineHeight: '1.7' }}>
                Speak with our infrastructure architects to design a resilient, energy-efficient data center or hybrid cloud setup tailored to your workloads.
              </p>
              <Link href="/contact" className="btn-primary">Consult an Architect →</Link>
            </div>
          </div>
        </section>

        {/* ── 5. RELATED BLOGS ── */}
        <RelatedBlogs
          blogs={blogs.filter(b => b.service === 'data-center')}
          serviceName="Data Center"
        />

      </div>
    </main>
  );
}
