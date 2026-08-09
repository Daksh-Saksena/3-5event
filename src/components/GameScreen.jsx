import React, { useState, useEffect, useRef, useCallback } from 'react';
import { LEVELS } from '../data/levels.js';
import { runProgram } from '../game/engine.js';
import { sounds } from '../game/sounds.js';
import GameWorld from './GameWorld.jsx';
import BlockEditor from './BlockEditor.jsx';
import HUD from './HUD.jsx';
import QuizModal from './QuizModal.jsx';
import FinalPasswordModal from './FinalPasswordModal.jsx';
import './GameScreen.css';

const STEP_DELAY = 280; // ms per animation frame

export default function GameScreen({ player, levels, onLevelComplete, onGameComplete, onRestart, onShowLeaderboard }) {
  const levelIndex = player.currentLevel;
  const level = levels[levelIndex];

  const [program, setProgram] = useState([]);
  const [playerPos, setPlayerPos] = useState(null);
  const [running, setRunning] = useState(false);
  const [message, setMessage] = useState(null);
  const [messageType, setMessageType] = useState('info'); // info | success | error
  const [showQuiz, setShowQuiz] = useState(false);
  const [showFinalPassword, setShowFinalPassword] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [hintUsed, setHintUsed] = useState(false);
  const [quizAttempts, setQuizAttempts] = useState(0);
  const [runAttempts, setRunAttempts] = useState(0);
  const [elapsedTime, setElapsedTime] = useState(0);
  const [moving, setMoving] = useState(false);
  const [highlightGoal, setHighlightGoal] = useState(true);

  const animRef = useRef(null);
  const timerRef = useRef(null);

  // Init level
  useEffect(() => {
    if (!level) return;
    setPlayerPos({ ...level.start });
    setProgram([]);
    setMessage(null);
    setRunning(false);
    setShowQuiz(false);
    setShowHint(false);
    setHintUsed(false);
    setQuizAttempts(0);
    setRunAttempts(0);
    setMoving(false);
    if (animRef.current) clearTimeout(animRef.current);
  }, [levelIndex]);

  // Timer
  useEffect(() => {
    timerRef.current = setInterval(() => setElapsedTime(t => t + 1), 1000);
    return () => clearInterval(timerRef.current);
  }, []);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (animRef.current) clearTimeout(animRef.current);
      clearInterval(timerRef.current);
    };
  }, []);

  // Check if all levels done
  useEffect(() => {
    if (levelIndex >= levels.length) {
      setShowFinalPassword(true);
    }
  }, [levelIndex, levels.length]);

  const handleRun = useCallback(() => {
    if (running || !level || !playerPos) return;
    if (program.length === 0) {
      setMessage('Your workspace is empty! Drag some blocks in first.');
      setMessageType('error');
      return;
    }

    sounds.run();
    setRunning(true);
    setMoving(true);
    setMessage(null);
    setRunAttempts(a => a + 1);

    const result = runProgram(program, level.start, level.map, level.goal.x, level.goal.y);
    const frames = result.frames;
    let i = 0;

    const step = () => {
      if (i >= frames.length) {
        setRunning(false);
        setMoving(false);
        if (result.reachedGoal) {
          sounds.success();
          setHighlightGoal(false);
          setMessage('🎉 You reached the flag! Get ready for the quiz!');
          setMessageType('success');
          setTimeout(() => setShowQuiz(true), 1200);
        } else if (result.hitObstacle) {
          sounds.boop();
          setMessage(result.message);
          setMessageType('error');
        } else {
          sounds.boop();
          setMessage(result.message);
          setMessageType('error');
        }
        return;
      }
      const frame = frames[i];
      const prevFrame = frames[Math.max(0, i - 1)];
      const moved = frame.x !== prevFrame.x || frame.y !== prevFrame.y;
      const turned = frame.direction !== prevFrame.direction;

      setPlayerPos({ x: frame.x, y: frame.y, direction: frame.direction });
      if (moved) sounds.move();
      else if (turned) sounds.turn();

      i++;
      animRef.current = setTimeout(step, STEP_DELAY);
    };

    // Start from first frame (which is same as start)
    setPlayerPos({ ...level.start });
    animRef.current = setTimeout(step, 100);
  }, [running, level, playerPos, program]);

  const handleStop = useCallback(() => {
    if (animRef.current) clearTimeout(animRef.current);
    setRunning(false);
    setMoving(false);
    setPlayerPos({ ...level.start });
    setMessage('Stopped! Fix your program and try again.');
    setMessageType('info');
  }, [level]);

  const handleReset = useCallback(() => {
    if (animRef.current) clearTimeout(animRef.current);
    setRunning(false);
    setMoving(false);
    setPlayerPos({ ...level?.start });
    setProgram([]);
    setMessage(null);
    setHighlightGoal(true);
  }, [level]);

  const handleHint = useCallback(() => {
    setShowHint(true);
    setHintUsed(true);
  }, []);

  const handleQuizComplete = useCallback((correct, pointsFromQuiz) => {
    setShowQuiz(false);
    setQuizAttempts(a => a + 1);

    // Calculate total level points
    let points = 100; // base for reaching goal
    if (correct) {
      points += pointsFromQuiz;
      if (!hintUsed) points += 20;
      if (runAttempts === 1) points += 30; // first try bonus
    }
    if (hintUsed) points -= 15;

    if (correct) {
      sounds.letterReveal();
      onLevelComplete(level.id, points, level.rewardLetter, runAttempts);
    }
  }, [hintUsed, runAttempts, level, onLevelComplete]);

  const handlePasswordComplete = useCallback((score) => {
    sounds.finalUnlock();
    onGameComplete(score);
  }, [onGameComplete]);

  const formatTime = (secs) => {
    const m = Math.floor(secs / 60).toString().padStart(2, '0');
    const s = (secs % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  // All levels done
  if (levelIndex >= levels.length) {
    return (
      <div style={{ width:'100%', height:'100%', display:'flex', alignItems:'center', justifyContent:'center', background:'var(--bg-deep)' }}>
        {showFinalPassword && (
          <FinalPasswordModal
            player={player}
            levels={levels}
            totalScore={player.score}
            onComplete={handlePasswordComplete}
            onRestart={onRestart}
          />
        )}
      </div>
    );
  }

  if (!level || !playerPos) return null;

  return (
    <div className="game-screen">
      {/* HUD */}
      <HUD
        player={player}
        level={level}
        levelIndex={levelIndex}
        totalLevels={levels.length}
        time={formatTime(elapsedTime)}
        onShowLeaderboard={onShowLeaderboard}
        onRestart={onRestart}
      />

      {/* Main play area */}
      <div className="game-main">
        {/* LEFT: Game World */}
        <div className="game-world-panel">
          <div className="panel-header">
            <span className="panel-title">🗺️ {level.name}</span>
            <span className="panel-subtitle">{level.subtitle}</span>
          </div>

          <div className="game-world-wrapper">
            <GameWorld
              level={level}
              playerPos={playerPos}
              moving={moving}
              highlightGoal={highlightGoal}
            />
          </div>

          {/* Message bar */}
          <div className={`game-message ${message ? 'game-message--visible' : ''} game-message--${messageType}`}>
            {message || '\u00A0'}
          </div>

          {/* Level description */}
          <div className="level-desc">
            📋 {level.description}
          </div>
        </div>

        {/* RIGHT: Block Editor */}
        <div className="editor-panel">
          <BlockEditor
            availableBlocks={level.availableBlocks}
            program={program}
            onChange={setProgram}
            disabled={running}
            levelId={level.id}
          />

          {/* Controls */}
          <div className="controls-bar">
            <button
              id="run-btn"
              className="btn btn-run"
              onClick={handleRun}
              disabled={running}
              title="Run your program"
            >
              {running ? '⏳ Running...' : '▶ RUN'}
            </button>
            <button
              id="stop-btn"
              className="btn btn-stop"
              onClick={handleStop}
              disabled={!running}
              title="Stop execution"
            >
              ⏹ STOP
            </button>
            <button
              id="reset-btn"
              className="btn btn-reset"
              onClick={handleReset}
              disabled={running}
              title="Reset code and position"
            >
              🔄 RESET
            </button>
            <button
              id="hint-btn"
              className={`btn btn-ghost btn-sm hint-btn ${hintUsed ? 'hint-btn--used' : ''}`}
              onClick={handleHint}
              disabled={hintUsed}
              title="Get a hint (costs 15 points)"
            >
              💡 {hintUsed ? 'Hint Used' : 'Hint (-15pts)'}
            </button>
          </div>
        </div>
      </div>

      {/* Hint popup */}
      {showHint && (
        <div className="hint-popup" onClick={() => setShowHint(false)}>
          <div className="hint-popup__content" onClick={e => e.stopPropagation()}>
            <div className="hint-popup__icon">💡</div>
            <h3>HINT</h3>
            <p>{level.hint}</p>
            <button className="btn btn-primary btn-sm" onClick={() => setShowHint(false)}>Got it!</button>
          </div>
        </div>
      )}

      {/* Quiz Modal */}
      {showQuiz && (
        <QuizModal
          question={level.question}
          rewardLetter={level.rewardLetter}
          onComplete={handleQuizComplete}
        />
      )}
    </div>
  );
}
