import React from 'react';
import './AdminScreen.css';

function formatTime(ms) {
  if (!ms) return '—';
  const s = Math.floor(ms / 1000);
  return `${Math.floor(s/60)}m ${s%60}s`;
}

export default function AdminScreen({ leaderboard, onBack }) {
  const sorted = [...leaderboard].sort((a, b) => b.score - a.score);

  return (
    <div className="admin-screen">
      <div className="admin-card">
        <div className="admin-header">
          <div className="admin-title">
            <span>🔧</span>
            <span>CYBER QUEST — ADMIN PANEL</span>
          </div>
          <button className="btn btn-ghost btn-sm" onClick={onBack}>← Back</button>
        </div>

        <div className="admin-stats-row">
          <div className="admin-stat-box">
            <div className="admin-stat-value">{leaderboard.length}</div>
            <div className="admin-stat-label">Players</div>
          </div>
          <div className="admin-stat-box">
            <div className="admin-stat-value">
              {leaderboard.length > 0 ? Math.max(...leaderboard.map(e => e.score)).toLocaleString() : '—'}
            </div>
            <div className="admin-stat-label">Top Score</div>
          </div>
          <div className="admin-stat-box">
            <div className="admin-stat-value">
              {leaderboard.length > 0
                ? Math.round(leaderboard.reduce((a,b) => a + b.score, 0) / leaderboard.length).toLocaleString()
                : '—'}
            </div>
            <div className="admin-stat-label">Avg Score</div>
          </div>
        </div>

        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Name</th>
                <th>Score</th>
                <th>Time</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {sorted.length === 0 ? (
                <tr>
                  <td colSpan={5} className="admin-empty">No players yet</td>
                </tr>
              ) : (
                sorted.map((entry, i) => (
                  <tr key={i} className={i < 3 ? 'admin-row--top' : ''}>
                    <td>{i + 1}</td>
                    <td className="admin-name">{entry.name}</td>
                    <td className="admin-score">{entry.score.toLocaleString()}</td>
                    <td>{formatTime(entry.time)}</td>
                    <td className="admin-date">
                      {entry.date ? new Date(entry.date).toLocaleString() : '—'}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="admin-note">
          💡 Access this panel at <code>/#admin</code> or via the hidden button on the start screen.
        </div>

        <button
          className="btn btn-danger btn-sm"
          onClick={() => {
            if (window.confirm('Clear all leaderboard data?')) {
              localStorage.removeItem('cyberquest_lb');
              window.location.reload();
            }
          }}
        >
          🗑 Clear Leaderboard
        </button>
      </div>
    </div>
  );
}
