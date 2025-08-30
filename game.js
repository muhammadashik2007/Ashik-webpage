// Get canvas and context
const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const W = canvas.width;
const H = canvas.height;

// Paddle properties
const paddleWidth = 12;
const paddleHeight = 80;

// Player paddle
const player = {
  x: 20,
  y: H / 2 - paddleHeight / 2,
  w: paddleWidth,
  h: paddleHeight,
  dy: 6,
  score: 0
};

// AI paddle
const ai = {
  x: W - 32,
  y: H / 2 - paddleHeight / 2,
  w: paddleWidth,
  h: paddleHeight,
  dy: 5,
  score: 0
};

// Ball properties
const ball = {
  x: W / 2,
  y: H / 2,
  r: 8,
  speed: 5,
  dx: 5,
  dy: 3
};

// Input handling
let upPressed = false;
let downPressed = false;

document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowUp") upPressed = true;
  if (e.key === "ArrowDown") downPressed = true;
});

document.addEventListener("keyup", (e) => {
  if (e.key === "ArrowUp") upPressed = false;
  if (e.key === "ArrowDown") downPressed = false;
});

// Draw paddle
function drawPaddle(paddle) {
  ctx.fillStyle = "#fff";
  ctx.fillRect(paddle.x, paddle.y, paddle.w, paddle.h);
}

// Draw ball
function drawBall() {
  ctx.beginPath();
  ctx.arc(ball.x, ball.y, ball.r, 0, Math.PI * 2);
  ctx.fillStyle = "#fff";
  ctx.fill();
  ctx.closePath();
}

// Draw scores
function drawScores() {
  ctx.font = "32px Arial";
  ctx.fillText(player.score, W / 2 - 50, 40);
  ctx.fillText(ai.score, W / 2 + 30, 40);
}

// Reset ball
function resetBall(direction) {
  ball.x = W / 2;
  ball.y = H / 2;
  ball.dx = direction * ball.speed;
  ball.dy = (Math.random() * 4 - 2); // random vertical direction
}

// Update game state
function update() {
  // Player movement
  if (upPressed && player.y > 0) player.y -= player.dy;
  if (downPressed && player.y < H - player.h) player.y += player.dy;

  // AI movement (follows ball)
  if (ai.y + ai.h / 2 < ball.y) ai.y += ai.dy;
  else if (ai.y + ai.h / 2 > ball.y) ai.y -= ai.dy;

  // Ball movement
  ball.x += ball.dx;
  ball.y += ball.dy;

  // Top and bottom collision
  if (ball.y - ball.r < 0 || ball.y + ball.r > H) {
    ball.dy *= -1;
  }

  // Player paddle collision
  if (
    ball.x - ball.r < player.x + player.w &&
    ball.y > player.y &&
    ball.y < player.y + player.h
  ) {
    ball.dx *= -1;
    ball.x = player.x + player.w + ball.r; // prevent sticking
  }

  // AI paddle collision
  if (
    ball.x + ball.r > ai.x &&
    ball.y > ai.y &&
    ball.y < ai.y + ai.h
  ) {
    ball.dx *= -1;
    ball.x = ai.x - ball.r; // prevent sticking
  }

  // Scoring
  if (ball.x < 0) {
    ai.score++;
    resetBall(1);
  } else if (ball.x > W) {
    player.score++;
    resetBall(-1);
  }
}

// Draw game
function draw() {
  ctx.clearRect(0, 0, W, H);
  drawPaddle(player);
  drawPaddle(ai);
  drawBall();
  drawScores();
}

// Main loop
function gameLoop() {
  update();
  draw();
  requestAnimationFrame(gameLoop);
}

resetBall(Math.random() < 0.5 ? 1 : -1);
gameLoop();
