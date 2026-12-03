
# Cyber Quest

Cyber Quest is a small game I built for the Grade 3–5 CS event finale at school, which I was hosting.

The idea was to make the finale a bit more interesting than a regular quiz. Players have to code their way through different maps using visual programming blocks. Once they reach the finish flag, they get a cybersecurity question. Answering correctly earns them a letter. Collect all six letters to unlock the final password.

## How to Play

1. Enter your name to start.
2. Drag coding blocks into the workspace to build your program.
3. Press RUN to see your character execute the instructions.
4. Navigate through the map and reach the flag without hitting obstacles.
5. Answer the cybersecurity question to collect a letter.
6. Complete all six levels and use the letters to unlock the final password.

## Levels

There are six levels, each with a different map and challenge.

| Level | Name | Focus |
|---|---|---|
| 1 | Cyber Meadow | Basic movement |
| 2 | Password Forest | Turning and navigation |
| 3 | Phishing River | Repeat blocks and movement |
| 4 | Privacy Village | More complex navigation |
| 5 | Scam Canyon | Longer paths and multiple commands |
| 6 | Cyber Fortress | Final maze challenge |

The quizzes cover online safety topics like passwords, phishing, privacy, scams and unknown USB devices.

## Features

- Drag-and-drop visual coding editor
- Movement, turning and repeat blocks
- Six custom-designed maps
- Custom JavaScript game engine
- Animated character movement and obstacle detection
- Cybersecurity quizzes with explanations
- Hint system
- Score tracking and completion timer
- Final password challenge
- Player leaderboard
- Admin panel for viewing leaderboard statistics
- Sound effects generated using the Web Audio API

## Tech Stack

- React
- JavaScript
- Vite
- CSS
- LocalStorage
- Web Audio API

## Running Locally

```bash
git clone https://github.com/Daksh-Saksena/3-5event.git
cd 3-5event
npm install
npm run dev
```

To build the project:

```bash
npm run build
npm run preview
```

## Notes

Leaderboard data is stored in LocalStorage, so it is specific to the browser and device being used. It is not synced across devices.

Built for the Grade 3–5 CS event finale at school.
