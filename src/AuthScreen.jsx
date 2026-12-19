import React, { useState } from 'react';
import { ArrowUpRight, GraduationCap, ShieldCheck, Sparkles } from 'lucide-react';

export default function AuthScreen({ client, initialMode = 'signup', onBack }) {
  const [mode, setMode] = useState(initialMode);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState('');
  const [error, setError] = useState('');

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

  return <main className="auth-page"><section className="auth-card"><div className="auth-brand"><span><GraduationCap size={21}/></span>campus<span className="auth-period">.</span></div>{onBack&&<button className="auth-back" onClick={onBack}>← Back to Campus</button>}<div className="auth-intro"><small><Sparkles size={13}/> YOUR ACADEMIC SPACE</small><h1>{mode === 'signup' ? 'Your dashboard, anywhere.' : 'Welcome back.'}</h1><p>{mode === 'signup' ? 'Create your private student account and keep your academic planner in sync across devices.' : 'Sign in to pick up right where you left off.'}</p></div><form onSubmit={submit}><label>Email address<input type="email" autoComplete="email" required value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com"/></label><label>Password<input type="password" autoComplete={mode === 'signup' ? 'new-password' : 'current-password'} minLength="8" required value={password} onChange={e=>setPassword(e.target.value)} placeholder="At least 8 characters"/></label>{error&&<div className="auth-error" role="alert">{error}</div>}{notice&&<div className="auth-notice" role="status">{notice}</div>}<button className="btn primary auth-submit" disabled={busy}>{busy?'Please wait…':mode==='signup'?'Create student account':'Sign in'} <ArrowUpRight size={15}/></button></form><button className="auth-switch" onClick={()=>{setMode(mode==='signup'?'signin':'signup');setError('');setNotice('')}}>{mode==='signup'?'Already have an account? Sign in':'New to Campus? Create an account'}</button><div className="auth-security"><ShieldCheck size={15}/><span>Your records are private to your account and stored securely in your cloud workspace.</span></div></section></main>;
}
