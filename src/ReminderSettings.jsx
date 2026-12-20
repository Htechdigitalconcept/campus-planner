import React, { useEffect, useState } from 'react';
import { Bell, BellOff, CalendarDays, Check, Clock3, Smartphone } from 'lucide-react';
import { getMobileReminderPermission, isNativeReminderPlatform, requestMobileReminderPermission } from './reminders.js';

const defaultPrefs = { enabled: false, studyEnabled: true, examEnabled: true, courseworkEnabled: true, studyLeadMinutes: 10, examLeadMinutes: 60, courseworkLeadHours: 24 };

export default function ReminderSettings({ data, update, notify }) {
  const prefs = { ...defaultPrefs, ...(data.reminders || {}) };
  const [permission, setPermission] = useState(isNativeReminderPlatform() ? 'prompt' : 'unsupported');
  const [working, setWorking] = useState(false);
  const native = isNativeReminderPlatform();

  useEffect(() => {
    if (!native) return;
    getMobileReminderPermission().then(({ display }) => setPermission(display)).catch(() => setPermission('prompt'));
  }, [native]);

  const savePrefs = (patch) => update((current) => ({
    reminders: { ...defaultPrefs, ...(current.reminders || {}), ...patch },
  }));

  const enable = async () => {
    setWorking(true);
    try {
      const result = await requestMobileReminderPermission();
      setPermission(result.display);
      if (result.display === 'granted') {
        savePrefs({ enabled: true });
        notify('Reminders enabled on this device');
      } else {
        notify('Allow notifications in your device settings to enable reminders');
      }
    } catch (error) {
      notify(error?.message || 'Could not request notification permission');
    } finally { setWorking(false); }
  };

  const disable = () => {
    savePrefs({ enabled: false });
    notify('Reminders turned off');
  };

  return <section className="card setting reminder-setting">
    <div className="settinghead"><div className={`seticon ${prefs.enabled ? 'green' : ''}`}>{prefs.enabled ? <Bell size={17}/> : <BellOff size={17}/>}</div><div><h3>Mobile reminders</h3><p>Get a notification before study sessions and upcoming exams.</p></div></div>
    {!native ? <div className="reminder-platform-note"><Smartphone size={17}/><span>Background alarms are supported in the installed Android or iPhone app. The browser version can’t reliably notify you after it’s closed.</span></div> : <>
      {permission === 'denied' && <div className="reminder-permission-note">Notifications are blocked by your device. Allow them for Campus in system settings, then try again.</div>}
      <div className="reminder-enable-row"><div><b>{prefs.enabled ? 'Reminders are on' : 'Turn on reminders'}</b><small>{prefs.enabled ? 'These alarms are scheduled on this device.' : 'Your phone will ask permission before scheduling reminders.'}</small></div>{prefs.enabled ? <button className="reminder-toggle enabled" role="switch" aria-checked="true" onClick={disable}><span/></button> : <button className="btn primary reminder-enable" disabled={working || permission === 'denied'} onClick={enable}>{working ? 'One moment…' : 'Enable reminders'} <Bell size={14}/></button>}</div>
      {prefs.enabled && <div className="reminder-options">
        <label className="reminder-check"><input type="checkbox" checked={prefs.studyEnabled} onChange={(e)=>savePrefs({studyEnabled:e.target.checked})}/><span><Clock3 size={15}/><b>Study sessions</b></span></label>
        <label className="reminder-check"><input type="checkbox" checked={prefs.examEnabled} onChange={(e)=>savePrefs({examEnabled:e.target.checked})}/><span><CalendarDays size={15}/><b>Exams</b></span></label>
        <label className="reminder-check"><input type="checkbox" checked={prefs.courseworkEnabled} onChange={(e)=>savePrefs({courseworkEnabled:e.target.checked})}/><span><Check size={15}/><b>Coursework deadlines</b></span></label>
        {prefs.studyEnabled&&<label className="reminder-select">Remind me before study sessions<select value={prefs.studyLeadMinutes} onChange={(e)=>savePrefs({studyLeadMinutes:Number(e.target.value)})}>{[[0,'At start time'],[5,'5 minutes'],[10,'10 minutes'],[15,'15 minutes'],[30,'30 minutes']].map(([v,t])=><option value={v} key={v}>{t}</option>)}</select></label>}
        {prefs.examEnabled&&<label className="reminder-select">Remind me before exams<select value={prefs.examLeadMinutes} onChange={(e)=>savePrefs({examLeadMinutes:Number(e.target.value)})}>{[[0,'At exam time'],[15,'15 minutes'],[30,'30 minutes'],[60,'1 hour'],[1440,'1 day']].map(([v,t])=><option value={v} key={v}>{t}</option>)}</select></label>}
        {prefs.courseworkEnabled&&<label className="reminder-select">Remind me before coursework is due<select value={prefs.courseworkLeadHours} onChange={(e)=>savePrefs({courseworkLeadHours:Number(e.target.value)})}>{[[0,'At due time'],[1,'1 hour'],[3,'3 hours'],[6,'6 hours'],[12,'12 hours'],[24,'1 day'],[48,'2 days']].map(([v,t])=><option value={v} key={v}>{t}</option>)}</select></label>}
        <div className="reminder-caption"><Check size={13}/> Study reminders repeat weekly. Exam and coursework reminders are scheduled once for each deadline.</div>
      </div>}
    </>}
  </section>;
}
