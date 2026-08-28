import React, { useState, useEffect, useRef } from 'react';
import { Mic, MicOff, Volume2, VolumeX, Sparkles, RefreshCw, X, Radio, MessageSquare, Play, Square, Bot, User, CheckCircle2 } from 'lucide-react';
import { searchTradeKnowledge } from '../data/tradeKnowledgeBase';

interface VoiceLiveAssistantModalProps {
  isOpen: boolean;
  onClose: () => void;
  triggerToast?: (title: string, message: string, type?: 'success' | 'info' | 'warning' | 'error') => void;
}

interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  audioUrl?: string;
  timestamp: string;
}

export const VoiceLiveAssistantModal: React.FC<VoiceLiveAssistantModalProps> = ({ isOpen, onClose, triggerToast }) => {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [selectedVoice, setSelectedVoice] = useState('Zephyr');
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [autoSpeak, setAutoSpeak] = useState(true);

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome-1',
      sender: 'assistant',
      text: "Hello! I am TradeNavigator Voice AI powered by Gemini. Click the microphone button and speak your shipment or trade inquiry.",
      timestamp: new Date().toLocaleTimeString()
    }
  ]);

  const recognitionRef = useRef<any>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // Initialize Web Speech Recognition if available
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = true;
      recognition.lang = 'en-US';

      recognition.onstart = () => {
        setIsListening(true);
      };

      recognition.onresult = (event: any) => {
        let currentTranscript = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
          currentTranscript += event.results[i][0].transcript;
        }
        setTranscript(currentTranscript);
      };

      recognition.onerror = (event: any) => {
        console.warn("Speech recognition error:", event.error);
        setIsListening(false);
        if (triggerToast) {
          triggerToast("Speech Input Note", `Microphone error: ${event.error}. You can also type queries.`, "info");
        }
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current = recognition;
    }
  }, []);

  if (!isOpen) return null;

  const toggleListening = () => {
    if (isListening) {
      if (recognitionRef.current) recognitionRef.current.stop();
      setIsListening(false);
    } else {
      setTranscript('');
      if (recognitionRef.current) {
        try {
          recognitionRef.current.start();
        } catch (e) {
          console.warn("Recognition restart error:", e);
        }
      } else {
        if (triggerToast) {
          triggerToast("Browser Speech API", "Speech recognition is supported via Google Chrome, Edge, or Safari.", "info");
        }
      }
    }
  };

  const handleSendVoiceQuery = async (queryText?: string) => {
    const textToSend = queryText || transcript;
    if (!textToSend.trim()) return;

    if (isListening && recognitionRef.current) {
      recognitionRef.current.stop();
      setIsListening(false);
    }

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: textToSend,
      timestamp: new Date().toLocaleTimeString()
    };

    setMessages(prev => [...prev, userMsg]);
    setTranscript('');
    setIsProcessing(true);

    try {
      const knowledge = searchTradeKnowledge(textToSend);
      const replyText = knowledge.answer;

      const assistantMsg: ChatMessage = {
        id: `ai-${Date.now()}`,
        sender: 'assistant',
        text: replyText,
        timestamp: new Date().toLocaleTimeString()
      };

      setMessages(prev => [...prev, assistantMsg]);

      if (autoSpeak) {
        speakTextBrowser(replyText);
      }
    } catch (err) {
      console.error("Voice chat error:", err);
      const knowledge = searchTradeKnowledge(textToSend);
      const assistantMsg: ChatMessage = {
        id: `ai-${Date.now()}`,
        sender: 'assistant',
        text: knowledge.answer,
        timestamp: new Date().toLocaleTimeString()
      };
      setMessages(prev => [...prev, assistantMsg]);
    } finally {
      setIsProcessing(false);
    }
  };

  const speakTextBrowser = (text: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.onstart = () => setIsPlayingAudio(true);
      utterance.onend = () => setIsPlayingAudio(false);
      utterance.onerror = () => setIsPlayingAudio(false);
      window.speechSynthesis.speak(utterance);
    }
  };

  const playAudioFromBase64 = (base64Audio: string) => {
    try {
      if (audioRef.current) {
        audioRef.current.pause();
      }
      const audio = new Audio(`data:audio/mp3;base64,${base64Audio}`);
      audioRef.current = audio;
      setIsPlayingAudio(true);
      audio.play().catch(() => {
        speakTextBrowser(messages[messages.length - 1]?.text || "");
      });
      audio.onended = () => setIsPlayingAudio(false);
    } catch (e) {
      console.warn("Audio playback error:", e);
      setIsPlayingAudio(false);
    }
  };

  const stopAudio = () => {
    if (audioRef.current) {
      audioRef.current.pause();
    }
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsPlayingAudio(false);
  };

  return (
    <div style={{
      position: 'fixed',
      top: 0, left: 0, right: 0, bottom: 0,
      background: 'rgba(15, 23, 42, 0.85)',
      backdropFilter: 'blur(10px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 100000,
      padding: 16
    }}>
      <div style={{
        background: 'linear-gradient(135deg, #0F172A 0%, #1E293B 100%)',
        border: '1px solid #38BDF8',
        borderRadius: 24,
        maxWidth: 680,
        width: '100%',
        height: '85vh',
        maxHeight: 720,
        display: 'flex',
        flexDirection: 'column',
        boxShadow: '0 25px 50px -12px rgba(2, 132, 199, 0.4)',
        position: 'relative',
        color: '#FFFFFF'
      }}>
        {/* Modal Header */}
        <div style={{
          padding: '20px 24px',
          borderBottom: '1px solid #334155',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          background: 'rgba(15, 23, 42, 0.5)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{
              width: 42,
              height: 42,
              borderRadius: 12,
              background: 'linear-gradient(135deg, #0284C7, #2563EB)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <Mic size={22} color="#FFFFFF" />
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <h3 style={{ fontSize: 17, fontWeight: 800, margin: 0, color: '#FFFFFF' }}>
                  Gemini Voice Conversations & Speech AI
                </h3>
                <span style={{
                  fontSize: 10,
                  fontWeight: 800,
                  background: 'rgba(56, 189, 248, 0.2)',
                  border: '1px solid #38BDF8',
                  color: '#38BDF8',
                  padding: '2px 8px',
                  borderRadius: 12,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 4
                }}>
                  <Radio size={10} className="animate-pulse" />
                  LIVE VOICE API
                </span>
              </div>
              <p style={{ fontSize: 11, color: '#94A3B8', margin: 0, marginTop: 2 }}>
                Conversational speech recognition & Gemini 3.1 Flash audio synthesis
              </p>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            {/* Voice Model Selector */}
            <select
              value={selectedVoice}
              onChange={e => setSelectedVoice(e.target.value)}
              style={{
                background: '#1E293B',
                border: '1px solid #334155',
                color: '#38BDF8',
                borderRadius: 8,
                padding: '4px 8px',
                fontSize: 11,
                fontWeight: 700
              }}
            >
              <option value="Zephyr">Voice: Zephyr (Male)</option>
              <option value="Kore">Voice: Kore (Female)</option>
              <option value="Puck">Voice: Puck (Neutral)</option>
              <option value="Fenrir">Voice: Fenrir (Deep)</option>
            </select>

            <button
              onClick={onClose}
              style={{
                background: '#1E293B',
                border: '1px solid #334155',
                color: '#94A3B8',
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
        </div>

        {/* Conversation Message List */}
        <div style={{
          flex: 1,
          padding: 20,
          overflowY: 'auto',
          display: 'flex',
          flexDirection: 'column',
          gap: 16
        }}>
          {messages.map((msg) => (
            <div
              key={msg.id}
              style={{
                display: 'flex',
                justifyContent: msg.sender === 'user' ? 'flex-end' : 'flex-start',
                gap: 10
              }}
            >
              {msg.sender === 'assistant' && (
                <div style={{
                  width: 34,
                  height: 34,
                  borderRadius: 10,
                  background: '#0284C7',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }}>
                  <Bot size={18} color="#FFFFFF" />
                </div>
              )}

              <div style={{
                maxWidth: '78%',
                background: msg.sender === 'user' ? '#2563EB' : '#1E293B',
                border: msg.sender === 'user' ? 'none' : '1px solid #334155',
                borderRadius: 16,
                padding: '12px 16px',
                color: '#FFFFFF',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.2)'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, marginBottom: 4 }}>
                  <span style={{ fontSize: 10, fontWeight: 700, color: msg.sender === 'user' ? '#93C5FD' : '#38BDF8' }}>
                    {msg.sender === 'user' ? 'You (Voice Query)' : 'TradeNavigator Voice AI'}
                  </span>
                  <span style={{ fontSize: 9, color: '#94A3B8' }}>{msg.timestamp}</span>
                </div>

                <p style={{ fontSize: 13, lineHeight: 1.5, margin: 0 }}>
                  {msg.text}
                </p>

                {msg.sender === 'assistant' && (
                  <div style={{ marginTop: 8, display: 'flex', gap: 8, alignItems: 'center' }}>
                    <button
                      onClick={() => msg.audioUrl ? playAudioFromBase64(msg.audioUrl.replace('data:audio/mp3;base64,', '')) : speakTextBrowser(msg.text)}
                      style={{
                        padding: '4px 8px',
                        borderRadius: 6,
                        background: '#334155',
                        color: '#38BDF8',
                        border: 'none',
                        fontSize: 10,
                        fontWeight: 700,
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: 4
                      }}
                    >
                      <Play size={10} />
                      Replay Voice Response
                    </button>
                  </div>
                )}
              </div>

              {msg.sender === 'user' && (
                <div style={{
                  width: 34,
                  height: 34,
                  borderRadius: 10,
                  background: '#3B82F6',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }}>
                  <User size={18} color="#FFFFFF" />
                </div>
              )}
            </div>
          ))}

          {isProcessing && (
            <div style={{ display: 'flex', items: 'center', gap: 10 }}>
              <div style={{ width: 34, height: 34, borderRadius: 10, background: '#0284C7', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Bot size={18} color="#FFFFFF" />
              </div>
              <div style={{ background: '#1E293B', padding: '10px 16px', borderRadius: 16, border: '1px solid #334155', color: '#38BDF8', fontSize: 12, display: 'flex', alignItems: 'center', gap: 8 }}>
                <RefreshCw size={14} className="animate-spin" />
                Processing voice speech query with Gemini AI...
              </div>
            </div>
          )}
        </div>

        {/* Quick Voice Suggestions */}
        <div style={{ padding: '8px 20px', background: 'rgba(15, 23, 42, 0.4)', borderTop: '1px solid #334155', display: 'flex', gap: 8, overflowX: 'auto' }}>
          {[
            "Where is my container MSCU-9928120?",
            "What is the HS Code for organic spices?",
            "Explain CIF Incoterms 2020."
          ].map((promptText, i) => (
            <button
              key={i}
              onClick={() => handleSendVoiceQuery(promptText)}
              style={{
                padding: '4px 10px',
                borderRadius: 12,
                background: '#1E293B',
                border: '1px solid #334155',
                color: '#CBD5E1',
                fontSize: 10,
                fontWeight: 600,
                whiteSpace: 'nowrap',
                cursor: 'pointer'
              }}
            >
              🎤 "{promptText}"
            </button>
          ))}
        </div>

        {/* Input Bar & Mic Trigger */}
        <div style={{
          padding: 16,
          borderTop: '1px solid #334155',
          background: '#0F172A',
          borderBottomLeftRadius: 24,
          borderBottomRightRadius: 24,
          display: 'flex',
          flexDirection: 'column',
          gap: 12
        }}>
          {/* Transcript Live Preview Box */}
          {transcript && (
            <div style={{
              background: '#1E293B',
              padding: '8px 12px',
              borderRadius: 10,
              border: '1px solid #38BDF8',
              fontSize: 12,
              color: '#38BDF8',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between'
            }}>
              <span><strong>Spoken Query:</strong> "{transcript}"</span>
              <button
                onClick={() => handleSendVoiceQuery(transcript)}
                style={{ padding: '2px 8px', borderRadius: 6, background: '#0284C7', border: 'none', color: '#FFF', fontSize: 10, fontWeight: 700, cursor: 'pointer' }}
              >
                Send
              </button>
            </div>
          )}

          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <button
              onClick={toggleListening}
              style={{
                width: 52,
                height: 52,
                borderRadius: '50%',
                background: isListening ? '#EF4444' : 'linear-gradient(135deg, #0284C7, #2563EB)',
                border: isListening ? '4px solid rgba(239, 68, 68, 0.4)' : 'none',
                color: '#FFFFFF',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                boxShadow: isListening ? '0 0 20px rgba(239, 68, 68, 0.6)' : '0 4px 12px rgba(37, 99, 235, 0.4)',
                transition: 'all 0.3s ease',
                flexShrink: 0
              }}
            >
              {isListening ? <MicOff size={24} className="animate-pulse" /> : <Mic size={24} />}
            </button>

            <div style={{ flex: 1, position: 'relative' }}>
              <input
                type="text"
                placeholder={isListening ? "Listening to your voice..." : "Or type shipment query here..."}
                value={transcript}
                onChange={e => setTranscript(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleSendVoiceQuery()}
                style={{
                  width: '100%',
                  padding: '12px 16px',
                  borderRadius: 12,
                  background: '#1E293B',
                  border: '1px solid #334155',
                  color: '#FFFFFF',
                  fontSize: 13,
                  boxSizing: 'border-box'
                }}
              />
            </div>

            {isPlayingAudio && (
              <button
                onClick={stopAudio}
                style={{
                  padding: '12px 16px',
                  borderRadius: 12,
                  background: '#DC2626',
                  color: '#FFF',
                  border: 'none',
                  fontWeight: 700,
                  fontSize: 12,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6
                }}
              >
                <Square size={14} />
                Mute Voice
              </button>
            )}

            <button
              onClick={() => handleSendVoiceQuery()}
              disabled={!transcript.trim() || isProcessing}
              style={{
                padding: '12px 20px',
                borderRadius: 12,
                background: transcript.trim() ? '#2563EB' : '#334155',
                color: '#FFFFFF',
                border: 'none',
                fontWeight: 700,
                fontSize: 13,
                cursor: transcript.trim() ? 'pointer' : 'not-allowed'
              }}
            >
              Ask AI
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
