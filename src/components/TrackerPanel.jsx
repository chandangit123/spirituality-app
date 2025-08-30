// src/components/TrackerPanel.jsx
import React, { useEffect, useState } from "react";
import { getStats, getBadges, getRecentSessions, clearAllSessions } from "../utils/tracker";
import "./TrackerPanel.css";

export default function TrackerPanel() {
  const [stats, setStats] = useState(getStats());
  const [badges, setBadges] = useState(getBadges());
  const [recent, setRecent] = useState(getRecentSessions(10));

  // refresh helper (call this after recording sessions)
  const refresh = () => {
    setStats(getStats());
    setBadges(getBadges());
    setRecent(getRecentSessions(10));
  };

  useEffect(() => {
    // listen to storage events from other tabs
    const handler = () => refresh();
    window.addEventListener("storage", handler);
    return () => window.removeEventListener("storage", handler);
  }, []);

  const handleClear = () => {
    if (!window.confirm("Clear all recorded sessions? This cannot be undone.")) return;
    clearAllSessions();
    refresh();
  };

  return (
    <aside className="tracker-panel">
      <h3>Practice Tracker</h3>

      <div className="stats">
        <div className="stat">
          <div className="stat-value">{stats.totalMinutes}</div>
          <div className="stat-label">Total minutes</div>
        </div>
        <div className="stat">
          <div className="stat-value">{stats.sessionsCount}</div>
          <div className="stat-label">Sessions</div>
        </div>
        <div className="stat">
          <div className="stat-value">{stats.streak}</div>
          <div className="stat-label">Current streak (days)</div>
        </div>
      </div>

      <div className="badges">
        <h4>Badges</h4>
        <div className="badge-list">
          {badges.length === 0 && <div className="no-badge">No badges yet — keep practicing!</div>}
          {badges.map((b) => (
            <div key={b.id} className="badge" title={b.desc}>
              <div className="badge-icon">🏅</div>
              <div className="badge-text">
                <div className="badge-label">{b.label}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="recent">
        <h4>Recent</h4>
        {recent.length === 0 && <div className="no-sessions">No sessions recorded yet.</div>}
        <ul>
          {recent.map((r) => (
            <li key={r.id}>
              <span className="recent-date">{r.dateISO}</span>
              <span className="recent-mins">{r.minutes} m</span>
              {r.technique && <span className="recent-tech">— {r.technique}</span>}
            </li>
          ))}
        </ul>
      </div>

      <div className="tracker-actions">
        <button className="refresh" onClick={refresh}>Refresh</button>
        <button className="clear" onClick={handleClear}>Clear All</button>
      </div>
    </aside>
  );
}
