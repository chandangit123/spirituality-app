// src/utils/tracker.js
// Simple LocalStorage-backed meditation tracker utilities.

const STORAGE_KEY = "spiritual_meditation_sessions_v1";

/**
 * Session shape:
 * { id: string, dateISO: "2025-08-30", minutes: number, technique: string | null, timestamp: number }
 */

function loadSessions() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    return JSON.parse(raw);
  } catch (e) {
    console.error("Failed to load sessions", e);
    return [];
  }
}

function saveSessions(sessions) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(sessions));
  } catch (e) {
    console.error("Failed to save sessions", e);
  }
}

export function recordSession({ minutes = 10, technique = null } = {}) {
  const sessions = loadSessions();
  const now = Date.now();
  const dateISO = new Date(now).toISOString().slice(0, 10); // YYYY-MM-DD
  const session = {
    id: `s_${now}`,
    dateISO,
    minutes: Math.max(1, Math.round(minutes)), // integer minutes
    technique,
    timestamp: now,
  };
  sessions.unshift(session); // newest first
  saveSessions(sessions);
  return session;
}

export function clearAllSessions() {
  saveSessions([]);
}

export function getRecentSessions(limit = 20) {
  return loadSessions().slice(0, limit);
}

export function getStats() {
  const sessions = loadSessions();
  const totalMinutes = sessions.reduce((s, x) => s + (x.minutes || 0), 0);

  // compute current streak (consecutive days with at least 1 session)
  // gather set of days we meditated
  const daysSet = new Set(sessions.map((s) => s.dateISO));
  const today = new Date();
  let streak = 0;
  for (let i = 0; ; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    const iso = d.toISOString().slice(0, 10);
    if (daysSet.has(iso)) streak++;
    else break;
  }

  // longest streak computation (optional)
  const uniqueDays = Array.from(daysSet).sort(); // ascending
  let longest = 0;
  let current = 0;
  for (let i = 0; i < uniqueDays.length; i++) {
    if (i === 0) {
      current = 1;
    } else {
      const prev = new Date(uniqueDays[i - 1]);
      const cur = new Date(uniqueDays[i]);
      const diffDays = Math.round((cur - prev) / (1000 * 60 * 60 * 24));
      if (diffDays === 1) current++;
      else current = 1;
    }
    if (current > longest) longest = current;
  }

  return {
    totalMinutes,
    streak,
    longestStreak: longest,
    sessionsCount: sessions.length,
  };
}

/**
 * Badge rules:
 * - "Starter": first session
 * - "Weekly": totalMinutes >= 60 (1 hour)
 * - "Committed": totalMinutes >= 500
 * - "Streak-7": streak >= 7
 * - "Streak-30": streak >= 30
 * - "Centurion": sessionsCount >= 100
 */
export function getBadges() {
  const stats = getStats();
  const badges = [];

  if (stats.sessionsCount >= 1) badges.push({ id: "starter", label: "Starter", desc: "You've completed your first session!" });
  if (stats.totalMinutes >= 60) badges.push({ id: "weekly", label: "1+ Hour", desc: "Accumulated 60+ minutes of meditation." });
  if (stats.totalMinutes >= 500) badges.push({ id: "committed", label: "Committed", desc: "500+ minutes meditated." });
  if (stats.streak >= 7) badges.push({ id: "streak-7", label: "7-Day Streak", desc: "Meditated for 7 days in a row." });
  if (stats.streak >= 30) badges.push({ id: "streak-30", label: "30-Day Streak", desc: "Meditated for 30 days in a row." });
  if (stats.sessionsCount >= 100) badges.push({ id: "centurion", label: "Centurion", desc: "100 meditation sessions!" });

  return badges;
}
