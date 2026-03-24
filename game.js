const INITIAL_SECONDS = 30;

const countdownEl = document.getElementById("countdown");
const stateMessageEl = document.getElementById("state-message");
const restartButtonEl = document.getElementById("restart-button");

let secondsLeft = INITIAL_SECONDS;
let timerId = null;
let isGameOver = false;

function render() {
  countdownEl.textContent = String(secondsLeft);
  if (isGameOver) {
    stateMessageEl.textContent = "Game over.";
    restartButtonEl.hidden = false;
  } else {
    stateMessageEl.textContent = "Game in progress…";
    restartButtonEl.hidden = true;
  }
}

function endGame() {
  isGameOver = true;
  if (timerId !== null) {
    clearInterval(timerId);
    timerId = null;
  }
  render();
}

function tick() {
  if (isGameOver) {
    return;
  }

  secondsLeft = Math.max(0, secondsLeft - 1);
  if (secondsLeft === 0) {
    endGame();
    return;
  }

  render();
}

function startGame() {
  secondsLeft = INITIAL_SECONDS;
  isGameOver = false;
  if (timerId !== null) {
    clearInterval(timerId);
  }
  timerId = setInterval(tick, 1000);
  render();
}

restartButtonEl.addEventListener("click", startGame);

startGame();
