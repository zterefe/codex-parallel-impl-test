const viewport = document.getElementById('viewport');
const player = document.getElementById('player');
const status = document.getElementById('status');

const state = {
  x: 0,
  speed: 10,
};

function maxX() {
  return viewport.clientWidth - player.offsetWidth;
}

function clamp(value, min, max) {
  return Math.max(min, Math.min(value, max));
}

function render() {
  player.style.left = `${state.x}px`;
  status.textContent = `x: ${state.x}`;
}

function movePlayer(delta) {
  state.x = clamp(state.x + delta, 0, maxX());
  render();
}

function handleKeyDown(event) {
  if (event.key === 'ArrowLeft' || event.key.toLowerCase() === 'a') {
    movePlayer(-state.speed);
  }

  if (event.key === 'ArrowRight' || event.key.toLowerCase() === 'd') {
    movePlayer(state.speed);
  }
}

window.addEventListener('resize', () => {
  state.x = clamp(state.x, 0, maxX());
  render();
});

window.addEventListener('keydown', handleKeyDown);

render();
