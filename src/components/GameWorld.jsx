import React, { useMemo } from 'react';
import './GameWorld.css';

const TILE_SIZE = 52;

// Tile rendering config
const TILE_CONFIG = {
  G: { bg: '#3a7d44', border: '#2d6035', symbol: null, label: 'grass' },
  P: { bg: '#b5894a', border: '#8a6030', symbol: null, label: 'path' },
  W: { bg: '#1a6db5', border: '#1355a0', symbol: '〜', label: 'water' },
  T: { bg: '#2a6b30', border: '#1d5024', symbol: '🌲', label: 'tree' },
  R: { bg: '#607080', border: '#455060', symbol: '🪨', label: 'rock' },
  B: { bg: '#9c7a5f', border: '#7a5a40', symbol: '═', label: 'bridge' },
  F: { bg: '#2a7d44', border: '#1d6033', symbol: null, label: 'finish' },
  S: { bg: '#3a7d44', border: '#2d6035', symbol: null, label: 'start' },
  C: { bg: '#0d5c50', border: '#0a4a40', symbol: '⚡', label: 'cyber' },
  X: { bg: '#2c3e50', border: '#1a252f', symbol: '▩', label: 'wall' },
  D: { bg: '#8d6e63', border: '#6d4c41', symbol: null, label: 'dirt' },
  M: { bg: '#4a5568', border: '#3a4558', symbol: '▲', label: 'mountain' },
};

const DIRECTION_ROTATION = { up: 0, right: 90, down: 180, left: 270 };

function Tile({ type, x, y, isGoal, isStart }) {
  const config = TILE_CONFIG[type] || TILE_CONFIG['G'];

  return (
    <div
      className={`tile tile--${type} ${isGoal ? 'tile--goal' : ''} ${isStart ? 'tile--start' : ''}`}
      style={{
        width: TILE_SIZE,
        height: TILE_SIZE,
        background: config.bg,
        borderColor: config.border,
      }}
      title={config.label}
    >
      {config.symbol && (
        <span className="tile__symbol" aria-hidden="true">{config.symbol}</span>
      )}
      {isGoal && (
        <div className="tile__goal-flag" aria-label="Goal flag">
          <div className="flag-pole" />
          <div className="flag-cloth">🚩</div>
        </div>
      )}
      {isStart && !isGoal && (
        <div className="tile__start-marker">S</div>
      )}
      {/* Grass texture detail */}
      {(type === 'G' || type === 'S') && (
        <div className="tile__grass-detail" aria-hidden="true" />
      )}
      {/* Water animation */}
      {type === 'W' && (
        <div className="tile__water-wave" aria-hidden="true" />
      )}
      {/* Path detail */}
      {(type === 'P' || type === 'D') && (
        <div className="tile__path-detail" aria-hidden="true" />
      )}
    </div>
  );
}

function Player({ x, y, direction, moving }) {
  const rotation = DIRECTION_ROTATION[direction] || 0;
  return (
    <div
      className={`player ${moving ? 'player--walking' : 'player--idle'}`}
      style={{
        position: 'absolute',
        left: x * TILE_SIZE + TILE_SIZE / 2,
        top: y * TILE_SIZE + TILE_SIZE / 2,
        transform: 'translate(-50%, -50%)',
        transition: `left ${0.22}s ease, top ${0.22}s ease`,
        zIndex: 10,
      }}
      aria-label={`Player facing ${direction}`}
    >
      <div className="player__body">
        <div
          className="player__sprite"
          style={{ transform: `rotate(${rotation}deg)`, transition: 'transform 0.2s ease' }}
        >
          {/* Hero character SVG */}
          <svg width="38" height="38" viewBox="0 0 38 38" fill="none">
          {/* Shadow */}
          <ellipse cx="19" cy="35" rx="9" ry="3" fill="rgba(0,0,0,0.3)" />
          {/* Body */}
          <rect x="12" y="16" width="14" height="14" rx="3" fill="#3B82F6" />
          {/* Chest armor */}
          <rect x="14" y="18" width="10" height="8" rx="2" fill="#1D4ED8" />
          {/* Cyber emblem */}
          <rect x="16" y="20" width="6" height="4" rx="1" fill="#00E5FF" />
          {/* Head */}
          <rect x="13" y="7" width="12" height="11" rx="4" fill="#FBBF24" />
          {/* Eyes */}
          <rect x="15" y="10" width="3" height="3" rx="1" fill="#1E293B" />
          <rect x="20" y="10" width="3" height="3" rx="1" fill="#1E293B" />
          {/* Eye glow */}
          <rect x="15.5" y="10.5" width="2" height="2" rx="0.5" fill="#00E5FF" />
          <rect x="20.5" y="10.5" width="2" height="2" rx="0.5" fill="#00E5FF" />
          {/* Helmet */}
          <path d="M13 11 Q13 4 19 4 Q25 4 25 11" fill="#1D4ED8" />
          <rect x="14" y="7" width="10" height="3" rx="1" fill="#2563EB" />
          {/* Direction arrow */}
          <path d="M19 2 L22 6 L16 6 Z" fill="#00FF88" />
          {/* Arms */}
          <rect x="8" y="17" width="4" height="10" rx="2" fill="#3B82F6" />
          <rect x="26" y="17" width="4" height="10" rx="2" fill="#3B82F6" />
          {/* Legs */}
          <rect x="13" y="28" width="5" height="8" rx="2" fill="#1D4ED8" />
          <rect x="20" y="28" width="5" height="8" rx="2" fill="#1D4ED8" />
          {/* Feet */}
          <rect x="12" y="34" width="7" height="3" rx="1.5" fill="#0F172A" />
          <rect x="19" y="34" width="7" height="3" rx="1.5" fill="#0F172A" />
        </svg>
        </div>
      </div>
    </div>
  );
}

export default function GameWorld({ level, playerPos, moving, highlightGoal }) {
  const { map, goal, start } = level;

  const rows = map.length;
  const cols = map[0]?.length || 0;

  return (
    <div
      className="game-world"
      style={{
        width: cols * TILE_SIZE,
        height: rows * TILE_SIZE,
        position: 'relative',
      }}
    >
      {/* Tiles */}
      {map.map((row, y) =>
        row.map((tileType, x) => (
          <div
            key={`${x}-${y}`}
            style={{
              position: 'absolute',
              left: x * TILE_SIZE,
              top: y * TILE_SIZE,
            }}
          >
            <Tile
              type={tileType}
              x={x}
              y={y}
              isGoal={x === goal.x && y === goal.y}
              isStart={x === start.x && y === start.y}
            />
          </div>
        ))
      )}

      {/* Goal glow overlay */}
      {highlightGoal && (
        <div
          className="goal-glow"
          style={{
            left: goal.x * TILE_SIZE,
            top: goal.y * TILE_SIZE,
            width: TILE_SIZE,
            height: TILE_SIZE,
          }}
        />
      )}

      {/* Player */}
      {playerPos && (
        <Player
          x={playerPos.x}
          y={playerPos.y}
          direction={playerPos.direction}
          moving={moving}
        />
      )}
    </div>
  );
}
