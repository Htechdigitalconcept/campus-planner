import { Capacitor } from '@capacitor/core';
import { LocalNotifications } from '@capacitor/local-notifications';

const weekdayNumber = { Sunday: 1, Monday: 2, Tuesday: 3, Wednesday: 4, Thursday: 5, Friday: 6, Saturday: 7 };

const reminderId = (value) => {
  let hash = 2166136261;
  for (const char of value) hash = Math.imul(hash ^ char.charCodeAt(0), 16777619);
  return (hash >>> 0) % 2147483647 || 1;
};

export const isNativeReminderPlatform = () => Capacitor.isNativePlatform();

export async function requestMobileReminderPermission() {
  if (!isNativeReminderPlatform()) return { display: 'unsupported' };
  return LocalNotifications.requestPermissions();
}

export async function getMobileReminderPermission() {
  if (!isNativeReminderPlatform()) return { display: 'unsupported' };
  return LocalNotifications.checkPermissions();
}

export async function clearMobileReminders() {
  if (!isNativeReminderPlatform()) return;
  const pending = await LocalNotifications.getPending();
  const notifications = pending.notifications
    .filter((notification) => notification.extra?.campusPlannerReminder)
    .map(({ id }) => ({ id }));
  if (notifications.length) await LocalNotifications.cancel({ notifications });
}

export async function syncMobileReminders(data) {
  if (!isNativeReminderPlatform()) return;
  const { display } = await LocalNotifications.checkPermissions();
  if (display !== 'granted') return;

  const pending = await LocalNotifications.getPending();
  const existing = pending.notifications
    .filter((notification) => notification.extra?.campusPlannerReminder)
    .map(({ id }) => ({ id }));
  if (existing.length) await LocalNotifications.cancel({ notifications: existing });

  const prefs = data.reminders || {};
  if (!prefs.enabled) return;

  const notifications = [];
  if (prefs.studyEnabled !== false) {
    for (const session of data.sessions || []) {
      if (session.type !== 'study' || !weekdayNumber[session.day] || !session.start) continue;
      const [hour, minute] = session.start.split(':').map(Number);
      if (!Number.isFinite(hour) || !Number.isFinite(minute)) continue;
      let weekday = weekdayNumber[session.day];
      let alarmMinutes = hour * 60 + minute - Math.max(0, Number(prefs.studyLeadMinutes) || 0);
      while (alarmMinutes < 0) {
        alarmMinutes += 1440;
        weekday = weekday === 1 ? 7 : weekday - 1;
      }
      const alarmHour = Math.floor(alarmMinutes / 60);
      const alarmMinute = alarmMinutes % 60;
      const lead = Math.max(0, Number(prefs.studyLeadMinutes) || 0);
      notifications.push({
        id: reminderId(`study:${session.id}`),
        title: 'Study time 📚',
        body: lead ? `${session.subject || 'Your study session'} starts in ${lead} minutes. You’ve got this!` : `${session.subject || 'Your study session'} starts now. You’ve got this!`,
        extra: { campusPlannerReminder: true, kind: 'study', itemId: session.id },
        schedule: {
          on: { weekday, hour: alarmHour, minute: alarmMinute },
          repeats: true,
          allowWhileIdle: true,
        },
      });
    }
  }

  if (prefs.examEnabled !== false) {
    for (const exam of data.exams || []) {
      if (!exam.date) continue;
      const examTime = new Date(`${exam.date}T${exam.time || '09:00'}:00`);
      const remindAt = new Date(examTime.getTime() - (Number(prefs.examLeadMinutes) || 0) * 60_000);
      if (Number.isNaN(remindAt.getTime()) || remindAt.getTime() <= Date.now()) continue;
      notifications.push({
        id: reminderId(`exam:${exam.id}`),
        title: 'Exam coming up 🎓',
        body: `${exam.course || exam.code || 'Your exam'} is scheduled for ${examTime.toLocaleString([], { weekday: 'short', month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' })}.`,
        extra: { campusPlannerReminder: true, kind: 'exam', itemId: exam.id },
        schedule: { at: remindAt, allowWhileIdle: true },
      });
    }
  }

  if (prefs.courseworkEnabled !== false) {
    for (const item of data.coursework || []) {
      if (item.completed || !item.dueDate) continue;
      const dueAt = new Date(`${item.dueDate}T${item.dueTime || '23:59'}:00`);
      const remindAt = new Date(dueAt.getTime() - (Number(prefs.courseworkLeadHours) || 0) * 60 * 60_000);
      if (Number.isNaN(remindAt.getTime()) || remindAt.getTime() <= Date.now()) continue;
      notifications.push({
        id: reminderId(`coursework:${item.id}`),
        title: 'Coursework deadline approaching 📌',
        body: `${item.title || 'Coursework'}${item.course ? ` · ${item.course}` : ''} is due ${dueAt.toLocaleString([], { weekday: 'short', month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' })}.`,
        extra: { campusPlannerReminder: true, kind: 'coursework', itemId: item.id },
        schedule: { at: remindAt, allowWhileIdle: true },
      });
    }
  }

  if (notifications.length) await LocalNotifications.schedule({ notifications });
}
