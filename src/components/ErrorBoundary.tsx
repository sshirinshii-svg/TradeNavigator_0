import React, { Component, ErrorInfo, ReactNode } from 'react';
import { logErrorToSupabase } from '../utils/errorLogger';
import { AlertTriangle, RefreshCw, Home } from 'lucide-react';

interface Props {
  children: ReactNode;
  fallbackComponentName?: string;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends Component<Props, State> {
  public props: Props;
  public state: State;

  constructor(props: Props) {
    super(props);
    this.props = props;
    this.state = {
      hasError: false,
      error: null
    };
  }

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    logErrorToSupabase(error, {
      component_name: this.props.fallbackComponentName || 'ErrorBoundaryComponent',
      stack_trace: errorInfo.componentStack || '',
      log_level: 'FATAL'
    });
  }

  private handleReload = () => {
    window.location.reload();
  };

  public render() {
    if (this.state.hasError) {
      return (
        <div style={{
          padding: '40px 20px',
          maxWidth: 600,
          margin: '60px auto',
          background: '#FFFFFF',
          borderRadius: 20,
          boxShadow: '0 20px 40px rgba(0, 0, 0, 0.08)',
          border: '1px solid #E2E8F0',
          textAlign: 'center',
          fontFamily: 'system-ui, -apple-system, sans-serif'
        }}>
          <div style={{
            width: 64,
            height: 64,
            borderRadius: '50%',
            background: '#FEE2E2',
            color: '#DC2626',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: 20
          }}>
            <AlertTriangle size={32} />
          </div>

          <h2 style={{ fontSize: 22, fontWeight: 800, color: '#0F172A', marginBottom: 10 }}>
            Something went wrong
          </h2>
          <p style={{ fontSize: 14, color: '#64748B', lineHeight: 1.6, marginBottom: 20 }}>
            An unexpected error occurred in TradeNavigator. Our central monitoring engine has automatically logged this incident to Supabase for analysis.
          </p>

          {this.state.error && (
            <div style={{
              background: '#F8FAFC',
              padding: 12,
              borderRadius: 10,
              border: '1px solid #E2E8F0',
              fontSize: 12,
              color: '#334155',
              fontFamily: 'monospace',
              textAlign: 'left',
              marginBottom: 24,
              overflowX: 'auto',
              maxHeight: 120
            }}>
              {this.state.error.message}
            </div>
          )}

          <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
            <button
              onClick={this.handleReload}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                padding: '10px 20px',
                borderRadius: 12,
                background: '#2563EB',
                color: 'white',
                border: 'none',
                fontWeight: 600,
                fontSize: 14,
                cursor: 'pointer'
              }}
            >
              <RefreshCw size={16} /> Reload Page
            </button>
            <button
              onClick={() => { window.location.href = '/'; }}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                padding: '10px 20px',
                borderRadius: 12,
                background: '#F1F5F9',
                color: '#334155',
                border: '1px solid #CBD5E1',
                fontWeight: 600,
                fontSize: 14,
                cursor: 'pointer'
              }}
            >
              <Home size={16} /> Go Home
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
