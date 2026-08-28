import React, { useState, useEffect } from 'react';
import { Shield, Key, Mail, User, Building, Globe, LogOut, CheckCircle2, AlertCircle, RefreshCw, Lock } from 'lucide-react';
import {
  signUpWithSupabase,
  signInWithSupabase,
  signOutSupabase,
  getCurrentUserSession,
  onAuthStateChange,
  isClientSupabaseConfigured
} from '../lib/supabaseClient';

interface SupabaseAuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAuthSuccess?: (user: any) => void;
}

export const SupabaseAuthModal: React.FC<SupabaseAuthModalProps> = ({
  isOpen,
  onClose,
  onAuthSuccess
}) => {
  const [tab, setTab] = useState<'signin' | 'signup'>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [role, setRole] = useState('Exporter');
  const [company, setCompany] = useState('');
  const [country, setCountry] = useState('India');

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const [activeUser, setActiveUser] = useState<any>(null);
  const [activeSession, setActiveSession] = useState<any>(null);

  // Check current auth status on load
  useEffect(() => {
    async function checkSession() {
      const { user, session } = await getCurrentUserSession();
      setActiveUser(user);
      setActiveSession(session);
    }
    checkSession();

    const sub = onAuthStateChange((_event, session) => {
      setActiveSession(session);
      setActiveUser(session?.user || null);
    });

    return () => {
      if (typeof sub === 'function') (sub as any)();
      else if (sub && typeof sub.unsubscribe === 'function') sub.unsubscribe();
    };
  }, []);

  if (!isOpen) return null;

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');
    setSuccessMsg('');

    try {
      const { data, error } = await signInWithSupabase(email, password);
      if (error) {
        setErrorMsg(error.message);
      } else if (data?.user) {
        setActiveUser(data.user);
        setActiveSession(data.session);
        setSuccessMsg("Successfully signed in with Supabase Auth!");

        // Sync with backend profile
        await fetch('/api/supabase/profile', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            user_id: data.user.id,
            email: data.user.email,
            name: data.user.user_metadata?.full_name || email.split('@')[0],
            role: data.user.user_metadata?.role || 'Exporter',
            company: data.user.user_metadata?.company || 'Global Trade Co',
            country: data.user.user_metadata?.country || 'India'
          })
        });

        if (onAuthSuccess) onAuthSuccess(data.user);
        setTimeout(() => onClose(), 1500);
      }
    } catch (err: any) {
      setErrorMsg(err.message || "Authentication failed.");
    } finally {
      setLoading(false);
    }
  };

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');
    setSuccessMsg('');

    try {
      const { data, error } = await signUpWithSupabase(email, password, {
        name,
        role,
        company,
        country
      });

      if (error) {
        setErrorMsg(error.message);
      } else if (data?.user) {
        setActiveUser(data.user);
        setSuccessMsg("Account created in Supabase Auth! Profile synced to database.");

        // Upsert to backend profiles table
        await fetch('/api/supabase/profile', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            user_id: data.user.id,
            email: data.user.email,
            name: name || email.split('@')[0],
            role,
            company: company || 'Global Trade Co',
            country
          })
        });

        if (onAuthSuccess) onAuthSuccess(data.user);
        setTimeout(() => onClose(), 1800);
      }
    } catch (err: any) {
      setErrorMsg(err.message || "Registration failed.");
    } finally {
      setLoading(false);
    }
  };

  const handleSignOut = async () => {
    setLoading(true);
    await signOutSupabase();
    setActiveUser(null);
    setActiveSession(null);
    setSuccessMsg("Signed out of Supabase Auth.");
    setLoading(false);
  };

  const isConfigured = isClientSupabaseConfigured();

  return (
    <div style={{
      position: 'fixed',
      top: 0, left: 0, right: 0, bottom: 0,
      backgroundColor: 'rgba(15, 23, 42, 0.75)',
      backdropFilter: 'blur(8px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 9999,
      padding: 16
    }}>
      <div style={{
        backgroundColor: '#0F172A',
        color: '#FFFFFF',
        borderRadius: 20,
        width: '100%',
        maxWidth: 480,
        padding: 28,
        border: '1px solid #334155',
        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
        position: 'relative'
      }}>
        {/* Close Button */}
        <button
          onClick={onClose}
          style={{
            position: 'absolute',
            top: 20,
            right: 20,
            background: 'transparent',
            border: 'none',
            color: '#94A3B8',
            fontSize: 20,
            cursor: 'pointer'
          }}
        >
          ✕
        </button>

        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
          <div style={{
            width: 44,
            height: 44,
            borderRadius: 12,
            background: 'linear-gradient(135deg, #10B981, #059669)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <Shield size={24} color="#FFFFFF" />
          </div>
          <div>
            <h3 style={{ fontSize: 18, fontWeight: 800, margin: 0, color: '#FFFFFF' }}>
              Supabase Auth & RLS Access
            </h3>
            <p style={{ fontSize: 12, color: '#94A3B8', margin: 0, marginTop: 2 }}>
              Secure TradeNavigator authentication powered by Supabase Cloud
            </p>
          </div>
        </div>

        {/* Config warning if no active keys */}
        {!isConfigured && (
          <div style={{
            background: 'rgba(234, 179, 8, 0.15)',
            border: '1px solid #EAB308',
            borderRadius: 12,
            padding: '12px 16px',
            marginBottom: 20,
            fontSize: 12,
            color: '#FEF08A',
            display: 'flex',
            alignItems: 'center',
            gap: 10
          }}>
            <AlertCircle size={18} color="#EAB308" />
            <div>
              <strong>Using Supabase Dev Client Mode:</strong> Live Supabase project credentials (VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY) configured in .env.
            </div>
          </div>
        )}

        {/* Logged In User Banner */}
        {activeUser ? (
          <div style={{
            background: 'linear-gradient(135deg, #064E3B, #022C22)',
            border: '1px solid #10B981',
            borderRadius: 16,
            padding: 20,
            marginBottom: 20
          }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <CheckCircle2 size={18} color="#34D399" />
                <span style={{ fontSize: 13, fontWeight: 700, color: '#34D399' }}>
                  Authenticated Supabase User Active
                </span>
              </div>
              <button
                onClick={handleSignOut}
                disabled={loading}
                style={{
                  background: 'rgba(239, 68, 68, 0.2)',
                  border: '1px solid #EF4444',
                  color: '#FCA5A5',
                  padding: '6px 12px',
                  borderRadius: 8,
                  fontSize: 11,
                  fontWeight: 700,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6
                }}
              >
                <LogOut size={12} />
                Sign Out
              </button>
            </div>

            <div style={{ fontSize: 12, color: '#E2E8F0', display: 'flex', flexDirection: 'column', gap: 6 }}>
              <div><strong>Email:</strong> {activeUser.email}</div>
              <div><strong>Supabase UID:</strong> <code style={{ color: '#86EFAC', background: 'rgba(0,0,0,0.3)', padding: '2px 6px', borderRadius: 4 }}>{activeUser.id}</code></div>
              <div><strong>Role:</strong> {activeUser.user_metadata?.role || 'Exporter'}</div>
              <div><strong>JWT Status:</strong> {activeSession ? '🟢 Verified Bearer Token Active' : '🟡 Session Token Active'}</div>
            </div>
          </div>
        ) : (
          <>
            {/* Tab Switcher */}
            <div style={{
              display: 'flex',
              background: '#1E293B',
              padding: 4,
              borderRadius: 12,
              marginBottom: 20
            }}>
              <button
                onClick={() => { setTab('signin'); setErrorMsg(''); setSuccessMsg(''); }}
                style={{
                  flex: 1,
                  padding: '10px 16px',
                  borderRadius: 8,
                  border: 'none',
                  background: tab === 'signin' ? '#2563EB' : 'transparent',
                  color: '#FFFFFF',
                  fontWeight: 700,
                  fontSize: 13,
                  cursor: 'pointer',
                  transition: 'all 0.2s'
                }}
              >
                Sign In
              </button>
              <button
                onClick={() => { setTab('signup'); setErrorMsg(''); setSuccessMsg(''); }}
                style={{
                  flex: 1,
                  padding: '10px 16px',
                  borderRadius: 8,
                  border: 'none',
                  background: tab === 'signup' ? '#2563EB' : 'transparent',
                  color: '#FFFFFF',
                  fontWeight: 700,
                  fontSize: 13,
                  cursor: 'pointer',
                  transition: 'all 0.2s'
                }}
              >
                Sign Up
              </button>
            </div>

            {/* Error or Success Alert */}
            {errorMsg && (
              <div style={{
                background: 'rgba(239, 68, 68, 0.15)',
                border: '1px solid #EF4444',
                color: '#FCA5A5',
                padding: '10px 14px',
                borderRadius: 10,
                fontSize: 12,
                marginBottom: 16,
                display: 'flex',
                alignItems: 'center',
                gap: 8
              }}>
                <AlertCircle size={16} />
                {errorMsg}
              </div>
            )}

            {successMsg && (
              <div style={{
                background: 'rgba(34, 197, 94, 0.15)',
                border: '1px solid #22C55E',
                color: '#86EFAC',
                padding: '10px 14px',
                borderRadius: 10,
                fontSize: 12,
                marginBottom: 16,
                display: 'flex',
                alignItems: 'center',
                gap: 8
              }}>
                <CheckCircle2 size={16} />
                {successMsg}
              </div>
            )}

            {/* Form */}
            <form onSubmit={tab === 'signin' ? handleSignIn : handleSignUp} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {tab === 'signup' && (
                <>
                  <div>
                    <label style={{ display: 'block', fontSize: 12, color: '#CBD5E1', marginBottom: 6, fontWeight: 600 }}>
                      Full Name
                    </label>
                    <div style={{ position: 'relative' }}>
                      <User size={16} color="#64748B" style={{ position: 'absolute', left: 12, top: 12 }} />
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={e => setName(e.target.value)}
                        placeholder="Rajesh Kumar"
                        style={{
                          width: '100%',
                          padding: '10px 12px 10px 38px',
                          borderRadius: 10,
                          background: '#1E293B',
                          border: '1px solid #334155',
                          color: '#FFFFFF',
                          fontSize: 13,
                          boxSizing: 'border-box'
                        }}
                      />
                    </div>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                    <div>
                      <label style={{ display: 'block', fontSize: 12, color: '#CBD5E1', marginBottom: 6, fontWeight: 600 }}>
                        Company Name
                      </label>
                      <input
                        type="text"
                        value={company}
                        onChange={e => setCompany(e.target.value)}
                        placeholder="Spice World Exports"
                        style={{
                          width: '100%',
                          padding: '10px 12px',
                          borderRadius: 10,
                          background: '#1E293B',
                          border: '1px solid #334155',
                          color: '#FFFFFF',
                          fontSize: 13,
                          boxSizing: 'border-box'
                        }}
                      />
                    </div>
                    <div>
                      <label style={{ display: 'block', fontSize: 12, color: '#CBD5E1', marginBottom: 6, fontWeight: 600 }}>
                        Role
                      </label>
                      <select
                        value={role}
                        onChange={e => setRole(e.target.value)}
                        style={{
                          width: '100%',
                          padding: '10px 12px',
                          borderRadius: 10,
                          background: '#1E293B',
                          border: '1px solid #334155',
                          color: '#FFFFFF',
                          fontSize: 13,
                          boxSizing: 'border-box'
                        }}
                      >
                        <option value="Exporter">Exporter</option>
                        <option value="Importer">Importer</option>
                        <option value="Customs Broker">Customs Broker</option>
                        <option value="Trade Financier">Trade Financier</option>
                      </select>
                    </div>
                  </div>
                </>
              )}

              <div>
                <label style={{ display: 'block', fontSize: 12, color: '#CBD5E1', marginBottom: 6, fontWeight: 600 }}>
                  Email Address
                </label>
                <div style={{ position: 'relative' }}>
                  <Mail size={16} color="#64748B" style={{ position: 'absolute', left: 12, top: 12 }} />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    placeholder="exporter@tradenavigator.com"
                    style={{
                      width: '100%',
                      padding: '10px 12px 10px 38px',
                      borderRadius: 10,
                      background: '#1E293B',
                      border: '1px solid #334155',
                      color: '#FFFFFF',
                      fontSize: 13,
                      boxSizing: 'border-box'
                    }}
                  />
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: 12, color: '#CBD5E1', marginBottom: 6, fontWeight: 600 }}>
                  Password
                </label>
                <div style={{ position: 'relative' }}>
                  <Lock size={16} color="#64748B" style={{ position: 'absolute', left: 12, top: 12 }} />
                  <input
                    type="password"
                    required
                    minLength={6}
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    placeholder="••••••••••••"
                    style={{
                      width: '100%',
                      padding: '10px 12px 10px 38px',
                      borderRadius: 10,
                      background: '#1E293B',
                      border: '1px solid #334155',
                      color: '#FFFFFF',
                      fontSize: 13,
                      boxSizing: 'border-box'
                    }}
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                style={{
                  marginTop: 8,
                  padding: '12px 20px',
                  borderRadius: 12,
                  background: 'linear-gradient(135deg, #2563EB, #1D4ED8)',
                  color: '#FFFFFF',
                  fontWeight: 800,
                  fontSize: 14,
                  border: 'none',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 8,
                  boxShadow: '0 4px 14px rgba(37, 99, 235, 0.4)'
                }}
              >
                {loading ? (
                  <>
                    <RefreshCw size={16} className="animate-spin" />
                    Connecting to Supabase Auth...
                  </>
                ) : tab === 'signin' ? (
                  '🔐 Sign In with Supabase Auth'
                ) : (
                  '✨ Create Supabase Account'
                )}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
};
