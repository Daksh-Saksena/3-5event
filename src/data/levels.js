// ============================================================
// CYBER QUEST - LEVEL DATA
// Each level has a map, start, goal, question, reward letter
// ============================================================

export const TILE_TYPES = {
  G: 'grass',
  P: 'path',
  W: 'water',
  T: 'tree',
  R: 'rock',
  B: 'bridge',
  F: 'finish',
  S: 'start',
  C: 'cyber',  // cyber terminal
  X: 'wall',
  D: 'dirt',
  M: 'mountain',
};

export const WALKABLE_TILES = new Set(['G', 'P', 'B', 'D', 'F', 'S', 'C']);
export const OBSTACLE_TILES = new Set(['W', 'T', 'R', 'X', 'M']);

export const LEVELS = [
  // ======================================================
  // LEVEL 1: Cyber Meadow — very easy intro
  // ======================================================
  {
    id: 1,
    name: 'Cyber Meadow',
    theme: 'meadow',
    subtitle: 'Learn to move!',
    description: 'Move your hero to the green flag!',
    map: [
      ['G','G','G','G','G','G','G','G'],
      ['G','G','G','G','G','G','G','G'],
      ['G','G','G','G','T','G','G','G'],
      ['G','S','P','P','P','P','F','G'],
      ['G','G','G','G','T','G','G','G'],
      ['G','G','G','G','G','G','G','G'],
      ['G','G','G','G','G','G','G','G'],
    ],
    start: { x: 1, y: 3, direction: 'right' },
    goal:  { x: 6, y: 3 },
    availableBlocks: ['move_forward'],
    hint: 'Try adding MOVE FORWARD blocks until you reach the flag!',
    solution: ['move_forward','move_forward','move_forward','move_forward','move_forward'],
    rewardLetter: 'C',
    maxPoints: 200,
    question: {
      id: 'q1',
      text: 'Someone sends you a message online saying they are your friend and asks for your full name and home address. What should you do?',
      options: [
        { id: 'a', text: 'Tell them everything — they said they are a friend!' },
        { id: 'b', text: 'Tell a trusted adult right away.' },
        { id: 'c', text: 'Send the information quickly.' },
        { id: 'd', text: 'Give your address but not your name.' },
      ],
      correct: 'b',
      explanation: 'Never share personal information like your address with strangers online, even if they claim to know you. Always tell a trusted adult!',
    },
  },

  // ======================================================
  // LEVEL 2: Password Forest — introduce turns
  // ======================================================
  {
    id: 2,
    name: 'Password Forest',
    theme: 'forest',
    subtitle: 'Learn to turn!',
    description: 'Navigate through the forest path!',
    map: [
      ['T','T','T','T','T','T','T','T'],
      ['T','S','P','P','T','T','T','T'],
      ['T','T','T','P','T','T','T','T'],
      ['T','T','T','P','P','P','F','T'],
      ['T','T','T','T','T','T','P','T'],
      ['T','T','T','T','T','T','T','T'],
      ['T','T','T','T','T','T','T','T'],
    ],
    start: { x: 1, y: 1, direction: 'right' },
    goal:  { x: 6, y: 3 },
    availableBlocks: ['move_forward', 'turn_left', 'turn_right'],
    hint: 'Move right, then turn down, then keep going right to reach the flag!',
    solution: ['move_forward','move_forward','turn_right','move_forward','turn_left','move_forward','move_forward','move_forward'],
    rewardLetter: 'Y',
    maxPoints: 250,
    question: {
      id: 'q2',
      text: 'Which of these is the STRONGEST password?',
      options: [
        { id: 'a', text: 'password123' },
        { id: 'b', text: 'myname' },
        { id: 'c', text: 'T!ger$8#Sunny' },
        { id: 'd', text: '12345678' },
      ],
      correct: 'c',
      explanation: 'A strong password uses a mix of uppercase letters, lowercase letters, numbers, and symbols. "T!ger$8#Sunny" is much harder to guess!',
    },
  },

  // ======================================================
  // LEVEL 3: Phishing River — introduce repeat
  // ======================================================
  {
    id: 3,
    name: 'Phishing River',
    theme: 'river',
    subtitle: 'Use REPEAT to cross!',
    description: 'Cross the river using bridges!',
    map: [
      ['G','G','G','G','G','G','G','G'],
      ['G','S','G','G','G','G','G','G'],
      ['G','P','W','W','W','W','G','G'],
      ['G','P','B','B','B','B','G','G'],
      ['G','P','W','W','W','W','G','G'],
      ['G','P','P','P','P','P','F','G'],
      ['G','G','G','G','G','G','G','G'],
    ],
    start: { x: 1, y: 1, direction: 'down' },
    goal:  { x: 6, y: 5 },
    availableBlocks: ['move_forward', 'turn_left', 'turn_right', 'repeat'],
    hint: 'Go down to the bridge, cross it, then go down again and right to the flag!',
    solution: ['move_forward','move_forward','turn_right','move_forward','move_forward','move_forward','move_forward','turn_right','move_forward','turn_left','move_forward','move_forward','move_forward','move_forward'],
    rewardLetter: 'B',
    maxPoints: 300,
    question: {
      id: 'q3',
      text: 'You get an email saying "Click here NOW to win a free phone!" from someone you don\'t know. What should you do?',
      options: [
        { id: 'a', text: 'Click the link! Free phone!' },
        { id: 'b', text: 'Forward it to all your friends.' },
        { id: 'c', text: 'Delete it and tell a trusted adult.' },
        { id: 'd', text: 'Reply and give them your details.' },
      ],
      correct: 'c',
      explanation: 'This is called "phishing"! Fake messages try to trick you into clicking dangerous links. Always delete suspicious messages and tell a trusted adult.',
    },
  },

  // ======================================================
  // LEVEL 4: Privacy Village — more complex navigation
  // ======================================================
  {
    id: 4,
    name: 'Privacy Village',
    theme: 'village',
    subtitle: 'Plan your path carefully!',
    description: 'Find your way through the village!',
    map: [
      ['R','R','R','R','R','R','R','R'],
      ['R','S','P','P','R','R','R','R'],
      ['R','R','R','P','R','C','R','R'],
      ['R','R','R','P','P','P','P','R'],
      ['R','R','R','R','R','R','P','R'],
      ['R','R','R','R','R','R','P','R'],
      ['R','R','R','R','R','F','P','R'],
      ['R','R','R','R','R','R','R','R'],
    ],
    start: { x: 1, y: 1, direction: 'right' },
    goal:  { x: 5, y: 6 },
    availableBlocks: ['move_forward', 'turn_left', 'turn_right', 'repeat'],
    hint: 'Head right, then go down through the village, then left to the flag.',
    solution: ['move_forward','move_forward','turn_right','move_forward','move_forward','turn_left','move_forward','move_forward','move_forward','turn_right','move_forward','move_forward','turn_right','move_forward'],
    rewardLetter: 'E',
    maxPoints: 350,
    question: {
      id: 'q4',
      text: 'Which of these should you NEVER share online with strangers?',
      options: [
        { id: 'a', text: 'Your favorite color' },
        { id: 'b', text: 'Your home address and phone number' },
        { id: 'c', text: 'Your favorite cartoon' },
        { id: 'd', text: 'The type of food you like' },
      ],
      correct: 'b',
      explanation: 'Your home address and phone number are private information. Sharing them online can be dangerous. Keep them safe!',
    },
  },

  // ======================================================
  // LEVEL 5: Scam Canyon — difficult maze
  // ======================================================
  {
    id: 5,
    name: 'Scam Canyon',
    theme: 'canyon',
    subtitle: 'Watch out for traps!',
    description: 'Navigate the tricky canyon paths!',
    map: [
      ['M','M','M','M','M','M','M','M','M'],
      ['M','S','D','D','M','M','M','M','M'],
      ['M','M','M','D','M','D','D','M','M'],
      ['M','M','M','D','D','D','M','M','M'],
      ['M','M','M','M','M','D','M','M','M'],
      ['M','M','M','M','M','D','D','D','M'],
      ['M','M','M','M','M','M','M','D','M'],
      ['M','M','M','M','M','M','F','D','M'],
      ['M','M','M','M','M','M','M','M','M'],
    ],
    start: { x: 1, y: 1, direction: 'right' },
    goal:  { x: 6, y: 7 },
    availableBlocks: ['move_forward', 'turn_left', 'turn_right', 'repeat', 'move_backward'],
    hint: 'Follow the dirt path carefully. You\'ll need to turn several times!',
    solution: ['move_forward','move_forward','turn_right','move_forward','turn_left','move_forward','move_forward','turn_right','move_forward','move_forward','turn_left','move_forward','move_forward','move_forward','turn_right','move_forward','turn_right','move_forward','turn_left','move_forward'],
    rewardLetter: 'R',
    maxPoints: 400,
    question: {
      id: 'q5',
      text: 'Someone online says they will give you free game tokens if you send them money first. What is this called?',
      options: [
        { id: 'a', text: 'A real deal — take it!' },
        { id: 'b', text: 'A scam — it\'s fake!' },
        { id: 'c', text: 'A gift from a kind person.' },
        { id: 'd', text: 'A good trade.' },
      ],
      correct: 'b',
      explanation: 'This is a scam! Real prizes never ask you to pay first. If something sounds too good to be true, it usually is. Tell a trusted adult!',
    },
  },

  // ======================================================
  // LEVEL 6: Cyber Fortress — final challenge
  // ======================================================
  {
    id: 6,
    name: 'Cyber Fortress',
    theme: 'fortress',
    subtitle: 'The final challenge!',
    description: 'Storm the Cyber Fortress and collect the last letter!',
    map: [
      ['X','X','X','X','X','X','X','X','X','X'],
      ['X','S','P','X','P','P','P','X','X','X'],
      ['X','X','P','X','P','X','P','X','X','X'],
      ['X','X','P','P','P','X','P','P','P','X'],
      ['X','X','X','X','X','X','X','X','P','X'],
      ['X','C','P','P','X','X','X','X','P','X'],
      ['X','X','X','P','X','P','P','P','P','X'],
      ['X','X','X','P','P','P','X','X','X','X'],
      ['X','X','X','X','X','F','X','X','X','X'],
      ['X','X','X','X','X','X','X','X','X','X'],
    ],
    start: { x: 1, y: 1, direction: 'right' },
    goal:  { x: 5, y: 8 },
    availableBlocks: ['move_forward', 'turn_left', 'turn_right', 'repeat', 'move_backward'],
    hint: 'Plan carefully! The fortress has many dead ends. Use the cyber terminal as a checkpoint.',
    solution: ['move_forward','move_forward','turn_right','move_forward','move_forward','move_forward','move_forward','turn_left','move_forward','move_forward','turn_left','move_forward','move_forward','move_forward','move_forward','turn_right','move_forward','turn_right','move_forward','move_forward','move_forward','move_forward','turn_left','move_forward','move_forward','turn_right','move_forward','move_forward'],
    rewardLetter: 'Q',
    maxPoints: 500,
    question: {
      id: 'q6',
      text: 'You find a USB drive on the ground at school. What should you do?',
      options: [
        { id: 'a', text: 'Plug it into your computer to see what\'s on it.' },
        { id: 'b', text: 'Give it to a teacher without plugging it in.' },
        { id: 'c', text: 'Keep it — finders keepers!' },
        { id: 'd', text: 'Throw it in the trash.' },
      ],
      correct: 'b',
      explanation: 'Unknown USB drives can contain viruses that harm your computer. Always give found devices to a trusted adult — never plug in unknown USB drives!',
    },
  },
];

// The final password is formed from the reward letters: C-Y-B-E-R-Q = CYBERQ
export const FINAL_PASSWORD = 'CYBERQ';
export const TOTAL_LEVELS = LEVELS.length;
