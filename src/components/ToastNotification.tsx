import React, { useEffect } from 'react';
import { CheckCircle2, AlertTriangle, AlertCircle, Info, ShieldCheck, X, Sparkles } from 'lucide-react';

export interface ToastItem {
  id: string | number;
  type?: 'success' | 'info' | 'warning' | 'error' | 'vault';
  title: string;
  message: string;
  severity?: 'success' | 'info' | 'warning' | 'error';
  duration?: number;
}

interface ToastNotificationProps {
  toasts: ToastItem[];
  onDismiss: (id: string | number) => void;
}

export const ToastNotification: React.FC<ToastNotificationProps> = ({ toasts, onDismiss }) => {
  useEffect(() => {
    if (toasts.length === 0) return;

    const timers = toasts.map(toast => {
      const duration = toast.duration || 4500;
      return setTimeout(() => {
        onDismiss(toast.id);
      }, duration);
    });

    return () => {
      timers.forEach(clearTimeout);
    };
  }, [toasts, onDismiss]);

  if (!toasts || toasts.length === 0) return null;

  const getStyleAndIcon = (type?: string, severity?: string) => {
    const key = type || severity || 'info';
    switch (key) {
      case 'success':
        return {
          bg: 'linear-gradient(135deg, #064E3B 0%, #022C22 100%)',
          border: '#10B981',
          text: '#86EFAC',
          titleColor: '#FFFFFF',
          icon: <CheckCircle2 size={20} className="text-emerald-400 shrink-0" />
        };
      case 'vault':
        return {
          bg: 'linear-gradient(135deg, #1E1B4B 0%, #0F172A 100%)',
          border: '#6366F1',
          text: '#C7D2FE',
          titleColor: '#FFFFFF',
          icon: <ShieldCheck size={20} className="text-indigo-400 shrink-0" />
        };
      case 'warning':
        return {
          bg: 'linear-gradient(135deg, #451A03 0%, #18181B 100%)',
          border: '#F59E0B',
          text: '#FDE68A',
          titleColor: '#FFFFFF',
          icon: <AlertTriangle size={20} className="text-amber-400 shrink-0" />
        };
      case 'error':
        return {
          bg: 'linear-gradient(135deg, #450A0A 0%, #18181B 100%)',
          border: '#EF4444',
          text: '#FCA5A5',
          titleColor: '#FFFFFF',
          icon: <AlertCircle size={20} className="text-red-400 shrink-0" />
        };
      default:
        return {
          bg: 'linear-gradient(135deg, #1E293B 0%, #0F172A 100%)',
          border: '#3B82F6',
          text: '#93C5FD',
          titleColor: '#FFFFFF',
          icon: <Info size={20} className="text-blue-400 shrink-0" />
        };
    }
  };

  return (
    <div style={{
      position: 'fixed',
      bottom: 24,
      right: 24,
      zIndex: 99999,
      display: 'flex',
      flexDirection: 'column',
      gap: 12,
      maxWidth: 420,
      width: 'calc(100vw - 48px)',
      pointerEvents: 'none'
    }}>
      {toasts.map(toast => {
        const config = getStyleAndIcon(toast.type, toast.severity);
        return (
          <div
            key={toast.id}
            style={{
              background: config.bg,
              border: `1px solid ${config.border}`,
              borderRadius: 14,
              padding: '14px 16px',
              boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.5), 0 8px 10px -6px rgba(0, 0, 0, 0.3)',
              color: '#FFFFFF',
              display: 'flex',
              alignItems: 'flex-start',
              gap: 12,
              pointerEvents: 'auto',
              animation: 'slideInRight 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards',
              position: 'relative',
              overflow: 'hidden'
            }}
          >
            {/* Top Accent Bar */}
            <div style={{
              position: 'absolute',
              top: 0, left: 0, right: 0, height: 3,
              background: config.border
            }} />

            {config.icon}

            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
                <h4 style={{
                  fontSize: 14,
                  fontWeight: 700,
                  margin: 0,
                  color: config.titleColor,
                  lineHeight: '18px'
                }}>
                  {toast.title}
                </h4>
                <span style={{
                  fontSize: 10,
                  fontWeight: 600,
                  padding: '2px 6px',
                  borderRadius: 4,
                  background: 'rgba(255, 255, 255, 0.1)',
                  color: config.border,
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px'
                }}>
                  {toast.type || 'Notice'}
                </span>
              </div>
              <p style={{
                fontSize: 12,
                margin: 0,
                marginTop: 4,
                color: config.text,
                lineHeight: '16px'
              }}>
                {toast.message}
              </p>
            </div>

            <button
              onClick={() => onDismiss(toast.id)}
              style={{
                background: 'transparent',
                border: 'none',
                color: 'rgba(255, 255, 255, 0.6)',
                cursor: 'pointer',
                padding: 2,
                borderRadius: 4,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'color 0.2s'
              }}
              aria-label="Dismiss toast"
            >
              <X size={16} />
            </button>
          </div>
        );
      })}
    </div>
  );
};
