import React, { useEffect, useRef } from 'react';
import { FINAL_PASSWORD } from '../data/levels.js';
import { sounds } from '../game/sounds.js';
import './VictoryScreen.css';

function Confetti() {
  const colors = ['#00E5FF','#69FF47','#FFE135','#FF4081','#9C4DFF','#FF8C00'];
  return (
    <div className="confetti-container" aria-hidden="true">
      {Array.from({ length: 50 }).map((_, i) => (
        <div
          key={i}
          className="confetti-piece"
          style={{
            left: `${Math.random() * 100}%`,
            background: colors[i % colors.length],
            animationDelay: `${Math.random() * 3}s`,
            animationDuration: `${2.5 + Math.random() * 2}s`,
            width: `${6 + Math.random() * 8}px`,
            height: `${6 + Math.random() * 8}px`,
            borderRadius: Math.random() > 0.5 ? '50%' : '2px',
          }}
        />
      ))}
    </div>
  );
}

function formatTime(ms) {
  if (!ms) return '—';
  const totalSecs = Math.floor(ms / 1000);
  const m = Math.floor(totalSecs / 60);
  const s = totalSecs % 60;
  return `${m}m ${s}s`;
}

export default function VictoryScreen({ player, levels, onRestart, onShowLeaderboard }) {
  const hasPlayed = useRef(false);

  useEffect(() => {
    if (!hasPlayed.current) {
      hasPlayed.current = true;
      sounds.levelComplete();
    }
  }, []);

  const completionTime = player.endTime && player.startTime
    ? player.endTime - player.startTime
    : null;

  const stats = [
    { label: '⭐ Final Score',    value: player.score.toLocaleString(),       color: '#FFE135' },
    { label: '📋 Levels Done',   value: `${player.completedLevels.length}/${levels.length}`, color: '#00E5FF' },
    { label: '⏱ Total Time',     value: formatTime(completionTime),           color: '#69FF47' },
    { label: '🔤 Letters Found', value: player.collectedLetters.join(' · '),  color: '#FF4081' },
    { label: '🔐 Password',       value: FINAL_PASSWORD,                       color: '#9C4DFF' },
  ];

  return (
    <div className="victory-screen">
      <div className="star-bg" />
      <Confetti />

      <div className="victory-card animate-pop">
        {/* Trophy */}
        <div className="victory-trophy animate-float">🏆</div>

        {/* Title */}
        <div className="victory-title-row">
          <div className="victory-title">
            <span className="cyber-glow">CYBER QUEST</span>
            <span className="complete-glow">COMPLETE!</span>
          </div>
        </div>

        <p className="victory-player">
          Amazing work, <strong>{player.name}</strong>! 🎉<br/>
          You coded your way to safety!
        </p>

        {/* Letters */}
        <div className="victory-letters">
          <div className="victory-letters__label">🔤 YOUR CYBER LETTERS</div>
          <div className="victory-letters__row">
            {player.collectedLetters.map((letter, i) => (
              <div
                key={i}
                className="victory-letter animate-pop"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                {letter}
              </div>
            ))}
          </div>
          <div className="victory-password-reveal">
            🔐 Password: <strong>{FINAL_PASSWORD}</strong>
          </div>
        </div>

        {/* Stats */}
        <div className="victory-stats">
          {stats.map((stat, i) => (
            <div key={i} className="victory-stat">
              <span className="victory-stat__label">{stat.label}</span>
              <span className="victory-stat__value" style={{ color: stat.color }}>{stat.value}</span>
            </div>
          ))}
        </div>

        {/* Star rating */}
        <div className="victory-stars">
          {['⭐','⭐','⭐'].map((star, i) => (
            <span key={i} className="victory-star" style={{ animationDelay: `${i * 0.2}s` }}>
              {star}
            </span>
          ))}
        </div>

        {/* Buttons */}
        <div className="victory-actions">
          <button
            id="play-again-btn"
            className="btn btn-run btn-lg victory-btn"
            onClick={onRestart}
          >
            ⚡ Play Again
          </button>
          <button
            id="view-leaderboard-btn"
            className="btn btn-purple btn-lg victory-btn"
            onClick={onShowLeaderboard}
          >
            🏆 Leaderboard
          </button>
        </div>

        {/* Badge */}
        <div className="victory-badge">
          🛡️ Certified Cyber Hero
        </div>
      </div>
    </div>
  );
}
