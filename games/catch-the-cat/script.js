const cat = document.getElementById('cat');
const play = document.getElementById('play-area');
const scoreEl = document.getElementById('score');
const timeEl = document.getElementById('time');

let score = 0;
let timeLeft = 30;
let moveInterval = 900;
let mover = null;

function randomPosition() {
  const rect = play.getBoundingClientRect();
  const x = Math.random() * (rect.width - 60) + 30;
  const y = Math.random() * (rect.height - 60) + 30;
  cat.style.left = x + 'px';
  cat.style.top = y + 'px';
}

function startMoving() {
  if (mover) clearInterval(mover);
  mover = setInterval(randomPosition, moveInterval);
}

function tick() {
  timeLeft -= 1;
  timeEl.textContent = timeLeft;
  if (timeLeft <= 0) endGame();
}

function endGame() {
  clearInterval(mover);
  clearInterval(timer);
  cat.disabled = true;
  alert('Time! Your score: ' + score);
}

cat.addEventListener('click', () => {
  score += 1;
  scoreEl.textContent = score;
  if (moveInterval > 220) moveInterval = Math.max(220, moveInterval - 40);
  startMoving();
});

randomPosition();
startMoving();
const timer = setInterval(tick, 1000);
