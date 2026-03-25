const viewport = document.getElementById('viewport');
const player = document.getElementById('player');
const playerXLabel = document.getElementById('player-x');

const stepSize = 12;
const keys = {
  ArrowLeft: false,
  ArrowRight: false,
};

let playerX = 0;

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function getMaxX() {
  return viewport.clientWidth - player.clientWidth;
}

function render() {
  player.style.left = `${playerX}px`;
  playerXLabel.textContent = String(playerX);
}

function update() {
  if (keys.ArrowLeft) {
    playerX -= stepSize;
  }

  if (keys.ArrowRight) {
    playerX += stepSize;
  }

  playerX = clamp(playerX, 0, getMaxX());
  render();

  requestAnimationFrame(update);
}

window.addEventListener('keydown', (event) => {
  if (event.key in keys) {
    keys[event.key] = true;
    event.preventDefault();
  }
});

window.addEventListener('keyup', (event) => {
  if (event.key in keys) {
    keys[event.key] = false;
    event.preventDefault();
  }
});

window.addEventListener('resize', () => {
  playerX = clamp(playerX, 0, getMaxX());
  render();
});

render();
requestAnimationFrame(update);
