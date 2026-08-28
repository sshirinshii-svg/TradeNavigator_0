import React, { useState, useEffect } from 'react';
import { Shield, Cookie, FileText, Lock, CheckCircle2, X, AlertCircle } from 'lucide-react';

interface LegalModalsProps {
  activeModal: 'cookies' | 'privacy' | 'terms' | null;
  onClose: () => void;
}

export const LegalModals: React.FC<LegalModalsProps> = ({ activeModal, onClose }) => {
  if (!activeModal) return null;

  return (
    <div style={{
      position: 'fixed',
      top: 0, left: 0, right: 0, bottom: 0,
      background: 'rgba(15, 23, 42, 0.8)',
      backdropFilter: 'blur(8px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 100000,
      padding: 20
    }}>
      <div style={{
        background: '#FFFFFF',
        borderRadius: 24,
        maxWidth: 680,
        width: '100%',
        maxHeight: '85vh',
        display: 'flex',
        flexDirection: 'column',
        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Modal Header */}
        <div style={{
          padding: '20px 24px',
          background: '#0F172A',
          color: '#FFFFFF',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            {activeModal === 'cookies' && <Cookie size={22} color="#38BDF8" />}
            {activeModal === 'privacy' && <Shield size={22} color="#10B981" />}
            {activeModal === 'terms' && <FileText size={22} color="#F59E0B" />}
            <div>
              <h3 style={{ fontSize: 18, fontWeight: 800, margin: 0, color: '#FFFFFF' }}>
                {activeModal === 'cookies' && 'Cookie Policy & Local Storage Usage'}
                {activeModal === 'privacy' && 'Privacy Policy & Data Security'}
                {activeModal === 'terms' && 'Terms of Service & Trade Contracts'}
              </h3>
              <p style={{ fontSize: 11, color: '#94A3B8', margin: 0, marginTop: 2 }}>
                TradeNavigator Compliance & Regulatory Framework
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            style={{
              background: '#1E293B',
              border: 'none',
              color: '#CBD5E1',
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
        </div>

        {/* Modal Content */}
        <div style={{ padding: 24, overflowY: 'auto', fontSize: 14, color: '#334155', lineHeight: 1.6, flex: 1 }}>
          {activeModal === 'cookies' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <p style={{ fontWeight: 600, color: '#0F172A' }}>
                TradeNavigator uses browser cookies and HTML5 local storage strictly to ensure session authentication, user language preferences, and offline shipment tracking persistence.
              </p>

              <h4 style={{ fontSize: 15, fontWeight: 800, color: '#0F172A', margin: '8px 0 4px 0' }}>1. Essential Technical Cookies</h4>
              <p style={{ margin: 0 }}>
                JWT tokens and Supabase session cookies are stored securely to maintain your authenticated session across screens.
              </p>

              <h4 style={{ fontSize: 15, fontWeight: 800, color: '#0F172A', margin: '8px 0 4px 0' }}>2. Offline Shipment Data Cache</h4>
              <p style={{ margin: 0 }}>
                Critical ocean container tracking telemetry is cached in browser local storage (`tradenavigator_shipments_cache`) to enable uninterrupted visibility during network drops.
              </p>

              <h4 style={{ fontSize: 15, fontWeight: 800, color: '#0F172A', margin: '8px 0 4px 0' }}>3. No Third-Party Tracking Advertising</h4>
              <p style={{ margin: 0 }}>
                TradeNavigator does NOT sell, rent, or trade user activity data or cookies to third-party advertising networks.
              </p>
            </div>
          )}

          {activeModal === 'privacy' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <p style={{ fontWeight: 600, color: '#0F172A' }}>
                Your trade documents, Bills of Lading, financial contracts, and user profile data are protected under enterprise-grade encryption standards (AES-256 and TLS 1.3).
              </p>

              <h4 style={{ fontSize: 15, fontWeight: 800, color: '#0F172A', margin: '8px 0 4px 0' }}>1. Data Collection & Processing</h4>
              <p style={{ margin: 0 }}>
                We collect company profile details, uploaded trade documents, container IDs, and IP addresses solely for verifying trade compliance, auditing discrepancies, and securing audit trails.
              </p>

              <h4 style={{ fontSize: 15, fontWeight: 800, color: '#0F172A', margin: '8px 0 4px 0' }}>2. Gemini AI Processing Protocols</h4>
              <p style={{ margin: 0 }}>
                Uploaded Bills of Lading and trade queries sent to Gemini AI API models are processed in zero-retention memory buffers strictly for compliance verification and are never used to train public LLMs.
              </p>

              <h4 style={{ fontSize: 15, fontWeight: 800, color: '#0F172A', margin: '8px 0 4px 0' }}>3. User Data Rights (GDPR & CCPA)</h4>
              <p style={{ margin: 0 }}>
                You maintain full rights to request complete data export or deletion of your Document Vault records at any time via support@tradenavigator.com.
              </p>
            </div>
          )}

          {activeModal === 'terms' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <p style={{ fontWeight: 600, color: '#0F172A' }}>
                By accessing TradeNavigator, you agree to comply with international trade laws, UCP 600 Letter of Credit standards, and Incoterms 2020 definitions.
              </p>

              <h4 style={{ fontSize: 15, fontWeight: 800, color: '#0F172A', margin: '8px 0 4px 0' }}>1. Platform Service Scope</h4>
              <p style={{ margin: 0 }}>
                TradeNavigator provides AI-driven document audit tools, real-time container tracking, and trade dispute recommendations. Final legal and customs filings remain the responsibility of the declaring party.
              </p>

              <h4 style={{ fontSize: 15, fontWeight: 800, color: '#0F172A', margin: '8px 0 4px 0' }}>2. Escrow & Payment Terms</h4>
              <p style={{ margin: 0 }}>
                Trade finance releases and escrow funds managed via TradeNavigator are subject to verified Bill of Lading presentations and clean customs clearances.
              </p>

              <h4 style={{ fontSize: 15, fontWeight: 800, color: '#0F172A', margin: '8px 0 4px 0' }}>3. Limitation of Liability</h4>
              <p style={{ margin: 0 }}>
                TradeNavigator is not liable for vessel delays caused by force majeure, severe weather at sea, or port authority customs impounds.
              </p>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div style={{
          padding: '16px 24px',
          background: '#F8FAFC',
          borderTop: '1px solid #E2E8F0',
          display: 'flex',
          justifyContent: 'flex-end'
        }}>
          <button
            onClick={onClose}
            style={{
              padding: '10px 20px',
              borderRadius: 12,
              background: '#0F172A',
              color: '#FFFFFF',
              border: 'none',
              fontWeight: 700,
              fontSize: 13,
              cursor: 'pointer'
            }}
          >
            I Understand & Accept
          </button>
        </div>
      </div>
    </div>
  );
};

export const CookieConsentBanner: React.FC<{ onOpenPolicy: () => void }> = ({ onOpenPolicy }) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('tradenavigator_cookie_consent');
    if (!consent) {
      setVisible(true);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('tradenavigator_cookie_consent', 'accepted');
    setVisible(false);
  };

  const handleDecline = () => {
    localStorage.setItem('tradenavigator_cookie_consent', 'declined');
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div style={{
      position: 'fixed',
      bottom: 20,
      left: 20,
      right: 20,
      maxWidth: 720,
      margin: '0 auto',
      background: 'linear-gradient(135deg, #0F172A 0%, #1E293B 100%)',
      border: '1px solid #38BDF8',
      borderRadius: 20,
      padding: '16px 20px',
      color: '#FFFFFF',
      boxShadow: '0 20px 25px -5px rgba(2, 132, 199, 0.4)',
      zIndex: 99990,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 16,
      flexWrap: 'wrap'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, flex: 1, minWidth: 260 }}>
        <Cookie size={24} color="#38BDF8" style={{ flexShrink: 0 }} />
        <div style={{ fontSize: 12, color: '#CBD5E1', lineHeight: 1.5 }}>
          TradeNavigator uses essential cookies and local storage cache to store offline shipment tracking data and ensure secure session authentication.{' '}
          <button
            onClick={onOpenPolicy}
            style={{ background: 'none', border: 'none', color: '#38BDF8', underline: 'underline', padding: 0, fontSize: 12, fontWeight: 700, cursor: 'pointer' }}
          >
            Read Cookie Policy
          </button>
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <button
          onClick={handleDecline}
          style={{
            padding: '8px 14px',
            borderRadius: 10,
            background: 'transparent',
            border: '1px solid #475569',
            color: '#CBD5E1',
            fontSize: 12,
            fontWeight: 600,
            cursor: 'pointer'
          }}
        >
          Essential Only
        </button>

        <button
          onClick={handleAccept}
          style={{
            padding: '8px 18px',
            borderRadius: 10,
            background: 'linear-gradient(135deg, #0284C7, #2563EB)',
            border: 'none',
            color: '#FFFFFF',
            fontSize: 12,
            fontWeight: 800,
            cursor: 'pointer',
            boxShadow: '0 2px 8px rgba(2, 132, 199, 0.4)'
          }}
        >
          Accept Cookies
        </button>
      </div>
    </div>
  );
};
