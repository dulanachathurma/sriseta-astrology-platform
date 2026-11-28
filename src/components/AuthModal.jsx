import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X, Mail, Lock, User, Eye, EyeOff,
  Sparkles, LogIn, UserPlus, CheckCircle2, AlertCircle,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const API_BASE = import.meta.env.VITE_API_BASE_URL || '';
const CHOREO_CLIENT_ID =
  import.meta.env.VITE_CHOREO_CLIENT_ID ||
  import.meta.env.NEXT_PUBLIC_ASGARDEO_CLIENT_ID ||
  '';
const CHOREO_ISSUER = (
  import.meta.env.VITE_CHOREO_ISSUER ||
  import.meta.env.NEXT_PUBLIC_ASGARDEO_ISSUER ||
  import.meta.env.NEXT_PUBLIC_ASGARDEO_BASE_URL ||
  ''
).replace(/\/+$/, '');

function toBase64Url(buffer) {
  return btoa(String.fromCharCode(...new Uint8Array(buffer)))
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '');
}

function generateRandomString(length = 43) {
  const bytes = new Uint8Array(length);
  crypto.getRandomValues(bytes);
  return toBase64Url(bytes);
}

/* ─── WSO2 / Choreo Labs horizontal brand lockup with bold wave rings & mobile responsiveness ─── */
function ChoreoButton({ onClick, disabled, loading }) {
  return (
    <div className="relative w-full group mt-2 overflow-visible">
      {/* 3 staggered, high-visibility expanding blue wave rings */}
      {[0, 0.8, 1.6].map((delay) => (
        <span
          key={delay}
          aria-hidden="true"
          style={{ animationDelay: `${delay}s` }}
          className="choreo-wave-ring pointer-events-none absolute inset-0 rounded-2xl border-2 border-[#60A5FA]/80 shadow-[0_0_12px_rgba(96,165,250,0.4)]"
        />
      ))}

      {/* Luminous rotating conic-gradient border sweep */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -inset-[2px] rounded-[18px] overflow-hidden opacity-90 group-hover:opacity-100 transition-opacity"
      >
        <span
          style={{
            background:
              'conic-gradient(from 0deg, #93C5FD 0%, #38BDF8 18%, transparent 38%, #60A5FA 58%, transparent 78%, #93C5FD 100%)',
          }}
          className="choreo-border-sweep absolute top-1/2 left-1/2 w-[220%] aspect-square"
        />
      </span>

      <button
        type="button"
        onClick={onClick}
        disabled={disabled}
        className="relative w-full py-3.5 px-3 sm:px-5 rounded-2xl bg-[#1D65F5] hover:bg-[#2563EB] border border-[#60A5FA] text-white shadow-[0_0_25px_rgba(37,99,235,0.65)] hover:scale-[1.02] active:scale-[0.985] transition-all disabled:opacity-50 cursor-pointer flex flex-wrap min-[330px]:flex-nowrap items-center justify-center gap-1.5 sm:gap-2.5 overflow-hidden select-none"
      >
        {loading ? (
          <>
            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin shrink-0" />
            <span className="text-xs min-[380px]:text-sm sm:text-base font-medium text-white/95">
              Connecting…
            </span>
          </>
        ) : (
          <>
            <span className="text-[11px] min-[380px]:text-xs sm:text-sm font-medium text-white/90 tracking-wide shrink-0">
              Continue with
            </span>

            {/* WSO2 circle-pulse mark */}
            <svg viewBox="0 0 36 36" className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" fill="none" aria-hidden="true">
              <circle cx="18" cy="18" r="16.5" stroke="#FB923C" strokeWidth="2" />
              <polyline
                points="6,18 10,18 12,13 15,23 18,16 21,20 23,18 30,18"
                stroke="#FB923C"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span className="text-xs min-[380px]:text-sm sm:text-base font-bold text-white tracking-wide shrink-0">
              WSO2
            </span>

            {/* Slash divider */}
            <span className="text-white/95 text-sm sm:text-lg font-semibold mx-0.5 shrink-0">/</span>

            {/* Exact 9-ellipse C-shaped Choreo Labs mark */}
            <svg viewBox="0 0 46 54" className="h-4 w-3.5 sm:h-5 sm:w-[18px] shrink-0" fill="none" aria-hidden="true">
              {/* Top & bottom flattened ellipses */}
              <ellipse cx="26" cy="3" rx="5.5" ry="1.6" fill="currentColor" />
              <ellipse cx="26" cy="51" rx="5.5" ry="1.6" fill="currentColor" />
              {/* Upper-right & lower-right arc */}
              <ellipse cx="32" cy="9.5" rx="5" ry="3" fill="currentColor" />
              <ellipse cx="32" cy="44.5" rx="5" ry="3" fill="currentColor" />
              {/* Inner-right upper & lower */}
              <ellipse cx="35.5" cy="17.5" rx="5.2" ry="3.5" fill="currentColor" />
              <ellipse cx="35.5" cy="36.5" rx="5.2" ry="3.5" fill="currentColor" />
              {/* Left C-spine (3 ellipses) */}
              <ellipse cx="14.5" cy="18.5" rx="4.3" ry="2.8" fill="currentColor" />
              <ellipse cx="12.5" cy="27" rx="5.2" ry="3.5" fill="currentColor" />
              <ellipse cx="14.5" cy="35.5" rx="4.3" ry="2.8" fill="currentColor" />
            </svg>
            <span className="text-xs min-[380px]:text-sm sm:text-base font-bold text-white tracking-wide shrink-0">
              Choreo Labs
            </span>
          </>
        )}
      </button>
    </div>
  );
}

export default function AuthModal({ open, onClose, defaultMode = 'login' }) {
  const { login, oauthError, clearOauthError } = useAuth();
  const [mode, setMode] = useState(defaultMode);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [choreoLoading, setChoreoLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [form, setForm] = useState({ name: '', email: '', password: '' });

  useEffect(() => {
    setMode(defaultMode);
    setError(oauthError || '');
    if (oauthError) clearOauthError?.();
    setSuccess('');
    setForm({ name: '', email: '', password: '' });
  }, [defaultMode, open, oauthError, clearOauthError]);

  const handleChoreoLogin = async () => {
    setError('');
    if (!CHOREO_CLIENT_ID || !CHOREO_ISSUER) {
      setError('Choreo Labs authentication is not configured yet.');
      return;
    }
    try {
      setChoreoLoading(true);
      const verifier = generateRandomString(48);
      const state = generateRandomString(24);
      const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(verifier));
      const challenge = toBase64Url(digest);
      const redirectUri = `${window.location.origin}/api/auth/callback/asgardeo`;
      const secureAttr = window.location.protocol === 'https:' ? '; Secure' : '';

      document.cookie = `choreo_oidc=; Path=/; Max-Age=0; Expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Lax${secureAttr}`;
      const cookiePayload = encodeURIComponent(
        JSON.stringify({ verifier, state, redirectUri, origin: window.location.origin })
      );
      document.cookie = `choreo_oidc=${cookiePayload}; Path=/; Max-Age=300; SameSite=Lax${secureAttr}`;

      const params = new URLSearchParams({
        response_type: 'code',
        client_id: CHOREO_CLIENT_ID,
        redirect_uri: redirectUri,
        scope: 'openid profile',
        code_challenge: challenge,
        code_challenge_method: 'S256',
        state,
      });
      window.location.assign(`${CHOREO_ISSUER}/oauth2/authorize?${params.toString()}`);
    } catch (err) {
      console.error('Choreo Labs redirect error:', err);
      setError('Choreo Labs වෙත සම්බන්ධ වීමේදී දෝෂයක් ඇති විය.');
      setChoreoLoading(false);
    }
  };

  const update = (key) => (e) => {
    setError('');
    setForm((f) => ({ ...f, [key]: e.target.value }));
  };

  const switchMode = (newMode) => {
    setMode(newMode);
    setError('');
    setSuccess('');
    setForm({ name: '', email: '', password: '' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    const cleanEmail = (form.email || '').toLowerCase().trim();
    if (!cleanEmail) { setError('කරුණාකර ඔබගේ ඊමේල් ලිපිනය (Gmail) ඇතුළත් කරන්න.'); return; }
    if (!form.password) { setError('කරුණාකර මුරපදය (Password) ඇතුළත් කරන්න.'); return; }
    if (form.password.length < 6) { setError('මුරපදය අවම වශයෙන් අක්ෂර 6ක් විය යුතුය.'); return; }
    if (mode === 'register' && !form.name.trim()) { setError('කරුණාකර ඔබගේ සම්පූර්ණ නම ඇතුළත් කරන්න.'); return; }

    setLoading(true);
    const endpoint = mode === 'register' ? '/api/auth/register' : '/api/auth/login';
    const body = mode === 'register'
      ? { name: form.name.trim(), email: cleanEmail, password: form.password }
      : { email: cleanEmail, password: form.password };

    try {
      const res = await fetch(`${API_BASE}${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      const data = await res.json().catch(() => null);

      if (res.ok && data?.success && data?.token) {
        login(data.token, data.user);
        setSuccess(data.message || (mode === 'register' ? 'ගිණුම සාර්ථකව නිර්මාණය කරන ලදී!' : 'සාර්ථකව ප්‍රවේශ විය!'));
        setTimeout(() => onClose('success'), 600);
        return;
      }
      setError(data?.message || (mode === 'register'
        ? 'ලියාපදිංචි වීමේදී දෝෂයක් ඇති විය. කරුණාකර නැවත උත්සාහ කරන්න.'
        : 'ඊමේල් හෝ මුරපදය වැරදිය. නැවත උත්සාහ කරන්න.'));
    } catch {
      setError('සම්බන්ධතා දෝෂයක්. කරුණාකර ඔබගේ අන්තර්ජාල සම්බන්ධතාවය පරීක්ෂා කරන්න.');
    } finally {
      setLoading(false);
    }
  };

  if (!open) return null;

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto"
        onClick={() => onClose('cancelled')}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.25 }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-md my-8 rounded-3xl overflow-hidden shadow-2xl bg-[#0D0F24]/95 border border-white/20 p-6 md:p-8 text-white"
        >
          {/* Top glow bar */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#FACC15] via-[#F59E0B] to-[#06B6D4]" />
          <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-48 h-48 bg-[#FACC15]/15 blur-[60px] pointer-events-none rounded-full" />

          {/* Close */}
          <button
            onClick={() => onClose('cancelled')}
            className="absolute top-5 right-5 p-2 rounded-full text-white/60 hover:text-white bg-white/5 hover:bg-white/10 transition-colors cursor-pointer"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Header */}
          <div className="text-center mb-6 pt-2">
            <div className="inline-flex p-3 rounded-2xl bg-white/5 border border-white/15 mb-3 shadow-inner">
              <Sparkles className="w-6 h-6 text-[#FACC15]" />
            </div>
            <h3 className="font-sinhala text-2xl font-bold text-white mb-1">
              {mode === 'login' ? 'ගිණුමට පිවිසෙන්න' : 'නව ගිණුමක් අරඹන්න'}
            </h3>
            <p className="font-sinhala text-xs text-white/60">
              {mode === 'login'
                ? 'ඔබගේ පුද්ගලික හඳහන් පලාපල වාර්තාව බැලීමට ලොගින් වන්න'
                : 'ආරක්ෂිතව ඔබගේ කේන්ද්‍ර විස්තර තැන්පත් කරගැනීමට ලියාපදිංචි වන්න'}
            </p>
          </div>

          {/* Mode Switcher */}
          <div className="flex p-1 rounded-2xl bg-white/5 border border-white/10 mb-6">
            <button
              type="button"
              onClick={() => switchMode('login')}
              className={`flex-1 py-2.5 rounded-xl text-xs md:text-sm font-semibold font-sinhala transition-all cursor-pointer flex items-center justify-center gap-2 ${
                mode === 'login'
                  ? 'bg-blue-600 text-white font-bold shadow-md'
                  : 'text-white/70 hover:text-white'
              }`}
            >
              <LogIn className="w-4 h-4" />
              ලොගින් (Login)
            </button>
            <button
              type="button"
              onClick={() => switchMode('register')}
              className={`flex-1 py-2.5 rounded-xl text-xs md:text-sm font-semibold font-sinhala transition-all cursor-pointer flex items-center justify-center gap-2 ${
                mode === 'register'
                  ? 'bg-blue-600 text-white font-bold shadow-md'
                  : 'text-white/70 hover:text-white'
              }`}
            >
              <UserPlus className="w-4 h-4" />
              ලියාපදිංචිය (Register)
            </button>
          </div>

          {/* Alerts */}
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-start gap-2.5 p-3.5 rounded-xl bg-red-500/15 border border-red-500/30 text-red-200 text-xs font-sinhala mb-4"
            >
              <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
              <span>{error}</span>
            </motion.div>
          )}

          {success && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center gap-2.5 p-3.5 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-200 text-xs font-sinhala mb-4"
            >
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>{success}</span>
            </motion.div>
          )}

          {/* Email / Password Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === 'register' && (
              <div>
                <label className="block text-xs font-sinhala text-white/70 mb-1.5">
                  සම්පූර්ණ නම (Full Name)
                </label>
                <div className="relative">
                  <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={update('name')}
                    placeholder="සුනිල් පෙරේරා"
                    className="w-full pl-10 pr-4 py-3 rounded-xl bg-white/5 border border-white/15 focus:border-[#FACC15]/60 focus:bg-white/10 outline-none text-sm text-white placeholder:text-white/30 font-sinhala transition-all"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-xs font-sinhala text-white/70 mb-1.5">
                ඊමේල් ලිපිනය (Gmail / Email)
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={update('email')}
                  placeholder="example@gmail.com"
                  autoComplete="email"
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-white/5 border border-white/15 focus:border-[#FACC15]/60 focus:bg-white/10 outline-none text-sm text-white placeholder:text-white/30 transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-sinhala text-white/70 mb-1.5">
                මුරපදය (Password)
              </label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  minLength={6}
                  value={form.password}
                  onChange={update('password')}
                  placeholder="••••••••"
                  autoComplete={mode === 'register' ? 'new-password' : 'current-password'}
                  className="w-full pl-10 pr-11 py-3 rounded-xl bg-white/5 border border-white/15 focus:border-[#FACC15]/60 focus:bg-white/10 outline-none text-sm text-white placeholder:text-white/30 transition-all tracking-wider"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-white/40 hover:text-white transition-colors cursor-pointer"
                  tabIndex={-1}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {mode === 'register' && (
                <p className="font-sinhala text-[11px] text-white/40 mt-1">
                  අවම වශයෙන් අක්ෂර 6ක් ඇතුළත් කරන්න
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={loading || choreoLoading}
              className="w-full py-3.5 rounded-xl font-sinhala font-bold text-sm bg-gradient-to-r from-[#FACC15] via-[#F59E0B] to-[#06B6D4] text-[#0A0B1E] shadow-lg hover:opacity-95 active:scale-[0.99] transition-all disabled:opacity-50 cursor-pointer flex items-center justify-center gap-2 mt-2"
            >
              {loading ? (
                <>
                  <div className="w-4 h-4 border-2 border-[#0A0B1E] border-t-transparent rounded-full animate-spin" />
                  <span>සකසමින් පවතී...</span>
                </>
              ) : (
                <>
                  {mode === 'login' ? <LogIn className="w-4 h-4" /> : <UserPlus className="w-4 h-4" />}
                  <span>{mode === 'login' ? 'ප්‍රවේශ වන්න (Login)' : 'ලියාපදිංචි වන්න (Register)'}</span>
                </>
              )}
            </button>
          </form>

          {/* Divider */}
          <div className="relative flex items-center my-5">
            <div className="flex-grow border-t border-white/10" />
            <span className="px-3 text-[11px] font-sinhala text-white/40 uppercase tracking-wider">
              හෝ (OR)
            </span>
            <div className="flex-grow border-t border-white/10" />
          </div>

          {/* WSO2 / Choreo Labs button with spinning ring */}
          <ChoreoButton
            onClick={handleChoreoLogin}
            disabled={loading || choreoLoading}
            loading={choreoLoading}
          />

          {/* Footer notice */}
          <div className="mt-5 pt-4 border-t border-white/10 text-center">
            <p className="font-sinhala text-xs text-white/50">
              {mode === 'login' ? (
                <>
                  ගිණුමක් නොමැතිද?{' '}
                  <button
                    type="button"
                    onClick={() => switchMode('register')}
                    className="text-[#FACC15] hover:underline font-bold ml-1 cursor-pointer"
                  >
                    මෙහි ලියාපදිංචි වන්න
                  </button>
                </>
              ) : (
                <>
                  දැනටමත් ගිණුමක් තිබේද?{' '}
                  <button
                    type="button"
                    onClick={() => switchMode('login')}
                    className="text-[#FACC15] hover:underline font-bold ml-1 cursor-pointer"
                  >
                    මෙහි ලොගින් වන්න
                  </button>
                </>
              )}
            </p>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
