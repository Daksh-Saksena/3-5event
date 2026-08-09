import React from 'react';
import './Leaderboard.css';

function formatTime(ms) {
  if (!ms) return '—';
  const totalSecs = Math.floor(ms / 1000);
  const m = Math.floor(totalSecs / 60);
  const s = totalSecs % 60;
  return `${m}m ${s}s`;
}

export default function Leaderboard({ leaderboard, playerName, onBack }) {
  const sorted = [...leaderboard].sort((a, b) => b.score - a.score);

  const medals = ['🥇','🥈','🥉'];

  return (
    <div className="leaderboard-screen">
      <div className="star-bg" />

      <div className="leaderboard-card animate-pop">
        {/* Header */}
        <div className="lb-header">
          <div className="lb-icon animate-float">🏆</div>
          <h1 className="lb-title">CYBER QUEST LEADERBOARD</h1>
          <p className="lb-subtitle">Top Cyber Heroes</p>
        </div>

        {/* Table */}
        {sorted.length === 0 ? (
          <div className="lb-empty">
            <div style={{ fontSize: '3rem' }}>🌟</div>
            <p>No players yet — be the first!</p>
          </div>
        ) : (
          <div className="lb-table">
            <div className="lb-table__header">
              <span>RANK</span>
              <span>PLAYER</span>
              <span>SCORE</span>
              <span>TIME</span>
            </div>
            {sorted.map((entry, idx) => {
              const isYou = entry.name === playerName;
              return (
                <div
                  key={idx}
                  className={`lb-row ${isYou ? 'lb-row--you' : ''} ${idx < 3 ? `lb-row--top${idx + 1}` : ''}`}
                >
                  <span className="lb-rank">
                    {medals[idx] || `#${idx + 1}`}
                  </span>
                  <span className="lb-name">
                    {entry.name}
                    {isYou && <span className="lb-you-badge">YOU</span>}
                  </span>
                  <span className="lb-score">{entry.score.toLocaleString()}</span>
                  <span className="lb-time">{formatTime(entry.time)}</span>
                </div>
              );
            })}
          </div>
        )}

        {/* Back button */}
        <button
          id="leaderboard-back-btn"
          className="btn btn-primary btn-md lb-back-btn"
          onClick={onBack}
        >
          ← Back
        </button>
      </div>
    </div>
  );
}
