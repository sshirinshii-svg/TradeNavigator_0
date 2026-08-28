import React, { useState } from 'react';
import { HelpCircle, ChevronDown, ChevronUp, Search, MessageSquare, FileText, Package, Shield, DollarSign, Sparkles, ArrowRight } from 'lucide-react';

interface FAQPageProps {
  nav?: (tabId: string) => void;
}

interface FAQItem {
  id: string;
  category: 'Documents' | 'Tracking' | 'Finance' | 'Disputes' | 'AI';
  question: string;
  answer: string;
}

const FAQ_DATA: FAQItem[] = [
  {
    id: 'faq-1',
    category: 'Documents',
    question: 'How does the AI Vault verify Bill of Lading (B/L) compliance?',
    answer: 'The TradeNavigator Document Vault uses Gemini vision and document parsing models to automatically check container numbers, port of loading/discharge, consignee details, and clean on-board endorsements against international UCP 600 standards.'
  },
  {
    id: 'faq-2',
    category: 'Documents',
    question: 'Can I export verified trade compliance summaries to PDF?',
    answer: 'Yes! Simply click the "Export PDF Certified Record" button inside any document analysis view to generate a watermarked, cryptographic compliance PDF ready for banking and customs presentation.'
  },
  {
    id: 'faq-3',
    category: 'Tracking',
    question: 'How does offline tracking caching work when internet connection is lost?',
    answer: 'TradeNavigator automatically caches the latest container telemetry, reefer temperature logs, and estimated arrival times (ETA) into browser local storage. When offline, you can continue viewing the last synced data with a clear "Offline Mode" badge.'
  },
  {
    id: 'faq-4',
    category: 'Tracking',
    question: 'What ocean carriers are supported for real-time tracking?',
    answer: 'We support automated telemetry and WebSocket feeds for top global carriers including Maersk, MSC, CMA CGM, COSCO, Hapag-Lloyd, ONE, and Evergreen.'
  },
  {
    id: 'faq-5',
    category: 'Finance',
    question: 'How do Letters of Credit (L/C) automated discrepancy checks work?',
    answer: 'Our Trade Finance module parses draft L/Cs and commercial invoices simultaneously, highlighting date mismatches, port deviations, or currency rounding errors before submission to issuing banks.'
  },
  {
    id: 'faq-6',
    category: 'Disputes',
    question: 'What rules govern the AI Trade Dispute Mediation engine?',
    answer: 'Dispute arbitration recommendations are structured in accordance with ICC International Chamber of Commerce arbitration rules and Incoterms 2020 definitions (e.g. FOB, CIF, DDP).'
  },
  {
    id: 'faq-7',
    category: 'AI',
    question: 'How do I use the voice-to-text and Gemini Live API feature?',
    answer: 'Click the "Voice AI" button in the top navigation bar or launch the microphone widget. You can speak queries such as "Where is container MSCU-9928120?" or "Explain CIF Incoterms" for instant audio responses.'
  }
];

