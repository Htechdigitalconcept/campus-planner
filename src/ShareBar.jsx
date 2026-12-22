import React, { useState } from 'react';
import { Check, Copy, Share2 } from 'lucide-react';

const appUrl = 'https://campuscgp.vercel.app/';
const shareText = 'Campus CGPA Planner keeps your CGPA, study plan and exam prep together. Take a look:';

function BrandIcon({ platform }) {
  if (platform === 'WhatsApp') return <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M20.5 3.5A11.85 11.85 0 0 0 12.06 0C5.49 0 .15 5.34.15 11.91c0 2.1.55 4.15 1.59 5.96L.05 24l6.27-1.64a11.9 11.9 0 0 0 5.73 1.46h.01c6.56 0 11.9-5.34 11.9-11.91 0-3.18-1.24-6.17-3.46-8.41ZM12.06 21.8h-.01a9.86 9.86 0 0 1-5.02-1.37l-.36-.21-3.72.98.99-3.63-.24-.37a9.86 9.86 0 0 1-1.51-5.29c0-5.45 4.43-9.88 9.88-9.88 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 0 1 2.89 6.99c0 5.45-4.43 9.88-9.89 9.88Zm5.42-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.23-.65.08-.3-.15-1.25-.46-2.39-1.47-.88-.78-1.47-1.75-1.64-2.05-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.38-.03-.53-.07-.15-.67-1.62-.92-2.22-.24-.58-.48-.5-.67-.51h-.58c-.2 0-.52.08-.8.38-.27.3-1.04 1.02-1.04 2.49s1.07 2.89 1.22 3.09c.15.2 2.1 3.2 5.09 4.48.71.31 1.27.49 1.7.63.72.23 1.37.2 1.88.12.58-.09 1.76-.72 2.01-1.42.25-.7.25-1.3.17-1.42-.07-.13-.27-.2-.57-.35Z"/></svg>;
  if (platform === 'Facebook') return <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M13.5 21v-8.2h2.76l.41-3.2H13.5V7.56c0-.93.26-1.56 1.6-1.56h1.7V3.14c-.3-.04-1.32-.14-2.5-.14-2.48 0-4.18 1.51-4.18 4.29V9.6H7.3v3.2h2.82V21h3.38Z"/></svg>;
  if (platform === 'X') return <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M18.9 2H22l-6.78 7.75L23.2 22h-6.25l-4.9-7.43L5.55 22H2.42l7.25-8.29L1.8 2h6.41l4.43 6.96L18.9 2Zm-1.1 18h1.73L7.26 3.89H5.4L17.8 20Z"/></svg>;
  return null;
}

export default function ShareBar() {
  const [copied, setCopied] = useState(false);
  const url = encodeURIComponent(appUrl);
  const text = encodeURIComponent(shareText);
  const links = [
    { name: 'WhatsApp', href: `https://wa.me/?text=${text}%20${url}` },
    { name: 'Facebook', href: `https://www.facebook.com/sharer/sharer.php?u=${url}` },
    { name: 'X', href: `https://twitter.com/intent/tweet?text=${text}&url=${url}` },
    { name: 'LinkedIn', href: `https://www.linkedin.com/sharing/share-offsite/?url=${url}` },
  ];

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(appUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.prompt('Copy the Campus link:', appUrl);
    }
  };

  const nativeShare = async () => {
    if (!navigator.share) return copyLink();
    try { await navigator.share({ title: 'Campus CGPA Planner — CGPA Calculator & Study Planner', text: shareText, url: appUrl }); } catch { /* Share sheet dismissed. */ }
  };

  return <div className="share-bar"><div className="share-copy"><b>Know a student who’d love Campus?</b><span>Share the planner with your study circle.</span></div><div className="share-actions" aria-label="Share Campus"><button className="share-action share-native" onClick={nativeShare} aria-label="Share Campus"><Share2 size={17}/></button>{links.map(({name,href})=><a className={`share-action share-${name.toLowerCase()}`} key={name} href={href} target="_blank" rel="noopener noreferrer" aria-label={`Share on ${name}`} title={`Share on ${name}`}><BrandIcon platform={name}/></a>)}<button className="share-action share-copy-link" onClick={copyLink} aria-label={copied?'Link copied':'Copy app link'} title={copied?'Copied!':'Copy link'}>{copied?<Check size={17}/>:<Copy size={16}/>}</button></div></div>;
}
