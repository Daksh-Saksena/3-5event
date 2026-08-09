// ============================================================
// GAME ENGINE — pure logic, no React
// ============================================================
import { WALKABLE_TILES, OBSTACLE_TILES } from '../data/levels.js';
import { DIRECTION_DELTAS, turnLeft, turnRight } from '../data/blocks.js';

export const MAX_STEPS = 500;

/**
 * Expand a program (which may contain repeat blocks) into flat steps.
 * @param {Array} blocks - array of block objects {type, count?, children?}
 * @returns {Array} flat list of simple command strings
 */
export function expandProgram(blocks, maxSteps = MAX_STEPS) {
  const steps = [];
  function process(blockList) {
    for (const block of blockList) {
      if (steps.length >= maxSteps) return;
      if (block.type === 'repeat') {
        const count = Math.max(1, Math.min(block.count || 3, 20));
        for (let i = 0; i < count; i++) {
          if (steps.length >= maxSteps) return;
          process(block.children || []);
        }
      } else {
        steps.push(block.type);
        if (steps.length >= maxSteps) return;
      }
    }
  }
  process(blocks);
  return steps;
}

/**
 * Check if position (x, y) is walkable in the given map.
 */
export function isWalkable(map, x, y) {
  if (y < 0 || y >= map.length) return false;
  if (x < 0 || x >= map[y].length) return false;
  const tile = map[y][x];
  return WALKABLE_TILES.has(tile);
}

/**
 * Execute a single command and return the new state.
 * Returns { x, y, direction, hit, hitReason }
 */
export function executeCommand(state, command, map) {
  const { x, y, direction } = state;

  if (command === 'turn_left') {
    return { ...state, direction: turnLeft(direction), hit: false };
  }
  if (command === 'turn_right') {
    return { ...state, direction: turnRight(direction), hit: false };
  }

  const delta = DIRECTION_DELTAS[direction];
  let nx = x, ny = y;

  if (command === 'move_forward') {
    nx = x + delta.dx;
    ny = y + delta.dy;
  } else if (command === 'move_backward') {
    nx = x - delta.dx;
    ny = y - delta.dy;
  }

  if (!isWalkable(map, nx, ny)) {
    return { ...state, hit: true, hitReason: getHitReason(map, nx, ny) };
  }

  return { ...state, x: nx, y: ny, hit: false, hitReason: null };
}

function getHitReason(map, x, y) {
  if (x < 0 || y < 0 || y >= map.length || x >= (map[y] || []).length) {
    return 'You went out of bounds!';
  }
  const tile = map[y][x];
  const reasons = {
    W: 'Splash! You hit the water!',
    T: 'Oops! There\'s a tree in the way!',
    R: 'Bonk! A rock is blocking you!',
    X: 'Clang! You hit a wall!',
    M: 'Ouch! That\'s a mountain!',
  };
  return reasons[tile] || 'Oops! Something is in the way!';
}

/**
 * Run the full program and return an array of states (animation frames).
 */
export function runProgram(program, startState, map, goalX, goalY) {
  const steps = expandProgram(program);
  const frames = [{ ...startState, hit: false, hitReason: null, reachedGoal: false }];
  let current = { ...startState };

  if (steps.length === 0) {
    return {
      frames,
      reachedGoal: false,
      hitObstacle: false,
      message: 'Your program has no blocks! Drag some blocks into the workspace.',
      tooLong: false,
    };
  }

  if (steps.length >= MAX_STEPS) {
    return {
      frames,
      reachedGoal: false,
      hitObstacle: false,
      message: 'Your program ran for too long! Try simplifying it.',
      tooLong: true,
    };
  }

  for (const cmd of steps) {
    const next = executeCommand(current, cmd, map);
    const reachedGoal = next.x === goalX && next.y === goalY;
    frames.push({ ...next, reachedGoal });
    if (next.hit) {
      return {
        frames,
        reachedGoal: false,
        hitObstacle: true,
        message: next.hitReason || 'Oops! You hit something!',
        tooLong: false,
      };
    }
    current = next;
    if (reachedGoal) {
      return {
        frames,
        reachedGoal: true,
        hitObstacle: false,
        message: '🎉 You reached the goal!',
        tooLong: false,
      };
    }
  }

  return {
    frames,
    reachedGoal: false,
    hitObstacle: false,
    message: "Your program ended but you didn't reach the flag! Add more blocks.",
    tooLong: false,
  };
}
