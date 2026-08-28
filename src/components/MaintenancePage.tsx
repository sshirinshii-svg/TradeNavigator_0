import React, { useState, useEffect } from 'react';
import { Wrench, ShieldAlert, RefreshCw, Clock, CheckCircle2, Server, Globe, Bell } from 'lucide-react';

interface MaintenancePageProps {
  onRetry?: () => void;
  serviceName?: string;
}

export const MaintenancePage: React.FC<MaintenancePageProps> = ({
  onRetry,
  serviceName = "Global Trade Logistics Exchange"
}) => {
  const [countdown, setCountdown] = useState(180); // 3 minutes demo countdown
  const [isNotified, setIsNotified] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown(prev => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div style={{
      minHeight: '80vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 24,
      background: 'linear-gradient(135deg, #0F172A 0%, #1E293B 100%)',
      color: '#FFFFFF',
      borderRadius: 24,
      margin: '20px 0',
      border: '1px solid #38BDF8',
      boxShadow: '0 25px 50px -12px rgba(2, 132, 199, 0.25)'
    }}>
      <div style={{ maxWidth: 600, width: '100%', textAlign: 'center' }}>
        {/* Animated Maintenance Icon */}
        <div style={{
          width: 72,
          height: 72,
          borderRadius: 20,
          background: 'linear-gradient(135deg, #0284C7, #2563EB)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          margin: '0 auto 20px auto',
          boxShadow: '0 8px 24px rgba(2, 132, 199, 0.4)'
        }}>
          <Wrench size={36} color="#FFFFFF" />
        </div>

        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 6,
          padding: '4px 14px',
          borderRadius: 20,
          background: 'rgba(234, 179, 8, 0.15)',
          border: '1px solid #EAB308',
          color: '#FDE047',
          fontSize: 12,
          fontWeight: 800,
          marginBottom: 16
        }}>
          <ShieldAlert size={14} />
          Scheduled Platform Maintenance
        </div>

        <h2 style={{ fontSize: 28, fontWeight: 900, color: '#FFFFFF', margin: '0 0 12px 0' }}>
          {serviceName} Maintenance
        </h2>

        <p style={{ fontSize: 14, color: '#CBD5E1', lineHeight: 1.6, marginBottom: 28 }}>
          We are upgrading our core Supabase database indexes and Gemini Live AI endpoints to optimize high-throughput ocean container tracking and letter of credit audits.
        </p>

        {/* System Health Check Indicators */}
        <div style={{
          background: 'rgba(15, 23, 42, 0.6)',
          border: '1px solid #334155',
          borderRadius: 16,
          padding: 18,
          marginBottom: 28,
          textAlign: 'left',
          display: 'flex',
          flexDirection: 'column',
          gap: 12
        }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: '#94A3B8', textTransform: 'uppercase' }}>
            Live Infrastructure Status
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: 13, color: '#F1F5F9', display: 'flex', alignItems: 'center', gap: 8 }}>
              <Server size={14} color="#10B981" />
              Document Vault Storage
            </span>
            <span style={{ fontSize: 11, fontWeight: 700, color: '#10B981', background: 'rgba(16, 185, 129, 0.15)', padding: '2px 8px', borderRadius: 8 }}>
              OPERATIONAL
            </span>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: 13, color: '#F1F5F9', display: 'flex', alignItems: 'center', gap: 8 }}>
              <Globe size={14} color="#38BDF8" />
              Live Container Telemetry Sync
            </span>
            <span style={{ fontSize: 11, fontWeight: 700, color: '#38BDF8', background: 'rgba(56, 189, 248, 0.15)', padding: '2px 8px', borderRadius: 8 }}>
              SYNCING (Local Cache Available)
            </span>
          </div>
        </div>

        {/* Estimated Completion Timer */}
        <div style={{
          background: '#0F172A',
          border: '1px solid #334155',
          borderRadius: 16,
          padding: 16,
          marginBottom: 28,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 12
        }}>
          <Clock size={20} color="#38BDF8" />
          <span style={{ fontSize: 13, color: '#CBD5E1' }}>Estimated Completion In:</span>
          <span style={{ fontSize: 20, fontWeight: 900, color: '#38BDF8', fontFamily: 'monospace' }}>
            {formatTime(countdown)}
          </span>
        </div>

        {/* Actions */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: 12 }}>
          <button
            onClick={() => onRetry ? onRetry() : window.location.reload()}
            style={{
              padding: '12px 24px',
              borderRadius: 12,
              background: 'linear-gradient(135deg, #0284C7, #2563EB)',
              border: 'none',
              color: '#FFFFFF',
              fontSize: 13,
              fontWeight: 700,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              boxShadow: '0 4px 12px rgba(2, 132, 199, 0.3)'
            }}
          >
            <RefreshCw size={16} />
            Check Connection & Retry
          </button>

          <button
            onClick={() => setIsNotified(true)}
            disabled={isNotified}
            style={{
              padding: '12px 18px',
              borderRadius: 12,
              background: isNotified ? 'rgba(16, 185, 129, 0.2)' : '#1E293B',
              border: isNotified ? '1px solid #10B981' : '1px solid #334155',
              color: isNotified ? '#10B981' : '#CBD5E1',
              fontSize: 13,
              fontWeight: 600,
              cursor: isNotified ? 'default' : 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: 8
            }}
          >
            {isNotified ? (
              <>
                <CheckCircle2 size={16} />
                Notification Enabled
              </>
            ) : (
              <>
                <Bell size={16} />
                Notify Me When Live
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
