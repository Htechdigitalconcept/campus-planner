import React,{useState} from 'react';
import {ArrowLeft,ArrowRight,ArrowUpRight,BookOpen,CalendarCheck,Check,GraduationCap,ShieldCheck,Sparkles,Target,TrendingUp,Zap} from 'lucide-react';

const focusOptions=[
 {id:'grades',label:'Lift my grades',hint:'Track CGPA and set goals',icon:TrendingUp},
 {id:'organise',label:'Get organised',hint:'Plan study time that sticks',icon:CalendarCheck},
 {id:'exams',label:'Feel ready for exams',hint:'Break revision into steps',icon:BookOpen},
];

export default function Onboarding({initial,scale,onComplete,onSkip}){
 const [profile,setProfile]=useState({...initial,focus:initial?.focus||'grades'});
 const [gradeScale,setGradeScale]=useState(scale||'5.0');
 const [step,setStep]=useState(1);
 const [spark,setSpark]=useState(false);
 const set=(key,value)=>setProfile(current=>({...current,[key]:value}));
 const submit=e=>{
  e.preventDefault();
  if(step===1){setStep(2);return}
  setSpark(true);
  onComplete({...profile,name:(profile.name||'').trim(),institution:(profile.institution||'').trim(),program:(profile.program||'').trim()},gradeScale);
 };
 const focus=focusOptions.find(x=>x.id===profile.focus)||focusOptions[0];
 const FocusIcon=focus.icon;
 return <main className="onboarding onboarding-interactive">
  <section className="onboard-story">
   <div className="onboard-brand"><span><GraduationCap size={21}/></span>campus<span className="brand-period">.</span></div>
   <div className="onboard-copy" key={step}>
    <small><Sparkles size={13}/> {step===1?'YOUR ACADEMIC SPACE':'A PLAN THAT FITS YOU'}</small>
    <h1>{step===1?(profile.name?<>Hey, {profile.name.split(' ')[0]}.<br/>Let’s make it yours.</>:<>A fresh start<br/>feels good.</>):<>Your goals,<br/>your kind of<br/>progress.</>}</h1>
    <p>{step===1?'A couple of quick details make your dashboard feel more like your own. Everything here is optional.':`We’ll shape your workspace around ${focus.label.toLowerCase()}—and you can change your plan whenever you like.`}</p>
    <div className="onboard-points"><div><ShieldCheck size={17}/><span><b>Just yours</b><small>Your dashboard belongs to your account.</small></span></div><div><ArrowUpRight size={17}/><span><b>Ready anywhere</b><small>Pick up where you left off on any device.</small></span></div></div>
    <div className="onboard-mini-preview"><div className="mini-preview-top"><span><Sparkles size={13}/> YOUR FIRST FOCUS</span><span className="mini-live-dot"/></div><div className="mini-preview-main"><span className="mini-focus-icon"><FocusIcon size={20}/></span><div><small>LET’S START WITH</small><b>{step===1?'Your academic goals':focus.label}</b></div><ArrowRight size={16}/></div><div className="mini-preview-foot"><i style={{width:step===1?'40%':'78%'}}/><span>{step===1?'Your space is taking shape':'You’re off to a great start'}</span></div></div>
   </div>
   <div className={`onboard-decoration ${spark?'sparked':''}`}><div className="onboard-circle">✦</div><div className="onboard-book">▰<br/>▰</div></div>
   <footer>Campus · Your academic journey, your way</footer>
  </section>
  <section className="onboard-formside"><form className="onboard-form onboard-step-form" onSubmit={submit}>
   <div className="onboard-mobilebrand"><span><GraduationCap size={18}/></span>campus<span>.</span></div>
   <div className="onboard-progress"><div className="onboard-progress-label"><span>YOUR QUICK SETUP</span><b>0{step} <i>/ 02</i></b></div><div className="onboard-progress-track"><i style={{width:step===1?'50%':'100%'}}/></div><div className="onboard-step-names"><span className={step===1?'current':''}><i>{step>1?<Check size={11}/>:1}</i>About you</span><span className={step===2?'current':''}><i>2</i>Your study style</span></div></div>
   <div className="onboard-step-content" key={step}>
    {step===1?<>
     <h2>Let’s get acquainted</h2><p className="onboard-intro">A few details help Campus feel like your space.</p>
     <label>Your name <span>OPTIONAL</span><input autoFocus autoComplete="given-name" value={profile.name||''} onChange={e=>set('name',e.target.value)} placeholder="What should we call you?"/></label>
     <label>Institution <span>OPTIONAL</span><input autoComplete="organization" value={profile.institution||''} onChange={e=>set('institution',e.target.value)} placeholder="University or college"/></label>
     <div className="onboard-fields-row"><label>Programme / department <span>OPTIONAL</span><input value={profile.program||''} onChange={e=>set('program',e.target.value)} placeholder="e.g. Computer Science"/></label><label>Current year <span>OPTIONAL</span><select value={profile.year||''} onChange={e=>set('year',e.target.value)}><option value="">Choose year</option>{['Year 1','Year 2','Year 3','Year 4','Year 5','Year 6+','Postgraduate'].map(y=><option key={y}>{y}</option>)}</select></label></div>
     <div className="onboard-encouragement"><span>✦</span> No pressure—skip anything you’re not ready to share.</div>
    </>:<>
     <h2>What would you like to focus on?</h2><p className="onboard-intro">Pick a starting point. You can explore everything later.</p>
     <div className="onboard-focus-grid">{focusOptions.map(({id,label,hint,icon:Icon})=><button key={id} type="button" className={`onboard-focus ${profile.focus===id?'chosen':''}`} onClick={()=>set('focus',id)}><span className="focus-icon"><Icon size={17}/></span><span className="focus-copy"><b>{label}</b><small>{hint}</small></span><i className="focus-check">{profile.focus===id&&<Check size={11}/>}</i></button>)}</div>
     <fieldset className="onboard-grades"><legend>Choose your grading scale</legend><div className="onboard-scales">{[['5.0','Five-point','A to F, including E'],['4.0','Four-point','A to F']].map(([value,label,detail])=><button key={value} type="button" className={gradeScale===value?'selected':''} onClick={()=>setGradeScale(value)}><i/><span><b>{label}</b><small>{detail}</small></span></button>)}</div><small className="onboard-helper">You can customise grade points and cutoffs later.</small></fieldset>
     <div className="onboard-ready"><span><Zap size={15}/></span><p><b>Great choice, {profile.name?.trim().split(/\s+/)[0]||'student'}.</b> Your workspace is ready to grow with you.</p></div>
    </>}
   </div>
   <div className="onboard-actions">{step===2&&<button className="onboard-back" type="button" onClick={()=>setStep(1)}><ArrowLeft size={15}/> Back</button>}<button className="btn primary onboard-submit" type="submit">{step===1?'Continue':'Create my workspace'} {step===1?<ArrowRight size={15}/>:<ArrowUpRight size={15}/>}</button></div>
   <button className="onboard-skip" type="button" onClick={onSkip}>Skip setup for now</button>
   <div className="onboard-privacy"><ShieldCheck size={14}/> Your profile and study data sync to your private account.</div>
  </form></section>
 </main>;
}