export const FAQPage: React.FC<FAQPageProps> = ({ nav }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [expandedId, setExpandedId] = useState<string | null>('faq-1');

  const categories = ['All', 'Documents', 'Tracking', 'Finance', 'Disputes', 'AI'];

  const filteredFaqs = FAQ_DATA.filter(faq => {
    const matchesCategory = activeCategory === 'All' || faq.category === activeCategory;
    const query = (searchTerm || '').toLowerCase();
    const matchesSearch = (faq.question || '').toLowerCase().includes(query) ||
                          (faq.answer || '').toLowerCase().includes(query);
    return matchesCategory && matchesSearch;
  });

  return (
    <div style={{ padding: '32px 16px', maxWidth: 960, margin: '0 auto', color: '#1E293B' }}>
      {/* FAQ Header */}
      <div style={{ textAlign: 'center', marginBottom: 36 }}>
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 6,
          padding: '4px 14px',
          borderRadius: 20,
          background: 'rgba(56, 189, 248, 0.1)',
          border: '1px solid #BAE6FD',
          color: '#0284C7',
          fontSize: 12,
          fontWeight: 800,
          textTransform: 'uppercase',
          marginBottom: 12
        }}>
          <HelpCircle size={14} />
          Knowledge Base & Support
        </div>

        <h1 style={{ fontSize: 32, fontWeight: 900, color: '#0F172A', margin: '0 0 12px 0' }}>
          Frequently Asked Questions
        </h1>
        <p style={{ fontSize: 15, color: '#64748B', maxWidth: 600, margin: '0 auto 24px auto' }}>
          Find fast answers regarding TradeNavigator's AI document verification, container telemetry, dispute mediation, and security rules.
        </p>

        {/* Search Bar */}
        <div style={{
          maxWidth: 520,
          margin: '0 auto',
          position: 'relative',
          display: 'flex',
          alignItems: 'center'
        }}>
          <Search size={18} color="#94A3B8" style={{ position: 'absolute', left: 16 }} />
          <input
            type="text"
            placeholder="Search questions or keywords (e.g., Letter of Credit, B/L, Voice)..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            style={{
              width: '100%',
              padding: '12px 16px 12px 46px',
              borderRadius: 14,
              border: '1px solid #CBD5E1',
              background: '#FFFFFF',
              fontSize: 14,
              outline: 'none',
              boxShadow: '0 2px 8px rgba(0,0,0,0.04)'
            }}
          />
        </div>
      </div>

      {/* Category Pills */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: 8, flexWrap: 'wrap', marginBottom: 32 }}>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            style={{
              padding: '8px 18px',
              borderRadius: 20,
              background: activeCategory === cat ? '#0284C7' : '#FFFFFF',
              color: activeCategory === cat ? '#FFFFFF' : '#475569',
              border: activeCategory === cat ? 'none' : '1px solid #E2E8F0',
              fontSize: 13,
              fontWeight: 700,
              cursor: 'pointer',
              boxShadow: activeCategory === cat ? '0 4px 10px rgba(2, 132, 199, 0.3)' : 'none'
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Accordion List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 48 }}>
        {filteredFaqs.length === 0 ? (
          <div style={{ textAlign: 'center', padding: 40, background: '#FFFFFF', borderRadius: 16, border: '1px solid #E2E8F0' }}>
            <HelpCircle size={36} color="#CBD5E1" style={{ margin: '0 auto 12px auto' }} />
            <h3 style={{ fontSize: 16, fontWeight: 700, color: '#475569', margin: 0 }}>No matching questions found</h3>
            <p style={{ fontSize: 13, color: '#94A3B8', marginTop: 4 }}>Try adjusting your search terms or view all categories.</p>
          </div>
        ) : (
          filteredFaqs.map((faq) => {
            const isExpanded = expandedId === faq.id;
            return (
              <div
                key={faq.id}
                style={{
                  background: '#FFFFFF',
                  border: isExpanded ? '1px solid #38BDF8' : '1px solid #E2E8F0',
                  borderRadius: 16,
                  overflow: 'hidden',
                  transition: 'border-color 0.2s ease',
                  boxShadow: '0 2px 4px rgba(0,0,0,0.02)'
                }}
              >
                <button
                  onClick={() => setExpandedId(isExpanded ? null : faq.id)}
                  style={{
                    width: '100%',
                    padding: '16px 20px',
                    background: 'transparent',
                    border: 'none',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    cursor: 'pointer',
                    textAlign: 'left',
                    gap: 12
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <span style={{
                      fontSize: 10,
                      fontWeight: 800,
                      background: '#F0F9FF',
                      border: '1px solid #BAE6FD',
                      color: '#0284C7',
                      padding: '2px 8px',
                      borderRadius: 10,
                      textTransform: 'uppercase'
                    }}>
                      {faq.category}
                    </span>
                    <span style={{ fontSize: 15, fontWeight: 700, color: '#0F172A' }}>
                      {faq.question}
                    </span>
                  </div>

                  {isExpanded ? <ChevronUp size={18} color="#0284C7" /> : <ChevronDown size={18} color="#94A3B8" />}
                </button>

                {isExpanded && (
                  <div style={{
                    padding: '0 20px 20px 20px',
                    fontSize: 14,
                    color: '#475569',
                    lineHeight: 1.6,
                    borderTop: '1px solid #F1F5F9',
                    paddingTop: 14
                  }}>
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

      {/* Help Footer */}
      <div style={{
        background: 'linear-gradient(135deg, #0F172A 0%, #1E293B 100%)',
        borderRadius: 20,
        padding: 28,
        color: '#FFFFFF',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: 20
      }}>
        <div>
          <h3 style={{ fontSize: 18, fontWeight: 800, margin: '0 0 4px 0', color: '#FFFFFF' }}>
            Still have questions?
          </h3>
          <p style={{ fontSize: 13, color: '#94A3B8', margin: 0 }}>
            Our 24/7 Gemini AI Support Chat and human trade officers are ready to help.
          </p>
        </div>

        <button
          onClick={() => nav && nav('contact')}
          style={{
            padding: '12px 20px',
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
            boxShadow: '0 4px 12px rgba(2, 132, 199, 0.4)'
          }}
        >
          <MessageSquare size={16} />
          Contact Support Team
        </button>
      </div>
    </div>
  );
};
