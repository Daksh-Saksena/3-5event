// ============================================================
// BLOCK DEFINITIONS — visual programming blocks
// ============================================================

export const BLOCK_DEFINITIONS = {
  move_forward: {
    id: 'move_forward',
    label: 'Move Forward',
    icon: '⬆️',
    color: '#4CAF50',
    bgColor: '#E8F5E9',
    borderColor: '#2E7D32',
    category: 'movement',
    description: 'Move one step forward',
  },
  move_backward: {
    id: 'move_backward',
    label: 'Move Back',
    icon: '⬇️',
    color: '#FF9800',
    bgColor: '#FFF3E0',
    borderColor: '#E65100',
    category: 'movement',
    description: 'Move one step backward',
  },
  turn_left: {
    id: 'turn_left',
    label: 'Turn Left',
    icon: '↰',
    color: '#2196F3',
    bgColor: '#E3F2FD',
    borderColor: '#1565C0',
    category: 'movement',
    description: 'Turn to face left',
  },
  turn_right: {
    id: 'turn_right',
    label: 'Turn Right',
    icon: '↱',
    color: '#9C27B0',
    bgColor: '#F3E5F5',
    borderColor: '#6A1B9A',
    category: 'movement',
    description: 'Turn to face right',
  },
  repeat: {
    id: 'repeat',
    label: 'Repeat',
    icon: '🔁',
    color: '#F44336',
    bgColor: '#FFEBEE',
    borderColor: '#B71C1C',
    category: 'control',
    description: 'Repeat blocks N times',
    hasBody: true,
    defaultCount: 3,
  },
};

export const DIRECTIONS = ['up', 'right', 'down', 'left'];
export const DIRECTION_DELTAS = {
  up:    { dx: 0,  dy: -1 },
  right: { dx: 1,  dy: 0  },
  down:  { dx: 0,  dy: 1  },
  left:  { dx: -1, dy: 0  },
};

export function turnLeft(dir) {
  const idx = DIRECTIONS.indexOf(dir);
  return DIRECTIONS[(idx + 3) % 4];
}

export function turnRight(dir) {
  const idx = DIRECTIONS.indexOf(dir);
  return DIRECTIONS[(idx + 1) % 4];
}

export function turnBackward(dir) {
  const idx = DIRECTIONS.indexOf(dir);
  return DIRECTIONS[(idx + 2) % 4];
}
