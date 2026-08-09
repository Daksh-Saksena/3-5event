import React, { useState, useEffect, useCallback, useRef } from 'react';
import { LEVELS, FINAL_PASSWORD } from './data/levels.js';
import StartScreen from './components/StartScreen.jsx';
import GameScreen from './components/GameScreen.jsx';
import VictoryScreen from './components/VictoryScreen.jsx';
import Leaderboard from './components/Leaderboard.jsx';
import AdminScreen from './components/AdminScreen.jsx';
import './styles/index.css';

const SCREEN = {
  START: 'start',
  GAME: 'game',
  VICTORY: 'victory',
  LEADERBOARD: 'leaderboard',
  ADMIN: 'admin',
};

const INITIAL_PLAYER = {
  name: '',
  score: 0,
  currentLevel: 0,
  collectedLetters: [],
  completedLevels: [],
  startTime: null,
  endTime: null,
  attempts: {},
};

// ─── Leaderboard storage (localStorage) ────────────────────────────────────
function getLeaderboard() {
  try {
    return JSON.parse(localStorage.getItem('cyberquest_lb') || '[]');
  } catch {
    return [];
  }
}

function saveToLeaderboard(entry) {
  const lb = getLeaderboard();
  lb.push(entry);
  lb.sort((a, b) => b.score - a.score);
  localStorage.setItem('cyberquest_lb', JSON.stringify(lb.slice(0, 50)));
}

export default function App() {
  const [screen, setScreen] = useState(SCREEN.START);
  const [player, setPlayer] = useState(INITIAL_PLAYER);
  const [leaderboard, setLeaderboard] = useState(getLeaderboard());

  // Check for admin route
  useEffect(() => {
    if (window.location.hash === '#admin') {
      setScreen(SCREEN.ADMIN);
    }
  }, []);

  const handleStartGame = useCallback((name) => {
    setPlayer({
      ...INITIAL_PLAYER,
      name,
      startTime: Date.now(),
    });
    setScreen(SCREEN.GAME);
  }, []);

  const handleLevelComplete = useCallback((levelId, pointsEarned, letter, attempts) => {
    setPlayer(prev => {
      const newLetters = [...prev.collectedLetters, letter];
      const newScore = prev.score + pointsEarned;
      const newCompleted = [...prev.completedLevels, levelId];
      const newAttempts = { ...prev.attempts, [levelId]: attempts };
      return {
        ...prev,
        score: newScore,
        collectedLetters: newLetters,
        completedLevels: newCompleted,
        currentLevel: prev.currentLevel + 1,
        attempts: newAttempts,
      };
    });
  }, []);

  const handleGameComplete = useCallback((finalScore) => {
    const endTime = Date.now();
    setPlayer(prev => {
      const updated = { ...prev, endTime, score: finalScore };
      saveToLeaderboard({
        name: prev.name,
        score: finalScore,
        time: endTime - prev.startTime,
        date: new Date().toISOString(),
      });
      return updated;
    });
    setLeaderboard(getLeaderboard());
    setScreen(SCREEN.VICTORY);
  }, []);

  const handleRestart = useCallback(() => {
    setPlayer(INITIAL_PLAYER);
    setScreen(SCREEN.START);
  }, []);

  const handleShowLeaderboard = useCallback(() => {
    setLeaderboard(getLeaderboard());
    setScreen(SCREEN.LEADERBOARD);
  }, []);

  return (
    <div className="app-root">
      {screen === SCREEN.START && (
        <StartScreen
          onStart={handleStartGame}
          onShowLeaderboard={handleShowLeaderboard}
          onAdmin={() => setScreen(SCREEN.ADMIN)}
        />
      )}
      {screen === SCREEN.GAME && (
        <GameScreen
          player={player}
          levels={LEVELS}
          onLevelComplete={handleLevelComplete}
          onGameComplete={handleGameComplete}
          onRestart={handleRestart}
          onShowLeaderboard={handleShowLeaderboard}
        />
      )}
      {screen === SCREEN.VICTORY && (
        <VictoryScreen
          player={player}
          levels={LEVELS}
          onRestart={handleRestart}
          onShowLeaderboard={handleShowLeaderboard}
        />
      )}
      {screen === SCREEN.LEADERBOARD && (
        <Leaderboard
          leaderboard={leaderboard}
          playerName={player.name}
          onBack={() => setScreen(player.name ? SCREEN.GAME : SCREEN.START)}
        />
      )}
      {screen === SCREEN.ADMIN && (
        <AdminScreen
          leaderboard={leaderboard}
          onBack={() => setScreen(SCREEN.START)}
        />
      )}
    </div>
  );
}
