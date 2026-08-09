import React, { useState, useEffect } from 'react';
import './StartScreen.css';

const FLOATING_ICONS = ['🛡️','🔐','💻','🔑','⚡','🚀','🌐','🔒','💡','⭐'];

export default function StartScreen({ onStart, onShowLeaderboard, onAdmin }) {
  const [name, setName] = useState('');
  const [animating, setAnimating] = useState(false);
  const [error, setError] = useState('');

  const handleStart = () => {
    const trimmed = name.trim();
    if (!trimmed) {
      setError('Please enter your name first!');
      return;
    }
    if (trimmed.length < 2) {
      setError('Name must be at least 2 characters!');
      return;
    }
    setAnimating(true);
    setTimeout(() => onStart(trimmed), 600);
  };

  const handleKey = (e) => {
    if (e.key === 'Enter') handleStart();
  };

  return (
    <div className={`start-screen ${animating ? 'start-screen--exit' : ''}`}>
      <div className="star-bg" />

      {/* Floating background icons */}
      <div className="floating-icons" aria-hidden>
        {FLOATING_ICONS.map((icon, i) => (
          <span
            key={i}
            className="floating-icon"
            style={{
              left: `${8 + (i * 9)}%`,
              animationDelay: `${i * 0.4}s`,
              animationDuration: `${3 + (i % 4)}s`,
              fontSize: `${1.2 + (i % 3) * 0.4}rem`,
            }}
          >
            {icon}
          </span>
        ))}
      </div>

      {/* Main card */}
      <div className="start-card animate-pop">
        {/* Logo area */}
        <div className="start-logo">
          <div className="start-logo__icon">🛡️</div>
          <div className="start-logo__title">
            <span className="cyber-text">CYBER</span>
            <span className="quest-text">QUEST</span>
          </div>
          <div className="start-logo__subtitle">
            CODE YOUR WAY TO SAFETY
          </div>
        </div>

        {/* Tagline */}
        <div className="start-taglines">
          <span>🧩 Code</span>
          <span>·</span>
          <span>🔍 Think</span>
          <span>·</span>
          <span>🛡️ Protect</span>
        </div>

        <p className="start-description">
          Can you code your hero through the cyber world and keep it safe?<br/>
          <strong>6 levels</strong> · <strong>Block coding</strong> · <strong>Cyber quizzes</strong>
        </p>

        {/* Name input */}
        <div className="start-input-group">
          <label className="start-label" htmlFor="player-name">
            👤 YOUR HERO NAME
          </label>
          <input
            id="player-name"
            className={`start-input ${error ? 'start-input--error' : ''}`}
            type="text"
            placeholder="Enter your name..."
            value={name}
            onChange={e => { setName(e.target.value); setError(''); }}
            onKeyDown={handleKey}
            maxLength={20}
            autoComplete="off"
            autoFocus
          />
          {error && <div className="start-error">{error}</div>}
        </div>

        {/* Start button */}
        <button
          id="start-quest-btn"
          className="btn btn-run btn-lg start-btn"
          onClick={handleStart}
        >
          ⚡ START QUEST ⚡
        </button>

        {/* Secondary buttons */}
        <div className="start-secondary">
          <button
            id="leaderboard-btn"
            className="btn btn-ghost btn-md"
            onClick={onShowLeaderboard}
          >
            🏆 Leaderboard
          </button>
          <button
            id="how-to-play-btn"
            className="btn btn-ghost btn-md"
            onClick={() => document.getElementById('how-to-play').scrollIntoView({ behavior: 'smooth' })}
          >
            ❓ How to Play
          </button>
        </div>

        {/* How to play */}
        <div id="how-to-play" className="how-to-play">
          <h3 className="how-title">🎮 HOW TO PLAY</h3>
          <div className="how-steps">
            {[
              { num: '1', icon: '🗺️', text: 'See your hero on the map' },
              { num: '2', icon: '🧩', text: 'Drag coding blocks into the workspace' },
              { num: '3', icon: '▶️', text: 'Press RUN to watch them move!' },
              { num: '4', icon: '🚩', text: 'Reach the flag to unlock a quiz' },
              { num: '5', icon: '🔤', text: 'Answer correctly to earn a letter' },
              { num: '6', icon: '🔐', text: 'Use all letters as the final password!' },
            ].map(step => (
              <div key={step.num} className="how-step">
                <span className="how-step__icon">{step.icon}</span>
                <span className="how-step__text">{step.text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Admin link — hidden */}
        <button className="admin-link" onClick={onAdmin}>·</button>
      </div>
    </div>
  );
}
