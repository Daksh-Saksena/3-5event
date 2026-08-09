import React, { useState, useRef } from 'react';
import { FINAL_PASSWORD } from '../data/levels.js';
import { sounds } from '../game/sounds.js';
import './FinalPasswordModal.css';

export default function FinalPasswordModal({ player, levels, totalScore, onComplete, onRestart }) {
  const letters = player.collectedLetters;
  const [input, setInput] = useState(Array(letters.length).fill(''));
  const [submitted, setSubmitted] = useState(false);
  const [correct, setCorrect] = useState(false);
  const [shake, setShake] = useState(false);
  const inputRefs = useRef([]);

  const handleChange = (idx, val) => {
    const v = val.toUpperCase().slice(-1);
    const newInput = [...input];
    newInput[idx] = v;
    setInput(newInput);
    if (v && idx < letters.length - 1) {
      inputRefs.current[idx + 1]?.focus();
    }
  };

  const handleKeyDown = (idx, e) => {
    if (e.key === 'Backspace' && !input[idx] && idx > 0) {
      inputRefs.current[idx - 1]?.focus();
    }
  };

  const handleSubmit = () => {
    const guess = input.join('').toUpperCase();
    const isCorrect = guess === FINAL_PASSWORD;
    setSubmitted(true);
    setCorrect(isCorrect);
    if (isCorrect) {
      sounds.finalUnlock();
      setTimeout(() => onComplete(totalScore + 500), 1500);
    } else {
      sounds.wrong();
      setShake(true);
      setTimeout(() => setShake(false), 600);
      setTimeout(() => { setSubmitted(false); setInput(Array(letters.length).fill('')); }, 2000);
    }
  };

  return (
    <div className="modal-overlay" role="dialog" aria-modal="true" aria-labelledby="password-title">
      <div className="modal-box password-modal">
        {/* Header */}
        <div className="password-header">
          <div className="password-icon">🔐</div>
          <h2 id="password-title" className="password-title">FINAL CYBER LOCK</h2>
          <p className="password-subtitle">You collected all the Cyber Letters!</p>
        </div>

        {/* Letter collection display */}
        <div className="password-collected">
          <div className="password-collected__label">YOUR LETTERS</div>
          <div className="password-collected__letters">
            {letters.map((letter, i) => (
              <div key={i} className="password-letter-badge animate-pop" style={{ animationDelay: `${i * 0.08}s` }}>
                {letter}
              </div>
            ))}
          </div>
        </div>

        {/* Input boxes */}
        <div className="password-input-area">
          <div className="password-input__label">Enter the password using your letters:</div>
          <div className={`password-boxes ${shake ? 'password-boxes--shake' : ''}`}>
            {letters.map((_, i) => (
              <input
                key={i}
                ref={el => inputRefs.current[i] = el}
                id={`password-input-${i}`}
                className={`password-box ${submitted && correct ? 'password-box--correct' : ''} ${submitted && !correct ? 'password-box--wrong' : ''}`}
                type="text"
                maxLength={1}
                value={input[i]}
                onChange={e => handleChange(i, e.target.value)}
                onKeyDown={e => handleKeyDown(i, e)}
                disabled={submitted && correct}
                autoComplete="off"
                aria-label={`Letter ${i + 1}`}
              />
            ))}
          </div>

          {submitted && !correct && (
            <div className="password-wrong-msg">
              ❌ Almost! Check the letters you collected above.
            </div>
          )}
        </div>

        {/* Score summary */}
        <div className="password-score">
          <div className="password-score__item">
            <span>⭐ Score</span>
            <span className="text-yellow">{totalScore.toLocaleString()}</span>
          </div>
          <div className="password-score__item">
            <span>📋 Levels</span>
            <span className="text-cyan">{player.completedLevels.length}/{levels.length}</span>
          </div>
        </div>

        {/* Actions */}
        {!submitted && (
          <button
            id="unlock-btn"
            className="btn btn-run password-unlock-btn"
            onClick={handleSubmit}
            disabled={input.some(c => !c)}
          >
            🔓 UNLOCK CYBER QUEST
          </button>
        )}

        {submitted && correct && (
          <div className="password-success">
            <div className="password-success__icon">🎉</div>
            <div className="password-success__text">CORRECT! Opening Victory Screen...</div>
          </div>
        )}

        <button className="btn btn-ghost btn-xs" onClick={onRestart} style={{ alignSelf: 'center', marginTop: 8 }}>
          ↩ Restart
        </button>
      </div>
    </div>
  );
}
