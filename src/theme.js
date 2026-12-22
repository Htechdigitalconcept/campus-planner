export const THEME_KEY='campus-theme';
export const readTheme=()=>{
 try{const t=localStorage.getItem(THEME_KEY);if(t==='dark'||t==='light')return t}catch{}
 return window.matchMedia&&window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';
};
export const applyTheme=(t)=>{
 const el=document.documentElement;
 el.dataset.theme=t;
 el.style.colorScheme=t;
 const m=document.querySelector('meta[name="theme-color"]');
 if(m)m.content=t==='dark'?'#0e1624':'#102545';
};
export const saveTheme=(t)=>{try{localStorage.setItem(THEME_KEY,t)}catch{};applyTheme(t)};
export const toggleTheme=(current)=>{const next=current==='dark'?'light':'dark';saveTheme(next);return next};
