import React, { useState, useEffect } from 'react';
import { Sparkles, Mic, Package, FileText, Shield, ArrowRight, ArrowLeft, X, CheckCircle2, Compass, Layers, Globe } from 'lucide-react';

interface GuidedTourProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigateTab?: (tabId: string) => void;
}

interface TourStep {
  title: string;
  subtitle: string;
  tabId: string;
  icon: React.ComponentType<{ size?: number; color?: string }>;
  badge: string;
  description: string;
  highlights: string[];
}

const TOUR_STEPS: TourStep[] = [
  {
    title: "AI Voice & Conversational Intelligence",
    subtitle: "Gemini Live API & Speech Interface",
    tabId: "ai",
    icon: Mic,
    badge: "Gemini Live AI",
    description: "Speak shipment inquiries directly into TradeNavigator! Launch live voice conversations with Gemini AI for instant container status, HS tariff lookups, and trade contract advice.",
    highlights: [
      "Voice-to-Text logistics inquiry input",
      "Real-time voice conversations via Gemini Live & TTS",
      "Grounding with live global trade market data"
    ]
  },
  {
    title: "Real-Time Container Tracking & Offline Cache",
    subtitle: "PostgreSQL WebSockets + Local Storage",
    tabId: "track",
    icon: Package,
    badge: "Offline Storage",
    description: "Monitor ocean vessels and container telemetry live via Supabase Realtime subscriptions. Critical tracking updates are cached in browser local storage for seamless offline access.",
    highlights: [
      "Live reefer container temperature & humidity telemetry",
      "Local storage caching for offline shipment visibility",
      "Instant status update publishing to audit trail"
    ]
  },
  {
    title: "AI Document Vault & PDF Export",
    subtitle: "Compliance Audit & Verification",
    tabId: "vault",
    icon: FileText,
    badge: "AI Compliance",
    description: "Upload Bills of Lading, Commercial Invoices, and Certificates of Origin for instant AI risk audits, discrepancy checks, and export certified PDF records.",
    highlights: [
      "Automated compliance checklist audit",
      "One-click certified PDF export generation",
      "Supabase document vault storage"
    ]
  },
  {
    title: "Security & Immutable Audit Trail",
    subtitle: "Enterprise Governance & Activity Logs",
    tabId: "audit",
    icon: Shield,
    badge: "Supabase Security",
    description: "Every user action, status update, and document upload is recorded in the immutable audit trail with IP address and cryptographic checksums.",
    highlights: [
      "Real-time security log inspection",
      "Filterable by severity level and action type",
      "Exportable security compliance reports"
    ]
  },
  {
    title: "AI Trade Dispute Mediation",
    subtitle: "Cross-Border Contract Arbitration",
    tabId: "disputes",
    icon: Globe,
    badge: "AI Arbitration",
    description: "Resolve international buyer-seller disputes using Gemini contract analysis under ICC and Incoterms 2020 rules.",
    highlights: [
      "Automated evidence analysis & compromise suggestions",
      "Escrow release recommendations",
      "Incoterms 2020 liability assessment"
    ]
  }
];

