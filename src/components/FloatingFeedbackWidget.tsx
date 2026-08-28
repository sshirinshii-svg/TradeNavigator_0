import React, { useState } from 'react';
import { MessageSquarePlus, X, Star, Send, Bug, Lightbulb, MessageCircle, CheckCircle2 } from 'lucide-react';

interface FloatingFeedbackWidgetProps {
  triggerToast?: (title: string, message: string, severity?: string) => void;
  currentUserEmail?: string;
  currentUserName?: string;
}

export const FloatingFeedbackWidget: React.FC<FloatingFeedbackWidgetProps> = ({
  triggerToast,
  currentUserEmail = '',
  currentUserName = ''
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [feedbackType, setFeedbackType] = useState<'Bug Report' | 'Feature Suggestion' | 'General Feedback'>('Feature Suggestion');
  const [rating, setRating] = useState<number>(5);
  const [subject, setSubject] = useState('');
  const [details, setDetails] = useState('');
  const [email, setEmail] = useState(currentUserEmail);
  const [name, setName] = useState(currentUserName);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedSuccess, setSubmittedSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject.trim() || !details.trim()) return;

    setIsSubmitting(true);
    try {
      const response = await fetch('/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          feedback_type: feedbackType,
          subject,
          details,
          rating,
          user_email: email || 'anonymous@tradenavigator.com',
          user_name: name || 'Valued Trader',
          page_url: window.location.pathname
        })
      });

      const data = await response.json();

      if (data.success) {
        setSubmittedSuccess(true);
        if (triggerToast) {
          triggerToast(
            'Feedback Recorded',
            `Thank you! Your ${feedbackType.toLowerCase()} has been saved into Supabase.`,
            'success'
          );
        }
        setTimeout(() => {
          setIsOpen(false);
          setSubmittedSuccess(false);
          setSubject('');
          setDetails('');
        }, 1800);
      } else {
        if (triggerToast) {
          triggerToast('Submission Error', data.error || 'Failed to record feedback.', 'error');
        }
      }
    } catch (err) {
      if (triggerToast) {
        triggerToast('Network Error', 'Unable to connect to feedback server.', 'error');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      {/* Floating Action Button */}
      <button
        id="btn-floating-feedback"
        onClick={() => setIsOpen(true)}
        style={{
          position: 'fixed',
          bottom: 24,
          left: 24,
          zIndex: 9980,
          background: 'linear-[#1E293B]',
          backgroundColor: '#1E293B',
          color: '#FFFFFF',
          border: '1.5px solid #334155',
          borderRadius: 100,
          padding: '10px 18px',
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          boxShadow: '0 8px 24px rgba(15, 23, 42, 0.25)',
          fontSize: 13,
          fontWeight: 700,
          cursor: 'pointer',
          transition: 'all 0.2s ease',
        }}
        onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.backgroundColor = '#2563EB'; }}
        onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.backgroundColor = '#1E293B'; }}
      >
        <MessageSquarePlus size={18} className="text-blue-400" />
        <span>Feedback & Bugs</span>
      </button>

      {/* Feedback Modal Overlay */}
      {isOpen && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 9999,
            background: 'rgba(15, 23, 42, 0.65)',
            backdropFilter: 'blur(6px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 16
          }}
          onClick={(e) => { if (e.target === e.currentTarget) setIsOpen(false); }}
        >
          <div
            style={{
              width: '100%',
              maxWidth: 520,
              background: '#FFFFFF',
              borderRadius: 20,
              boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
              border: '1px solid #E2E8F0',
              overflow: 'hidden',
              animation: 'fadeIn 0.2s ease-out'
            }}
          >
            {/* Modal Header */}
            <div style={{
              padding: '20px 24px',
              borderBottom: '1px solid #F1F5F9',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              background: 'linear-gradient(135deg, #F8FAFC 0%, #EFF6FF 100%)'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{
                  width: 40,
                  height: 40,
                  borderRadius: 12,
                  background: '#2563EB',
                  color: 'white',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 4px 10px rgba(37,99,235,0.3)'
                }}>
                  <MessageSquarePlus size={20} />
                </div>
                <div>
                  <h3 style={{ fontSize: 17, fontWeight: 800, color: '#0F172A', margin: 0 }}>
                    TradeNavigator Feedback
                  </h3>
                  <p style={{ fontSize: 12, color: '#64748B', margin: 0 }}>
                    Submit bug reports or feature suggestions directly to Supabase
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                style={{
                  background: '#F1F5F9',
                  border: 'none',
                  borderRadius: '50%',
                  width: 32,
                  height: 32,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#64748B',
                  cursor: 'pointer'
                }}
              >
                <X size={18} />
              </button>
            </div>

            {/* Modal Body */}
            {submittedSuccess ? (
              <div style={{ padding: '40px 24px', textAlign: 'center' }}>
                <div style={{
                  width: 60,
                  height: 60,
                  borderRadius: '50%',
                  background: '#DCFCE7',
                  color: '#16A34A',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: 16
                }}>
                  <CheckCircle2 size={36} />
                </div>
                <h4 style={{ fontSize: 18, fontWeight: 800, color: '#0F172A', marginBottom: 8 }}>
                  Feedback Saved!
                </h4>
                <p style={{ fontSize: 14, color: '#64748B', margin: 0 }}>
                  Your submission has been safely recorded into the Supabase <code style={{ background: '#F1F5F9', padding: '2px 6px', borderRadius: 4 }}>user_feedback</code> table.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ padding: 24 }}>
                {/* Category Selection */}
                <div style={{ marginBottom: 18 }}>
                  <label style={{ display: 'block', fontSize: 12, fontWeight: 700, color: '#475569', marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    Type of Feedback
                  </label>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
                    {(
                      [
                        { id: 'Feature Suggestion', label: 'Feature', icon: Lightbulb, color: '#2563EB' },
                        { id: 'Bug Report', label: 'Bug Report', icon: Bug, color: '#DC2626' },
                        { id: 'General Feedback', label: 'General', icon: MessageCircle, color: '#059669' }
                      ] as const
                    ).map((typeItem) => {
                      const IconComp = typeItem.icon;
                      const isSel = feedbackType === typeItem.id;
                      return (
                        <button
                          key={typeItem.id}
                          type="button"
                          onClick={() => setFeedbackType(typeItem.id)}
                          style={{
                            padding: '10px 8px',
                            borderRadius: 12,
                            border: `1.5px solid ${isSel ? typeItem.color : '#E2E8F0'}`,
                            background: isSel ? '#F8FAFC' : '#FFFFFF',
                            color: isSel ? typeItem.color : '#64748B',
                            fontWeight: isSel ? 700 : 500,
                            fontSize: 12,
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            gap: 4,
                            cursor: 'pointer',
                            transition: 'all 0.15s ease'
                          }}
                        >
                          <IconComp size={16} color={isSel ? typeItem.color : '#94A3B8'} />
                          {typeItem.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Rating Picker */}
                <div style={{ marginBottom: 18 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                    <label style={{ fontSize: 12, fontWeight: 700, color: '#475569', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                      Overall Experience Rating
                    </label>
                    <span style={{ fontSize: 12, fontWeight: 700, color: '#2563EB' }}>
                      {rating} / 5 Stars
                    </span>
                  </div>
                  <div style={{ display: 'flex', gap: 6 }}>
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setRating(star)}
                        style={{
                          background: 'none',
                          border: 'none',
                          padding: 4,
                          cursor: 'pointer',
                          color: star <= rating ? '#F59E0B' : '#E2E8F0',
                          transition: 'transform 0.1s'
                        }}
                      >
                        <Star size={24} fill={star <= rating ? '#F59E0B' : 'transparent'} />
                      </button>
                    ))}
                  </div>
                </div>

                {/* Subject Line */}
                <div style={{ marginBottom: 16 }}>
                  <label style={{ display: 'block', fontSize: 12, fontWeight: 700, color: '#475569', marginBottom: 6 }}>
                    Subject / Short Title *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Add auto-export to Excel for shipping logs"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '10px 14px',
                      borderRadius: 10,
                      border: '1px solid #CBD5E1',
                      fontSize: 13,
                      color: '#0F172A',
                      outline: 'none'
                    }}
                  />
                </div>

                {/* Feedback Details */}
                <div style={{ marginBottom: 16 }}>
                  <label style={{ display: 'block', fontSize: 12, fontWeight: 700, color: '#475569', marginBottom: 6 }}>
                    Detailed Explanation *
                  </label>
                  <textarea
                    required
                    rows={3}
                    placeholder="Describe what happened or what improvement you'd like to see..."
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '10px 14px',
                      borderRadius: 10,
                      border: '1px solid #CBD5E1',
                      fontSize: 13,
                      color: '#0F172A',
                      outline: 'none',
                      resize: 'none'
                    }}
                  />
                </div>

                {/* Optional User Information */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 20 }}>
                  <div>
                    <label style={{ display: 'block', fontSize: 11, fontWeight: 600, color: '#64748B', marginBottom: 4 }}>
                      Your Name
                    </label>
                    <input
                      type="text"
                      placeholder="Rajesh Kumar"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      style={{
                        width: '100%',
                        padding: '8px 12px',
                        borderRadius: 8,
                        border: '1px solid #E2E8F0',
                        fontSize: 12
                      }}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: 11, fontWeight: 600, color: '#64748B', marginBottom: 4 }}>
                      Email Address
                    </label>
                    <input
                      type="email"
                      placeholder="trader@company.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      style={{
                        width: '100%',
                        padding: '8px 12px',
                        borderRadius: 8,
                        border: '1px solid #E2E8F0',
                        fontSize: 12
                      }}
                    />
                  </div>
                </div>

                {/* Submit Buttons */}
                <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    style={{
                      padding: '10px 18px',
                      borderRadius: 12,
                      background: '#F1F5F9',
                      color: '#475569',
                      border: 'none',
                      fontWeight: 600,
                      fontSize: 13,
                      cursor: 'pointer'
                    }}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    style={{
                      padding: '10px 22px',
                      borderRadius: 12,
                      background: '#2563EB',
                      color: 'white',
                      border: 'none',
                      fontWeight: 700,
                      fontSize: 13,
                      display: 'flex',
                      alignItems: 'center',
                      gap: 8,
                      cursor: isSubmitting ? 'not-allowed' : 'pointer',
                      opacity: isSubmitting ? 0.7 : 1,
                      boxShadow: '0 4px 12px rgba(37,99,235,0.3)'
                    }}
                  >
                    <Send size={15} />
                    {isSubmitting ? 'Saving...' : 'Submit Feedback'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
};
