// Game state
const gameState = {
    players: {
        you: { health: 100, score: 0 },
        computer2: { health: 100, score: 0 },
        computer3: { health: 100, score: 0 },
        computer4: { health: 100, score: 0 }
    },
    gameOver: false
};

// DOM elements
const yourHealthEl = document.getElementById('yourHealth');
const computer2HealthEl = document.getElementById('computer2Health');
const computer3HealthEl = document.getElementById('computer3Health');
const computer4HealthEl = document.getElementById('computer4Health');
const yourActionEl = document.getElementById('your
