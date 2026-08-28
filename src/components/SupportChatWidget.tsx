import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Bot, User, RefreshCw, Sparkles, Shield, FileText, Minimize2, Maximize2 } from 'lucide-react';
import { searchTradeKnowledge } from '../data/tradeKnowledgeBase';

interface SupportChatWidgetProps {
  triggerToast?: (title: string, message: string, type?: 'success' | 'info' | 'warning' | 'error') => void;
}

interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
}

export const SupportChatWidget: React.FC<SupportChatWidgetProps> = ({ triggerToast }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'support-1',
      sender: 'assistant',
      text: "👋 Hi! I'm TradeNavigator 24/7 AI Support. Ask me anything about trade documents (Bills of Lading, L/C), container tracking, customs, or platform features!",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);

  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (isOpen && !isMinimized) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen, isMinimized]);

  const handleSendMessage = async (customQuery?: string) => {
    const queryText = customQuery || input;
    if (!queryText.trim() || loading) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: queryText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    if (!customQuery) setInput('');
    setLoading(true);

    try {
      const knowledge = searchTradeKnowledge(queryText);
      const replyText = knowledge.answer || "Thank you for reaching out to TradeNavigator Support.";

      const aiMsg: ChatMessage = {
        id: `ai-${Date.now()}`,
        sender: 'assistant',
        text: replyText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(prev => [...prev, aiMsg]);
    } catch (err) {
      console.error("Support chat error:", err);
      const knowledge = searchTradeKnowledge(queryText);
      const errorMsg: ChatMessage = {
        id: `err-${Date.now()}`,
        sender: 'assistant',
        text: knowledge.answer,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        style={{
          position: 'fixed',
          bottom: 24,
          right: 24,
          background: 'linear-gradient(135deg, #0284C7 0%, #2563EB 100%)',
          color: '#FFFFFF',
          border: 'none',
          borderRadius: 30,
          padding: '12px 20px',
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          boxShadow: '0 10px 25px -5px rgba(2, 132, 199, 0.5)',
          cursor: 'pointer',
          zIndex: 99999,
          fontWeight: 700,
          fontSize: 13,
          transition: 'transform 0.2s ease, boxShadow 0.2s ease'
        }}
        onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.05)'}
        onMouseLeave={e => e.currentTarget.style.transform = 'scale(1.0)'}
      >
        <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
          <MessageSquare size={18} />
          <span style={{
            position: 'absolute',
            top: -4,
            right: -6,
            width: 8,
            height: 8,
            borderRadius: '50%',
            background: '#10B981',
            border: '2px solid #0284C7'
          }} />
        </div>
        <span>24/7 AI Support</span>
      </button>
    );
  }

  return (
    <div style={{
      position: 'fixed',
      bottom: 24,
      right: 24,
      width: 380,
      maxWidth: 'calc(100vw - 32px)',
      height: isMinimized ? 56 : 520,
      maxHeight: 'calc(100vh - 48px)',
      background: 'linear-gradient(135deg, #0F172A 0%, #1E293B 100%)',
      border: '1px solid #38BDF8',
      borderRadius: 20,
      boxShadow: '0 25px 50px -12px rgba(2, 132, 199, 0.4)',
      display: 'flex',
      flexDirection: 'column',
      zIndex: 99999,
      overflow: 'hidden',
      color: '#FFFFFF',
      transition: 'height 0.3s ease'
    }}>
      {/* Widget Header */}
      <div style={{
        padding: '12px 16px',
        background: 'rgba(15, 23, 42, 0.9)',
        borderBottom: '1px solid #334155',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 32,
            height: 32,
            borderRadius: 10,
            background: 'linear-gradient(135deg, #0284C7, #2563EB)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <Bot size={18} color="#FFFFFF" />
          </div>
          <div>
            <div style={{ fontSize: 13, fontWeight: 800, color: '#FFFFFF', display: 'flex', alignItems: 'center', gap: 6 }}>
              <span>TradeNavigator Support</span>
              <Sparkles size={12} color="#38BDF8" />
            </div>
            <div style={{ fontSize: 10, color: '#10B981', fontWeight: 600 }}>
              ● Live Gemini AI Support
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <button
            onClick={() => setIsMinimized(!isMinimized)}
            style={{ background: 'transparent', border: 'none', color: '#94A3B8', cursor: 'pointer', padding: 4 }}
          >
            {isMinimized ? <Maximize2 size={16} /> : <Minimize2 size={16} />}
          </button>
          <button
            onClick={() => setIsOpen(false)}
            style={{ background: 'transparent', border: 'none', color: '#94A3B8', cursor: 'pointer', padding: 4 }}
          >
            <X size={16} />
          </button>
        </div>
      </div>

      {!isMinimized && (
        <>
          {/* Chat Messages */}
          <div style={{
            flex: 1,
            padding: 14,
            overflowY: 'auto',
            display: 'flex',
            flexDirection: 'column',
            gap: 12
          }}>
            {messages.map((msg) => (
              <div
                key={msg.id}
                style={{
                  display: 'flex',
                  justifyContent: msg.sender === 'user' ? 'flex-end' : 'flex-start',
                  gap: 8
                }}
              >
                {msg.sender === 'assistant' && (
                  <div style={{
                    width: 26,
                    height: 26,
                    borderRadius: 8,
                    background: '#0284C7',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    marginTop: 2
                  }}>
                    <Bot size={14} color="#FFF" />
                  </div>
                )}

                <div style={{
                  maxWidth: '82%',
                  background: msg.sender === 'user' ? '#2563EB' : '#1E293B',
                  border: msg.sender === 'user' ? 'none' : '1px solid #334155',
                  borderRadius: 14,
                  padding: '10px 12px',
                  color: '#FFFFFF',
                  fontSize: 12,
                  lineHeight: 1.5,
                  whiteSpace: 'pre-wrap'
                }}>
                  {msg.text}
                  <div style={{ fontSize: 9, color: msg.sender === 'user' ? '#93C5FD' : '#64748B', marginTop: 4, textAlign: 'right' }}>
                    {msg.timestamp}
                  </div>
                </div>
              </div>
            ))}

            {loading && (
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#38BDF8', fontSize: 11 }}>
                <RefreshCw size={12} className="animate-spin" />
                Gemini AI is generating answer...
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Prompts Bar */}
          <div style={{
            padding: '6px 12px',
            background: 'rgba(15, 23, 42, 0.6)',
            borderTop: '1px solid #334155',
            display: 'flex',
            gap: 6,
            overflowX: 'auto'
          }}>
            {[
              "How to audit Bills of Lading?",
              "What are CIF Incoterms?",
              "How to track container location?"
            ].map((p, i) => (
              <button
                key={i}
                onClick={() => handleSendMessage(p)}
                style={{
                  padding: '4px 8px',
                  borderRadius: 8,
                  background: '#1E293B',
                  border: '1px solid #334155',
                  color: '#CBD5E1',
                  fontSize: 10,
                  whiteSpace: 'nowrap',
                  cursor: 'pointer'
                }}
              >
                {p}
              </button>
            ))}
          </div>

          {/* Input Footer */}
          <div style={{
            padding: 10,
            background: '#0F172A',
            borderTop: '1px solid #334155',
            display: 'flex',
            alignItems: 'center',
            gap: 8
          }}>
            <input
              type="text"
              placeholder="Ask support about trade or documents..."
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleSendMessage()}
              style={{
                flex: 1,
                padding: '8px 12px',
                borderRadius: 10,
                background: '#1E293B',
                border: '1px solid #334155',
                color: '#FFFFFF',
                fontSize: 12,
                outline: 'none'
              }}
            />
            <button
              onClick={() => handleSendMessage()}
              disabled={!input.trim() || loading}
              style={{
                width: 36,
                height: 36,
                borderRadius: 10,
                background: input.trim() ? '#2563EB' : '#334155',
                border: 'none',
                color: '#FFFFFF',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: input.trim() ? 'pointer' : 'not-allowed'
              }}
            >
              <Send size={14} />
            </button>
          </div>
        </>
      )}
    </div>
  );
};
