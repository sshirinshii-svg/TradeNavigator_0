import React from 'react';
import { Search, Home, ArrowLeft, AlertCircle, Compass, HelpCircle, Shield, Package, FileText } from 'lucide-react';

interface NotFoundPageProps {
  nav?: (tabId: string) => void;
  requestedRoute?: string;
}

export const NotFoundPage: React.FC<NotFoundPageProps> = ({ nav, requestedRoute = '404' }) => {
  return (
    <div style={{
      minHeight: '80vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 24,
      background: 'radial-gradient(circle at 50% 20%, #1E293B 0%, #0F172A 100%)',
      color: '#FFFFFF',
      borderRadius: 24,
      margin: '20px 0',
      border: '1px solid #334155',
      boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.3)'
    }}>
      <div style={{ maxWidth: 640, width: '100%', textAlign: 'center' }}>
        {/* Animated Badge */}
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 8,
          padding: '6px 16px',
          borderRadius: 20,
          background: 'rgba(239, 68, 68, 0.15)',
          border: '1px solid #EF4444',
          color: '#FCA5A5',
          fontSize: 12,
          fontWeight: 800,
          textTransform: 'uppercase',
          marginBottom: 20
        }}>
          <AlertCircle size={14} />
          Error 404 • Route Not Found
        </div>

        {/* Big 404 Headline */}
        <h1 style={{
          fontSize: 'clamp(64px, 10vw, 100px)',
          fontWeight: 900,
          margin: 0,
          lineHeight: 1,
          background: 'linear-gradient(135deg, #38BDF8 0%, #0284C7 50%, #2563EB 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          letterSpacing: '-2px'
        }}>
          404
        </h1>

        <h2 style={{ fontSize: 22, fontWeight: 800, color: '#F8FAFC', margin: '16px 0 8px 0' }}>
          Container Destination Unreachable
        </h2>

        <p style={{ fontSize: 14, color: '#94A3B8', lineHeight: 1.6, marginBottom: 28, maxWidth: 500, margin: '0 auto 28px auto' }}>
          The trade module or route <code style={{ background: '#1E293B', color: '#38BDF8', padding: '2px 8px', borderRadius: 6, fontSize: 13 }}>"{requestedRoute}"</code> does not exist on TradeNavigator servers or has been moved.
        </p>

        {/* Quick Navigation Suggestions */}
        <div style={{
          background: 'rgba(30, 41, 59, 0.6)',
          border: '1px solid #334155',
          borderRadius: 18,
          padding: 20,
          marginBottom: 32,
          textAlign: 'left'
        }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: '#CBD5E1', marginBottom: 12, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
            Suggested Verified Modules
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 10 }}>
            {[
              { id: 'home', label: 'Main Dashboard', icon: Home },
              { id: 'track', label: 'Shipment Tracking', icon: Package },
              { id: 'vault', label: 'Document Vault', icon: FileText },
              { id: 'faq', label: 'Help & FAQ', icon: HelpCircle }
            ].map((item) => {
              const IconComp = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => nav && nav(item.id)}
                  style={{
                    padding: '10px 14px',
                    borderRadius: 12,
                    background: '#0F172A',
                    border: '1px solid #334155',
                    color: '#38BDF8',
                    fontSize: 13,
                    fontWeight: 600,
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                    transition: 'all 0.2s ease'
                  }}
                >
                  <IconComp size={16} />
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Action Buttons */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: 14, flexWrap: 'wrap' }}>
          <button
            onClick={() => nav && nav('home')}
            style={{
              padding: '12px 24px',
              borderRadius: 14,
              background: 'linear-gradient(135deg, #0284C7, #2563EB)',
              border: 'none',
              color: '#FFFFFF',
              fontSize: 14,
              fontWeight: 700,
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              boxShadow: '0 4px 14px rgba(2, 132, 199, 0.4)'
            }}
          >
            <Home size={18} />
            Return to Dashboard
          </button>

          <button
            onClick={() => nav && nav('contact')}
            style={{
              padding: '12px 20px',
              borderRadius: 14,
              background: '#1E293B',
              border: '1px solid #334155',
              color: '#CBD5E1',
              fontSize: 14,
              fontWeight: 600,
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8
            }}
          >
            <HelpCircle size={18} />
            Contact Support
          </button>
        </div>
      </div>
    </div>
  );
};
