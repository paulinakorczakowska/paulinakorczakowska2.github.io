let snake;
let rez = 30;
let food;
let w;
let h;
let appleImg;
let gameState = 'START';

function preload() {
  appleImg = loadImage("apple.png");
}

function setup() {
  createCanvas(800, 800);
  w = floor(width / rez);
  h = floor(height / rez);
  frameRate(5);
  resetGame();
}

function resetGame() {
  snake = new Snake();
  foodLocation();
}

function foodLocation() {
  let x = floor(random(w));
  let y = floor(random(h));
  food = createVector(x, y);
}

function keyPressed() {
  if (gameState === 'START' || gameState === 'GAMEOVER') {
    if (key === ' ' || keyCode === ENTER) {
      resetGame();
      gameState = 'PLAYING';
    }
    return;
  }

  if (gameState === 'PLAYING') {
    if (keyCode === LEFT_ARROW) {
      snake.setDir(-1, 0);
    } else if (keyCode === RIGHT_ARROW) {
      snake.setDir(1, 0);
    } else if (keyCode === DOWN_ARROW) {
      snake.setDir(0, 1);
    } else if (keyCode === UP_ARROW) {
      snake.setDir(0, -1);
    }
  }
}

function draw() {
  background(149, 217, 128);

  if (gameState === 'START') {
    drawStartScreen();
  } else if (gameState === 'PLAYING') {
    drawGameplay();
  } else if (gameState === 'GAMEOVER') {
    drawGameOverScreen();
  }
}

function drawStartScreen() {
  textAlign(CENTER, CENTER);
  fill(0);
  textSize(24);
  text("SNAKE GAME", width / 2, height / 2 - 20);
  textSize(16);
  text("Press SPACE or ENTER to Start", width / 2, height / 2 + 20);
}

function drawGameplay() {
  push();
  scale(rez);

  if (snake.eat(food)) {
    foodLocation();
  }

  snake.update();
  snake.show();

  image(appleImg, food.x, food.y, 1, 1);

  if (snake.endGame()) {
    gameState = 'GAMEOVER';
  }
  pop();

  // Draw Score
  fill(0);
  textAlign(LEFT, TOP);
  textSize(18);
  textFont('Courier New');
  text("SCORE: " + snake.getScore(), 15, 15);
}

function drawGameOverScreen() {
  textAlign(CENTER, CENTER);
  fill(255, 0, 0);
  textSize(32);
  text("GAME OVER", width / 2, height / 2 - 40);

  fill(0);
  textSize(20);
  text("Final Score: " + snake.getScore(), width / 2, height / 2);

  textSize(14);
  text("Press SPACE or ENTER to Play Again", width / 2, height / 2 + 50);
}



