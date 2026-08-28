import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, MessageSquare, Clock, Globe, Shield, CheckCircle2, AlertCircle } from 'lucide-react';

interface ContactPageProps {
  nav?: (tabId: string) => void;
  triggerToast?: (title: string, message: string, type?: 'success' | 'info' | 'warning' | 'error') => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({ nav, triggerToast }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    category: 'Trade Documents',
    subject: '',
    message: ''
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      if (triggerToast) triggerToast("Validation Error", "Please fill in your name, email, and message.", "warning");
      return;
    }

    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
      if (triggerToast) {
        triggerToast("Inquiry Submitted", "Our global trade support team has received your ticket and will respond within 2 business hours.", "success");
      }
    }, 1000);
  };

  return (
    <div style={{ padding: '32px 16px', maxWidth: 1100, margin: '0 auto', color: '#1E293B' }}>
      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: 40 }}>
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 6,
          padding: '4px 14px',
          borderRadius: 20,
          background: 'rgba(2, 132, 199, 0.1)',
          border: '1px solid #BAE6FD',
          color: '#0284C7',
          fontSize: 12,
          fontWeight: 800,
          textTransform: 'uppercase',
          marginBottom: 12
        }}>
          <Mail size={14} />
          Global Logistics Support
        </div>

        <h1 style={{ fontSize: 32, fontWeight: 900, color: '#0F172A', margin: '0 0 12px 0' }}>
          Get in Touch with TradeNavigator
        </h1>
        <p style={{ fontSize: 15, color: '#64748B', maxWidth: 600, margin: '0 auto' }}>
          Have questions regarding ocean shipment tracking, Letter of Credit audits, or enterprise API access? Our trade specialists are standing by.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 32, alignItems: 'start' }}>
        {/* Contact Form Card */}
        <div style={{
          background: '#FFFFFF',
          border: '1px solid #E2E8F0',
          borderRadius: 20,
          padding: 28,
          boxShadow: '0 4px 12px rgba(0, 0, 0, 0.05)'
        }}>
          <h2 style={{ fontSize: 20, fontWeight: 800, color: '#0F172A', marginBottom: 20, display: 'flex', alignItems: 'center', gap: 8 }}>
            <MessageSquare size={20} color="#0284C7" />
            Send a Direct Message
          </h2>

          {submitted ? (
            <div style={{
              background: '#F0FDF4',
              border: '1px solid #86EFAC',
              borderRadius: 16,
              padding: 24,
              textAlign: 'center',
              color: '#166534'
            }}>
              <CheckCircle2 size={42} color="#16A34A" style={{ margin: '0 auto 12px auto' }} />
              <h3 style={{ fontSize: 18, fontWeight: 800, margin: '0 0 8px 0' }}>Ticket Logged Successfully!</h3>
              <p style={{ fontSize: 13, lineHeight: 1.5, margin: 0 }}>
                Thank you, <strong>{formData.name}</strong>. Ticket ID <strong>#TN-SUPPORT-{(Math.random() * 8999 + 1000).toFixed(0)}</strong> has been assigned to a trade officer.
              </p>
              <button
                onClick={() => { setSubmitted(false); setFormData({ name: '', email: '', company: '', category: 'Trade Documents', subject: '', message: '' }); }}
                style={{
                  marginTop: 20,
                  padding: '8px 16px',
                  borderRadius: 10,
                  background: '#16A34A',
                  color: '#FFF',
                  border: 'none',
                  fontWeight: 700,
                  fontSize: 12,
                  cursor: 'pointer'
                }}
              >
                Send Another Inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                <div>
                  <label style={{ display: 'block', fontSize: 12, fontWeight: 700, color: '#475569', marginBottom: 6 }}>
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Sarah Jenkins"
                    value={formData.name}
                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                    style={{ width: '100%', padding: '10px 12px', borderRadius: 10, border: '1px solid #CBD5E1', fontSize: 13, outline: 'none' }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: 12, fontWeight: 700, color: '#475569', marginBottom: 6 }}>
                    Work Email *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="sarah@tradecorp.com"
                    value={formData.email}
                    onChange={e => setFormData({ ...formData, email: e.target.value })}
                    style={{ width: '100%', padding: '10px 12px', borderRadius: 10, border: '1px solid #CBD5E1', fontSize: 13, outline: 'none' }}
                  />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                <div>
                  <label style={{ display: 'block', fontSize: 12, fontWeight: 700, color: '#475569', marginBottom: 6 }}>
                    Company / Organization
                  </label>
                  <input
                    type="text"
                    placeholder="Global Shipping Ltd"
                    value={formData.company}
                    onChange={e => setFormData({ ...formData, company: e.target.value })}
                    style={{ width: '100%', padding: '10px 12px', borderRadius: 10, border: '1px solid #CBD5E1', fontSize: 13, outline: 'none' }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: 12, fontWeight: 700, color: '#475569', marginBottom: 6 }}>
                    Inquiry Category
                  </label>
                  <select
                    value={formData.category}
                    onChange={e => setFormData({ ...formData, category: e.target.value })}
                    style={{ width: '100%', padding: '10px 12px', borderRadius: 10, border: '1px solid #CBD5E1', fontSize: 13, background: '#FFF' }}
                  >
                    <option value="Trade Documents">Trade Documents & Vault</option>
                    <option value="Shipment Tracking">Shipment & Telemetry</option>
                    <option value="Letters of Credit">Letters of Credit (L/C)</option>
                    <option value="Dispute Arbitration">Dispute Arbitration</option>
                    <option value="Enterprise API">Enterprise API & Licensing</option>
                  </select>
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: 12, fontWeight: 700, color: '#475569', marginBottom: 6 }}>
                  Message / Details *
                </label>
                <textarea
                  required
                  rows={4}
                  placeholder="Describe your inquiry, container tracking number, or document question..."
                  value={formData.message}
                  onChange={e => setFormData({ ...formData, message: e.target.value })}
                  style={{ width: '100%', padding: '10px 12px', borderRadius: 10, border: '1px solid #CBD5E1', fontSize: 13, outline: 'none', resize: 'vertical' }}
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                style={{
                  padding: '12px 20px',
                  borderRadius: 12,
                  background: 'linear-gradient(135deg, #0284C7, #2563EB)',
                  border: 'none',
                  color: '#FFFFFF',
                  fontSize: 14,
                  fontWeight: 800,
                  cursor: submitting ? 'wait' : 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 8,
                  boxShadow: '0 4px 12px rgba(2, 132, 199, 0.3)'
                }}
              >
                <Send size={16} />
                {submitting ? "Transmitting Ticket..." : "Submit Inquiry"}
              </button>
            </form>
          )}
        </div>

        {/* Global Offices & Channels Sidebar */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {/* Support Channels Card */}
          <div style={{
            background: 'linear-gradient(135deg, #0F172A 0%, #1E293B 100%)',
            borderRadius: 20,
            padding: 24,
            color: '#FFFFFF'
          }}>
            <h3 style={{ fontSize: 18, fontWeight: 800, margin: '0 0 16px 0', display: 'flex', alignItems: 'center', gap: 8, color: '#38BDF8' }}>
              <Clock size={18} />
              Support Operating Hours
            </h3>
            <p style={{ fontSize: 13, color: '#CBD5E1', lineHeight: 1.5, marginBottom: 16 }}>
              Our 24/7 Gemini AI Support widget is active around the clock. Human trade compliance officers are available across three global hubs:
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 13 }}>
                <Mail size={16} color="#38BDF8" />
                <span>support@tradenavigator.com</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 13 }}>
                <Phone size={16} color="#38BDF8" />
                <span>+1 (800) 555-TRADE (8723)</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 13 }}>
                <Shield size={16} color="#10B981" />
                <span>Encrypted PGP Key Available</span>
              </div>
            </div>
          </div>

          {/* Global Office Locations */}
          <div style={{
            background: '#FFFFFF',
            border: '1px solid #E2E8F0',
            borderRadius: 20,
            padding: 24
          }}>
            <h3 style={{ fontSize: 16, fontWeight: 800, color: '#0F172A', marginBottom: 16, display: 'flex', alignItems: 'center', gap: 8 }}>
              <Globe size={18} color="#0284C7" />
              Global Headquarters Hubs
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {[
                { city: 'Singapore (Asia Pacific)', addr: 'Level 38, Marina Bay Financial Centre Tower 1', phone: '+65 6789 0100' },
                { city: 'Hamburg (Europe Logistics)', addr: 'Speicherstadt HafenCity 12, 20457 Hamburg', phone: '+49 40 1234 5678' },
                { city: 'New York (Americas Trade)', addr: '4 World Trade Center, Suite 4500, NY 10007', phone: '+1 212 555 0199' }
              ].map((hub, idx) => (
                <div key={idx} style={{ paddingBottom: 12, borderBottom: idx < 2 ? '1px solid #F1F5F9' : 'none' }}>
                  <div style={{ fontSize: 13, fontWeight: 700, color: '#0F172A' }}>{hub.city}</div>
                  <div style={{ fontSize: 12, color: '#64748B', margin: '2px 0 4px 0' }}>{hub.addr}</div>
                  <div style={{ fontSize: 11, color: '#0284C7', fontWeight: 600 }}>{hub.phone}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
