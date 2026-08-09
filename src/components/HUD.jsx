import React from 'react';
import { TOTAL_LEVELS } from '../data/levels.js';
import './HUD.css';

export default function HUD({ player, level, levelIndex, totalLevels, time, onShowLeaderboard, onRestart }) {
  const letters = player.collectedLetters;

  return (
    <div className="hud" role="banner">
      {/* Logo */}
      <div className="hud-logo">
        <span className="hud-logo__cyber">CYBER</span>
        <span className="hud-logo__quest">QUEST</span>
      </div>

      <div className="hud-divider" />

      {/* Level */}
      <div className="hud-item">
        <div className="hud-label">LEVEL</div>
        <div className="hud-value text-cyan">{levelIndex + 1}/{totalLevels}</div>
      </div>

      <div className="hud-divider" />

      {/* Score */}
      <div className="hud-item">
        <div className="hud-label">⭐ SCORE</div>
        <div className="hud-value text-yellow" id="score-display">{player.score.toLocaleString()}</div>
      </div>

      <div className="hud-divider" />

      {/* Timer */}
      <div className="hud-item">
        <div className="hud-label">⏱ TIME</div>
        <div className="hud-value" id="timer-display">{time}</div>
      </div>

      <div className="hud-divider" />

      {/* Letters */}
      <div className="hud-item hud-letters">
        <div className="hud-label">🔤 LETTERS</div>
        <div className="hud-letters__row">
          {Array.from({ length: totalLevels }).map((_, i) => {
            const letter = letters[i];
            const isNew = i === letters.length - 1 && letters.length > 0;
            return (
              <div
                key={i}
                className={`letter-badge-sm ${letter ? '' : 'empty'} ${isNew ? 'new' : ''}`}
                title={letter ? `Letter ${i + 1}: ${letter}` : 'Not yet collected'}
                aria-label={letter ? `Letter ${letter}` : 'Empty'}
              >
                {letter || '_'}
              </div>
            );
          })}
        </div>
      </div>

      {/* Player name */}
      <div className="hud-divider" />
      <div className="hud-item">
        <div className="hud-label">👤 PLAYER</div>
        <div className="hud-value hud-playername" title={player.name}>{player.name}</div>
      </div>

      {/* Right side buttons */}
      <div className="hud-actions">
        <button
          className="btn btn-ghost btn-xs"
          onClick={onShowLeaderboard}
          title="View leaderboard"
        >
          🏆
        </button>
        <button
          className="btn btn-ghost btn-xs"
          onClick={onRestart}
          title="Restart game"
        >
          ↩
        </button>
      </div>
    </div>
  );
}
