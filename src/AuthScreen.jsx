import React, { useState } from 'react';
import { ArrowUpRight, GraduationCap, ShieldCheck, Sparkles } from 'lucide-react';

export default function AuthScreen({ client, initialMode = 'signup', onBack }) {
  const [mode, setMode] = useState(initialMode);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState('');
  const [error, setError] = useState('');

  const continueWithGoogle = async () => {
    setBusy(true); setError(''); setNotice('');
    try {
      const { error: authError } = await client.auth.signInWithOAuth({
        provider: 'google',
        options: { redirectTo: window.location.origin },
      });
      if (authError) throw authError;
    } catch (err) {
      setError(err.message || 'Google sign-in could not be started. Please try again.');
      setBusy(false);
    }
  };

  const submit = async (event) => {
    event.preventDefault();
    setBusy(true); setError(''); setNotice('');
    try {
      const result = mode === 'signup'
        ? await client.auth.signUp({ email: email.trim(), password, options: { emailRedirectTo: window.location.origin } })
        : await client.auth.signInWithPassword({ email: email.trim(), password });
      if (result.error) throw result.error;
      if (mode === 'signup' && !result.data.session) setNotice('Check your email for a confirmation link, then come back and sign in.');
    } catch (err) {
      setError(err.message || 'Could not complete that request. Please try again.');
    } finally { setBusy(false); }
  };

  return <main className="auth-page"><section className="auth-card"><div className="auth-brand"><span><GraduationCap size={21}/></span>campus<span className="auth-period">.</span></div>{onBack&&<button className="auth-back" onClick={onBack}>← Back to Campus</button>}<div className="auth-intro"><small><Sparkles size={13}/> YOUR ACADEMIC SPACE</small><h1>{mode === 'signup' ? 'Your dashboard, anywhere.' : 'Welcome back.'}</h1><p>{mode === 'signup' ? 'Create your private student account and keep your academic planner in sync across devices.' : 'Sign in to pick up right where you left off.'}</p></div><form onSubmit={submit}><button type="button" className="google-auth-button" onClick={continueWithGoogle} disabled={busy}><svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5Z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.74 7.18l7.67 5.95c4.48-4.14 7.11-10.24 7.11-17.6Z"/><path fill="#FBBC05" d="M10.53 28.59A14.4 14.4 0 0 1 9.75 24c0-1.59.27-3.13.76-4.59l-7.98-6.19A23.9 23.9 0 0 0 0 24c0 3.88.93 7.55 2.56 10.78l7.97-6.19Z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.9-5.8l-7.67-5.95c-2.13 1.43-4.85 2.28-8.23 2.28-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 43.62 14.62 48 24 48Z"/></svg>Continue with Google</button><div className="auth-divider"><span>or continue with email</span></div>{error&&<div className="auth-error" role="alert">{error}</div>}{notice&&<div className="auth-notice" role="status">{notice}</div>}<label>Email address<input type="email" autoComplete="email" required value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com"/></label><label>Password<input type="password" autoComplete={mode === 'signup' ? 'new-password' : 'current-password'} minLength="8" required value={password} onChange={e=>setPassword(e.target.value)} placeholder="At least 8 characters"/></label><button className="btn primary auth-submit" disabled={busy}>{busy?'Please wait…':mode==='signup'?'Create student account':'Sign in'} <ArrowUpRight size={15}/></button></form><button className="auth-switch" onClick={()=>{setMode(mode==='signup'?'signin':'signup');setError('');setNotice('')}}>{mode==='signup'?'Already have an account? Sign in':'New to Campus? Create an account'}</button><div className="auth-security"><ShieldCheck size={15}/><span>Your records are private to your account and stored securely in your cloud workspace.</span></div></section></main>;
}
