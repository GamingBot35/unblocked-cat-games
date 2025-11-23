const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const scoreEl = document.getElementById('score');

let cw = canvas.width;
let ch = canvas.height;

// Game state
let running = true;
let score = 0;

// Cat player
const cat = { x: 80, y: ch - 48, w: 40, h: 40, vy: 0, gravity: 0.9, jump: -14, grounded: true };

// Obstacles
const obstacles = [];
let spawnTimer = 0;

function resizeCanvas() {
  const ratio = canvas.width / canvas.height;
  const displayWidth = Math.min(800, window.innerWidth - 40);
  canvas.style.width = displayWidth + 'px';
}

function spawnObstacle() {
  const h = 24 + Math.floor(Math.random() * 30);
  obstacles.push({ x: cw + 20, y: ch - h - 20, w: 18 + Math.random() * 28, h: h, speed: 4 + Math.random() * 2 });
}

function update() {
  if (!running) return;
  // physics
  cat.vy += cat.gravity;
  cat.y += cat.vy;
  if (cat.y >= ch - cat.h - 20) {
    cat.y = ch - cat.h - 20;
    cat.vy = 0;
    cat.grounded = true;
  } else cat.grounded = false;

  // obstacles
  for (let i = obstacles.length - 1; i >= 0; i--) {
    const ob = obstacles[i];
    ob.x -= ob.speed;
    if (ob.x + ob.w < -50) obstacles.splice(i, 1);
    // collision
    if (rectIntersect(cat, ob)) endGame();
  }

  // spawn logic
  spawnTimer++;
  if (spawnTimer > 90) {
    spawnTimer = 0;
    spawnObstacle();
  }

  // score
  score += 1;
  scoreEl.textContent = Math.floor(score / 10);
}

function rectIntersect(a, b) {
  return !(a.x + a.w < b.x || a.x > b.x + b.w || a.y + a.h < b.y || a.y > b.y + b.h);
}

function draw() {
  // background
  ctx.clearRect(0, 0, cw, ch);
  // ground
  ctx.fillStyle = '#7dbb4a';
  ctx.fillRect(0, ch - 20, cw, 20);

  // cat (draw emoji-like box)
  ctx.font = '36px serif';
  ctx.textAlign = 'center';
  ctx.fillText('🐱', cat.x + cat.w / 2, cat.y + cat.h - 2);

  // obstacles
  ctx.fillStyle = '#5b3b2e';
  obstacles.forEach(ob => {
    ctx.fillRect(ob.x, ob.y, ob.w, ob.h);
  });
}

function loop() {
  update();
  draw();
  if (running) requestAnimationFrame(loop);
}

function jump() {
  if (cat.grounded) {
    cat.vy = cat.jump;
    cat.grounded = false;
  }
}

function endGame() {
  running = false;
  setTimeout(() => alert('Game over — score: ' + Math.floor(score / 10)), 50);
}

// input
window.addEventListener('keydown', e => { if (e.code === 'Space') { e.preventDefault(); jump(); } });
canvas.addEventListener('pointerdown', () => jump());

// start
resizeCanvas();
requestAnimationFrame(loop);

// responsive
window.addEventListener('resize', resizeCanvas);
