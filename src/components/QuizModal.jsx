import React, { useState } from 'react';
import { sounds } from '../game/sounds.js';
import './QuizModal.css';

export default function QuizModal({ question, rewardLetter, onComplete }) {
  const [selected, setSelected] = useState(null);
  const [answered, setAnswered] = useState(false);
  const [showLetter, setShowLetter] = useState(false);
  const [correct, setCorrect] = useState(false);

  const handleSelect = (optionId) => {
    if (answered) return;
    setSelected(optionId);
    const isCorrect = optionId === question.correct;
    setCorrect(isCorrect);
    setAnswered(true);

    if (isCorrect) {
      sounds.success();
      setTimeout(() => setShowLetter(true), 800);
    } else {
      sounds.wrong();
    }
  };

  const handleContinue = () => {
    if (!answered) return;
    onComplete(correct, correct ? 100 : 0);
  };

  const handleRetry = () => {
    setSelected(null);
    setAnswered(false);
    setShowLetter(false);
    setCorrect(false);
    onComplete(false, -10);
  };

  return (
    <div className="modal-overlay" role="dialog" aria-modal="true" aria-labelledby="quiz-title">
      <div className="modal-box quiz-modal">
        {!showLetter ? (
          <>
            {/* Header */}
            <div className="quiz-header">
              <div className="quiz-badge">🛡️ CYBER CHALLENGE</div>
              <h2 id="quiz-title" className="quiz-question">{question.text}</h2>
            </div>

            {/* Options */}
            <div className="quiz-options" role="group" aria-label="Answer choices">
              {question.options.map((opt) => {
                const isSelected = selected === opt.id;
                const isCorrect = opt.id === question.correct;
                let state = 'default';
                if (answered) {
                  if (isCorrect) state = 'correct';
                  else if (isSelected) state = 'wrong';
                  else state = 'faded';
                } else if (isSelected) {
                  state = 'selected';
                }

                return (
                  <button
                    key={opt.id}
                    id={`quiz-option-${opt.id}`}
                    className={`quiz-option quiz-option--${state}`}
                    onClick={() => handleSelect(opt.id)}
                    disabled={answered}
                    aria-pressed={isSelected}
                  >
                    <span className="quiz-option__letter">{opt.id.toUpperCase()}</span>
                    <span className="quiz-option__text">{opt.text}</span>
                    {answered && isCorrect && <span className="quiz-option__check">✓</span>}
                    {answered && isSelected && !isCorrect && <span className="quiz-option__cross">✗</span>}
                  </button>
                );
              })}
            </div>

            {/* Feedback */}
            {answered && (
              <div className={`quiz-feedback ${correct ? 'quiz-feedback--correct' : 'quiz-feedback--wrong'}`}>
                {correct ? (
                  <div className="quiz-feedback__content">
                    <div className="quiz-feedback__icon">🎉</div>
                    <div>
                      <strong>CORRECT!</strong>
                      <p>{question.explanation}</p>
                    </div>
                  </div>
                ) : (
                  <div className="quiz-feedback__content">
                    <div className="quiz-feedback__icon">😅</div>
                    <div>
                      <strong>Not quite!</strong>
                      <p>{question.explanation}</p>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Action buttons */}
            {answered && (
              <div className="quiz-actions">
                {correct ? (
                  <button
                    id="quiz-continue-btn"
                    className="btn btn-success btn-lg quiz-action-btn"
                    onClick={handleContinue}
                  >
                    🔤 Collect Letter → Continue
                  </button>
                ) : (
                  <div style={{ display: 'flex', gap: 12, width: '100%' }}>
                    <button
                      id="quiz-retry-btn"
                      className="btn btn-primary btn-md"
                      onClick={() => { setSelected(null); setAnswered(false); setCorrect(false); }}
                      style={{ flex: 1 }}
                    >
                      🔄 Try Again
                    </button>
                    <button
                      id="quiz-skip-btn"
                      className="btn btn-ghost btn-md"
                      onClick={handleRetry}
                      style={{ flex: 1 }}
                      title="Skip this quiz (-10 points)"
                    >
                      ➔ Continue (-10 pts)
                    </button>
                  </div>
                )}
              </div>
            )}

            {!answered && (
              <div className="quiz-instructions">
                Tap the best answer above!
              </div>
            )}
          </>
        ) : (
          // ── Letter reveal ──────────────────────────────────
          <div className="letter-reveal">
            <div className="letter-reveal__stars">⭐⭐⭐</div>
            <h2 className="letter-reveal__title">You earned a Cyber Letter!</h2>
            <div className="letter-reveal__badge animate-pop">
              {rewardLetter}
            </div>
            <p className="letter-reveal__sub">Add it to your collection!</p>
            <button
              id="letter-collect-btn"
              className="btn btn-success btn-lg letter-reveal__btn"
              onClick={handleContinue}
            >
              ✨ Awesome! Next Level →
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