export const GuidedTour: React.FC<GuidedTourProps> = ({ isOpen, onClose, onNavigateTab }) => {
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    if (isOpen && onNavigateTab && TOUR_STEPS[currentStep]) {
      onNavigateTab(TOUR_STEPS[currentStep].tabId);
    }
  }, [currentStep, isOpen]);

  if (!isOpen) return null;

  const step = TOUR_STEPS[currentStep];
  const StepIcon = step.icon;

  const handleNext = () => {
    if (currentStep < TOUR_STEPS.length - 1) {
      setCurrentStep(prev => prev + 1);
    } else {
      localStorage.setItem('tradenavigator_guided_tour_done', 'true');
      onClose();
    }
  };

  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const handleSkip = () => {
    localStorage.setItem('tradenavigator_guided_tour_done', 'true');
    onClose();
  };

  return (
    <div style={{
      position: 'fixed',
      top: 0, left: 0, right: 0, bottom: 0,
      background: 'rgba(15, 23, 42, 0.75)',
      backdropFilter: 'blur(8px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 100000,
      padding: 20
    }}>
      <div style={{
        background: 'linear-gradient(135deg, #0F172A 0%, #1E293B 100%)',
        border: '1px solid #38BDF8',
        borderRadius: 24,
        maxWidth: 580,
        width: '100%',
        padding: 28,
        color: '#FFFFFF',
        boxShadow: '0 25px 50px -12px rgba(2, 132, 199, 0.35)',
        position: 'relative',
        animation: 'fadeIn 0.3s ease-out'
      }}>
        {/* Close Button */}
        <button
          onClick={handleSkip}
          style={{
            position: 'absolute',
            top: 20,
            right: 20,
            background: 'rgba(255, 255, 255, 0.1)',
            border: 'none',
            color: '#94A3B8',
            width: 32,
            height: 32,
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer'
          }}
        >
          <X size={16} />
        </button>

        {/* Step Header */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
          <div style={{
            width: 48,
            height: 48,
            borderRadius: 14,
            background: 'linear-gradient(135deg, #0284C7, #2563EB)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 4px 12px rgba(37, 99, 235, 0.4)'
          }}>
            <StepIcon size={26} color="#FFFFFF" />
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{
                background: 'rgba(56, 189, 248, 0.2)',
                border: '1px solid #38BDF8',
                color: '#38BDF8',
                fontSize: 10,
                fontWeight: 800,
                padding: '2px 8px',
                borderRadius: 12,
                textTransform: 'uppercase'
              }}>
                {step.badge}
              </span>
              <span style={{ fontSize: 12, color: '#94A3B8', fontWeight: 600 }}>
                Step {currentStep + 1} of {TOUR_STEPS.length}
              </span>
            </div>
            <h3 style={{ fontSize: 20, fontWeight: 800, margin: '4px 0 0 0', color: '#FFFFFF' }}>
              {step.title}
            </h3>
          </div>
        </div>

        {/* Step Content */}
        <p style={{ fontSize: 14, lineHeight: 1.6, color: '#CBD5E1', marginBottom: 20 }}>
          {step.description}
        </p>

        {/* Highlight Bullets */}
        <div style={{
          background: 'rgba(15, 23, 42, 0.6)',
          border: '1px solid #334155',
          borderRadius: 16,
          padding: 16,
          marginBottom: 24,
          display: 'flex',
          flexDirection: 'column',
          gap: 10
        }}>
          {step.highlights.map((item, idx) => (
            <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <CheckCircle2 size={16} color="#10B981" style={{ flexShrink: 0 }} />
              <span style={{ fontSize: 13, color: '#F1F5F9', fontWeight: 500 }}>{item}</span>
            </div>
          ))}
        </div>

        {/* Step Progress Dots */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', gap: 6 }}>
            {TOUR_STEPS.map((_, i) => (
              <div
                key={i}
                onClick={() => setCurrentStep(i)}
                style={{
                  width: i === currentStep ? 24 : 8,
                  height: 8,
                  borderRadius: 4,
                  background: i === currentStep ? '#38BDF8' : '#334155',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease'
                }}
              />
            ))}
          </div>

          <div style={{ display: 'flex', gap: 10 }}>
            {currentStep > 0 && (
              <button
                onClick={handlePrev}
                style={{
                  padding: '10px 18px',
                  borderRadius: 12,
                  background: '#1E293B',
                  border: '1px solid #334155',
                  color: '#CBD5E1',
                  fontSize: 13,
                  fontWeight: 600,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6
                }}
              >
                <ArrowLeft size={14} />
                Back
              </button>
            )}

            <button
              onClick={handleNext}
              style={{
                padding: '10px 20px',
                borderRadius: 12,
                background: 'linear-gradient(135deg, #0284C7, #2563EB)',
                border: 'none',
                color: '#FFFFFF',
                fontSize: 13,
                fontWeight: 700,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: 6,
                boxShadow: '0 4px 12px rgba(37, 99, 235, 0.4)'
              }}
            >
              {currentStep < TOUR_STEPS.length - 1 ? (
                <>
                  Next Step
                  <ArrowRight size={14} />
                </>
              ) : (
                <>
                  Explore Platform
                  <CheckCircle2 size={14} />
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
