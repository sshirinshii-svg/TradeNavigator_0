import React from 'react';
import { Globe, Shield, Sparkles, Award, Users, TrendingUp, Cpu, Lock, CheckCircle2, ArrowRight } from 'lucide-react';

interface AboutPageProps {
  nav?: (tabId: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ nav }) => {
  return (
    <div style={{ padding: '32px 16px', maxWidth: 1100, margin: '0 auto', color: '#1E293B' }}>
      {/* Hero Banner */}
      <div style={{
        background: 'linear-gradient(135deg, #0F172A 0%, #1E293B 100%)',
        borderRadius: 24,
        padding: '48px 32px',
        color: '#FFFFFF',
        marginBottom: 40,
        boxShadow: '0 20px 25px -5px rgba(15, 23, 42, 0.25)',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 8,
          padding: '6px 16px',
          borderRadius: 20,
          background: 'rgba(56, 189, 248, 0.15)',
          border: '1px solid #38BDF8',
          color: '#38BDF8',
          fontSize: 12,
          fontWeight: 800,
          textTransform: 'uppercase',
          marginBottom: 16
        }}>
          <Sparkles size={14} />
          Architecting Next-Gen Global Logistics
        </div>

        <h1 style={{ fontSize: 'clamp(28px, 5vw, 42px)', fontWeight: 900, margin: '0 0 16px 0', lineHeight: 1.2 }}>
          Empowering Frictionless International Trade with AI & Real-time Telemetry
        </h1>

        <p style={{ fontSize: 16, color: '#CBD5E1', maxWidth: 720, margin: '0 auto 28px auto', lineHeight: 1.6 }}>
          TradeNavigator unifies ocean container tracking, automated letter of credit compliance, cross-border dispute resolution, and ESG carbon accounting into a single intelligent platform.
        </p>

        {/* Core Global Stats */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
          gap: 20,
          marginTop: 32,
          borderTop: '1px solid #334155',
          paddingTop: 32
        }}>
          {[
            { metric: '$4.2B+', label: 'Trade Volume Analyzed' },
            { metric: '142+', label: 'Global Ports Connected' },
            { metric: '99.4%', label: 'Document Compliance Rate' },
            { metric: '24/7', label: 'Gemini AI Voice Support' }
          ].map((stat, idx) => (
            <div key={idx}>
              <div style={{ fontSize: 28, fontWeight: 900, color: '#38BDF8' }}>{stat.metric}</div>
              <div style={{ fontSize: 12, color: '#94A3B8', fontWeight: 600, marginTop: 4 }}>{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* 4 Pillars Section */}
      <h2 style={{ fontSize: 24, fontWeight: 800, color: '#0F172A', marginBottom: 20, textAlign: 'center' }}>
        The TradeNavigator Advantage
      </h2>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 24, marginBottom: 48 }}>
        {[
          {
            icon: Cpu,
            title: "Gemini Live AI Intelligence",
            desc: "Native voice conversations, instant document compliance checking, and HS code tariff lookups backed by Gemini 3.6 Flash models."
          },
          {
            icon: Globe,
            title: "Real-Time Container Telemetry",
            desc: "WebSocket-driven reefer container monitoring with temperature, humidity, and location updates stored in resilient offline caches."
          },
          {
            icon: Shield,
            title: "Immutable Security & Audit Trails",
            desc: "Cryptographic logging of every document upload, trade finance release, and user action with row-level security."
          },
          {
            icon: Award,
            title: "ESG & Carbon Reporting",
            desc: "Automated EU CBAM carbon tax calculations and green route optimization for sustainable supply chain management."
          }
        ].map((pillar, idx) => {
          const IconComp = pillar.icon;
          return (
            <div
              key={idx}
              style={{
                background: '#FFFFFF',
                border: '1px solid #E2E8F0',
                borderRadius: 20,
                padding: 24,
                boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)',
                display: 'flex',
                flexDirection: 'column',
                gap: 12
              }}
            >
              <div style={{
                width: 48,
                height: 48,
                borderRadius: 14,
                background: '#F0F9FF',
                border: '1px solid #BAE6FD',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <IconComp size={24} color="#0284C7" />
              </div>
              <h3 style={{ fontSize: 18, fontWeight: 800, color: '#0F172A', margin: 0 }}>
                {pillar.title}
              </h3>
              <p style={{ fontSize: 14, color: '#64748B', lineHeight: 1.5, margin: 0 }}>
                {pillar.desc}
              </p>
            </div>
          );
        })}
      </div>

      {/* Mission & Vision Statement */}
      <div style={{
        background: '#F8FAFC',
        border: '1px solid #E2E8F0',
        borderRadius: 20,
        padding: 32,
        marginBottom: 48,
        display: 'flex',
        flexDirection: 'row',
        gap: 32,
        alignItems: 'center',
        flexWrap: 'wrap'
      }}>
        <div style={{ flex: 1, minWidth: 280 }}>
          <h3 style={{ fontSize: 22, fontWeight: 800, color: '#0F172A', marginBottom: 12 }}>
            Our Mission
          </h3>
          <p style={{ fontSize: 14, color: '#475569', lineHeight: 1.6, margin: 0 }}>
            To eliminate administrative friction, document discrepancies, and unexpected customs delays in global trade by providing buyers, sellers, freight forwarders, and trade financiers with automated AI verification and live tracking telemetry.
          </p>
        </div>

        <div style={{ flex: 1, minWidth: 280, display: 'flex', flexDirection: 'column', gap: 10 }}>
          {[
            "Automated Letter of Credit (UCP 600) Discrepancy Detection",
            "Direct Integration with Global Ocean Carriers (Maersk, MSC, COSCO)",
            "AI Contract Mediation under Incoterms 2020 Guidelines",
            "ISO 27001 Certified Enterprise Security Protocols"
          ].map((item, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <CheckCircle2 size={16} color="#0284C7" style={{ flexShrink: 0 }} />
              <span style={{ fontSize: 13, fontWeight: 600, color: '#334155' }}>{item}</span>
            </div>
          ))}
        </div>
      </div>

      {/* CTA Footer */}
      <div style={{ textAlign: 'center' }}>
        <button
          onClick={() => nav && nav('track')}
          style={{
            padding: '14px 28px',
            borderRadius: 14,
            background: 'linear-gradient(135deg, #0284C7, #2563EB)',
            border: 'none',
            color: '#FFFFFF',
            fontSize: 15,
            fontWeight: 800,
            cursor: 'pointer',
            display: 'inline-flex',
            alignItems: 'center',
            gap: 10,
            boxShadow: '0 4px 14px rgba(2, 132, 199, 0.35)'
          }}
        >
          Explore Live Shipments
          <ArrowRight size={18} />
        </button>
      </div>
    </div>
  );
};
