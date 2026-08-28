import React from 'react';

interface SkeletonProps {
  type?: 'card' | 'table' | 'metric' | 'list' | 'chart';
  count?: number;
}

export const SkeletonLoader: React.FC<SkeletonProps> = ({ type = 'card', count = 3 }) => {
  const items = Array.from({ length: count });

  if (type === 'metric') {
    return (
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 16, width: '100%' }}>
        {items.map((_, i) => (
          <div
            key={i}
            style={{
              background: '#FFFFFF',
              border: '1px solid #E2E8F0',
              borderRadius: 16,
              padding: 20,
              boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
              display: 'flex',
              flexDirection: 'column',
              gap: 12
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ width: 80, height: 12, borderRadius: 6, background: '#E2E8F0', animation: 'pulse 1.5s infinite ease-in-out' }} />
              <div style={{ width: 32, height: 32, borderRadius: 10, background: '#CBD5E1', animation: 'pulse 1.5s infinite ease-in-out' }} />
            </div>
            <div style={{ width: 120, height: 28, borderRadius: 8, background: '#CBD5E1', animation: 'pulse 1.5s infinite ease-in-out' }} />
            <div style={{ width: 140, height: 10, borderRadius: 5, background: '#F1F5F9' }} />
          </div>
        ))}
      </div>
    );
  }

  if (type === 'table') {
    return (
      <div style={{ background: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: 16, padding: 20, width: '100%' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 20 }}>
          <div style={{ width: 180, height: 20, borderRadius: 6, background: '#E2E8F0', animation: 'pulse 1.5s infinite' }} />
          <div style={{ width: 100, height: 32, borderRadius: 8, background: '#E2E8F0', animation: 'pulse 1.5s infinite' }} />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {items.map((_, i) => (
            <div key={i} style={{ display: 'flex', gap: 16, padding: '12px 0', borderBottom: '1px solid #F1F5F9', alignItems: 'center' }}>
              <div style={{ width: 36, height: 36, borderRadius: 10, background: '#E2E8F0', animation: 'pulse 1.5s infinite' }} />
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 6 }}>
                <div style={{ width: '40%', height: 14, borderRadius: 4, background: '#CBD5E1', animation: 'pulse 1.5s infinite' }} />
                <div style={{ width: '25%', height: 10, borderRadius: 4, background: '#F1F5F9' }} />
              </div>
              <div style={{ width: 80, height: 16, borderRadius: 4, background: '#E2E8F0', animation: 'pulse 1.5s infinite' }} />
              <div style={{ width: 60, height: 24, borderRadius: 12, background: '#E2E8F0', animation: 'pulse 1.5s infinite' }} />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (type === 'list') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12, width: '100%' }}>
        {items.map((_, i) => (
          <div key={i} style={{ background: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: 12, padding: 16, display: 'flex', alignItems: 'center', gap: 14 }}>
            <div style={{ width: 40, height: 40, borderRadius: 10, background: '#E2E8F0', animation: 'pulse 1.5s infinite' }} />
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 6 }}>
              <div style={{ width: '60%', height: 14, borderRadius: 4, background: '#CBD5E1', animation: 'pulse 1.5s infinite' }} />
              <div style={{ width: '35%', height: 10, borderRadius: 4, background: '#F1F5F9' }} />
            </div>
            <div style={{ width: 70, height: 14, borderRadius: 4, background: '#E2E8F0', animation: 'pulse 1.5s infinite' }} />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 20, width: '100%' }}>
      {items.map((_, i) => (
        <div key={i} style={{ background: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: 16, padding: 20, display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div style={{ width: '100%', height: 140, borderRadius: 12, background: '#E2E8F0', animation: 'pulse 1.5s infinite ease-in-out' }} />
          <div style={{ width: '70%', height: 18, borderRadius: 6, background: '#CBD5E1', animation: 'pulse 1.5s infinite' }} />
          <div style={{ width: '90%', height: 12, borderRadius: 4, background: '#F1F5F9' }} />
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 10 }}>
            <div style={{ width: 80, height: 16, borderRadius: 4, background: '#E2E8F0' }} />
            <div style={{ width: 90, height: 32, borderRadius: 8, background: '#0284C7', opacity: 0.3 }} />
          </div>
        </div>
      ))}
    </div>
  );
};
