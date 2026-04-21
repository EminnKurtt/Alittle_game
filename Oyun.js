// =======================
// OYUN DEĞİŞKENLERİ
// =======================
let rabbit;
let obstacles = [];
let groundLevel;
let score = 0;
let gameSpeed = 5;
let lives = 3;
let gameOver = false;
let gameStarted = false;
let gravity;
let trees = [];
let clouds = [];
let stars = [];
let startTime = 0; // Oyun başlangıç zamanı
let elapsedTime = 0; // Geçen süre (saniye)

// =======================
// P5.JS ANA FONKSİYONLAR
// =======================
function setup() {
  createCanvas(800, 400);
  
  groundLevel = height - 80;
  gravity = createVector(0, 0.6);
  
  initRabbit();
  initTrees();
  initClouds();
  initStars();
}

function draw() {
  drawBackground();
  drawEnvironment();
  
  if (gameStarted && !gameOver) {
    updateGame();
    updateTimer(); // Süreyi güncelle
  }
  
  drawCharacters();
  drawUI();
  
  if (!gameStarted) {
    drawStartMessage();
  }
  
  if (gameOver) {
    drawGameOverScreen();
  }
}

function keyPressed() {
  handleKeyInput();
  return false;
}

function mousePressed() {
  handleMouseInput();
}

// =======================
// BAŞLANGIÇ FONKSİYONLARI
// =======================
function initRabbit() {
  rabbit = {
    x: 100,
    y: groundLevel,
    size: 40,
    velocity: createVector(0, 0),
    jumping: false,
    jumpForce: -12,
    color: [255, 200, 200]
  };
}

function initTrees() {
  for (let i = 0; i < 20; i++) {
    trees.push({
      x: random(width),
      y: groundLevel + 20,
      size: random(30, 60),
      color: [34, random(80, 120), 34],
      speed: random(0.2, 0.5)
    });
  }
}

function initClouds() {
  for (let i = 0; i < 5; i++) {
    clouds.push({
      x: random(width),
      y: random(50, 150),
      size: random(40, 80),
      speed: random(0.3, 0.8)
    });
  }
}

function initStars() {
  for (let i = 0; i < 100; i++) {
    stars.push({
      x: random(width),
      y: random(height - 200),
      size: random(1, 3),
      brightness: random(100, 255)
    });
  }
}

// =======================
// ÇİZİM FONKSİYONLARI
// =======================
function drawBackground() {
  background(10, 20, 40);
  drawStars();
  drawMoon();
}

function drawEnvironment() {
  drawClouds();
  drawGround();
  drawTrees();
}

function drawCharacters() {
  drawRabbit();
  drawObstacles();
}

function drawMoon() {
  fill(240, 240, 200);
  noStroke();
  ellipse(width - 80, 60, 60, 60);
  
  fill(220, 220, 180);
  ellipse(width - 90, 50, 15, 15);
  ellipse(width - 70, 70, 10, 10);
  ellipse(width - 60, 45, 8, 8);
}

function drawStars() {
  for (let star of stars) {
    fill(star.brightness, star.brightness, 200);
    noStroke();
    ellipse(star.x, star.y, star.size, star.size);
    
    if (random() > 0.95) {
      star.brightness = random(150, 255);
    }
  }
}

function drawClouds() {
  for (let cloud of clouds) {
    fill(250, 250, 255, 180);
    noStroke();
    ellipse(cloud.x, cloud.y, cloud.size, cloud.size/1.5);
    ellipse(cloud.x + cloud.size/2, cloud.y, cloud.size*0.8, cloud.size/1.8);
    ellipse(cloud.x - cloud.size/2, cloud.y, cloud.size*0.7, cloud.size/2);
    
    cloud.x -= cloud.speed;
    if (cloud.x < -100) {
      cloud.x = width + 100;
      cloud.y = random(50, 150);
    }
  }
}

function drawTrees() {
  for (let tree of trees) {
    fill(tree.color);
    noStroke();
    rect(tree.x, tree.y - tree.size, 10, tree.size);
    
    fill(30, 120, 30);
    ellipse(tree.x + 5, tree.y - tree.size - 10, 40, 50);
    
    tree.x -= tree.speed;
    if (tree.x < -50) {
      tree.x = width + 50;
      tree.size = random(30, 60);
    }
  }
}

function drawGround() {
  fill(40, 160, 40);
  noStroke();
  rect(0, groundLevel, width, height - groundLevel);
  
  fill(50, 180, 50);
  for (let i = 0; i < width; i += 20) {
    let h = random(5, 15);
    triangle(i, groundLevel, i+10, groundLevel - h, i+20, groundLevel);
  }
  
  fill(120, 80, 40);
  rect(0, groundLevel + 30, width, 50);
}

function drawRabbit() {
  fill(rabbit.color);
  noStroke();
  
  ellipse(rabbit.x, rabbit.y - 10, rabbit.size, rabbit.size);
  ellipse(rabbit.x, rabbit.y + 5, rabbit.size*0.8, rabbit.size*1.2);
  
  fill(rabbit.color);
  ellipse(rabbit.x - 10, rabbit.y - 30, 10, 20);
  ellipse(rabbit.x + 10, rabbit.y - 30, 10, 20);
  
  fill(255, 150, 150);
  ellipse(rabbit.x - 10, rabbit.y - 28, 6, 15);
  ellipse(rabbit.x + 10, rabbit.y - 28, 6, 15);
  
  fill(0);
  ellipse(rabbit.x - 8, rabbit.y - 10, 5, 8);
  ellipse(rabbit.x + 8, rabbit.y - 10, 5, 8);
  
  fill(255);
  ellipse(rabbit.x - 9, rabbit.y - 12, 2, 3);
  ellipse(rabbit.x + 7, rabbit.y - 12, 2, 3);
  
  fill(255, 100, 100);
  triangle(rabbit.x, rabbit.y - 5, rabbit.x - 3, rabbit.y, rabbit.x + 3, rabbit.y);
  
  if (!rabbit.jumping) {
    fill(rabbit.color);
    ellipse(rabbit.x - 10, rabbit.y + 20, 12, 6);
    ellipse(rabbit.x + 10, rabbit.y + 20, 12, 6);
  } else {
    fill(rabbit.color);
    ellipse(rabbit.x - 12, rabbit.y + 5, 10, 5);
    ellipse(rabbit.x + 12, rabbit.y + 5, 10, 5);
  }
}

function drawObstacles() {
  for (let obs of obstacles) {
    fill(obs.color);
    noStroke();
    
    if (obs.type === 'tree') {
      rect(obs.x, obs.y, obs.width, obs.height);
      fill(30, 120, 30);
      ellipse(obs.x + obs.width/2, obs.y - 20, obs.width + 40, 60);
    } else {
      ellipse(obs.x + obs.width/2, obs.y + obs.height/2, obs.width, obs.height);
      fill(30, 140, 30);
      ellipse(obs.x + obs.width/3, obs.y + obs.height/3, obs.width/2, obs.height/2);
      ellipse(obs.x + 2*obs.width/3, obs.y + obs.height/4, obs.width/2, obs.height/2);
      ellipse(obs.x + obs.width/2, obs.y, obs.width/2, obs.height/2);
    }
  }
}

function drawUI() {
  // Sol üstte skor ve canlar
  fill(255);
  textSize(18);
  textAlign(LEFT, TOP);
  text("Skor: " + Math.floor(score), 20, 20);
  
  text("Can: ", 20, 50);
  for (let i = 0; i < lives; i++) {
    fill(255, 0, 0);
    ellipse(80 + i * 25, 55, 20, 20);
  }
  
  // Sağ üstte süre
  drawTimer();
}

function drawTimer() {
  // Arka plan
  fill(0, 0, 0, 150);
  rect(width - 170, 20, 150, 40, 10);
  
  // Süre metni
  fill(255);
  textSize(18);
  textAlign(RIGHT, TOP);
  text("Süre: " + elapsedTime.toFixed(1) + " sn", width - 30, 25);
}

function drawStartMessage() {
  fill(255, 255, 255, 200);
  textSize(24);
  textAlign(CENTER, CENTER);
  text("Başlamak için BOŞLUK tuşuna basın", width/2, height/2);
}

function drawGameOverScreen() {
  fill(0, 0, 0, 150);
  rect(0, 0, width, height);
  
  fill(255);
  textSize(32);
  textAlign(CENTER, CENTER);
  text("Oyun Bitti!", width/2, height/2 - 30);
  
  textSize(24);
  text("Skorunuz: " + Math.floor(score), width/2, height/2 + 10);
  text("Süre: " + elapsedTime.toFixed(1) + " saniye", width/2, height/2 + 40);
  text("Yeniden başlamak için SOL FARE tuşuna basın", width/2, height/2 + 80);
}

// =======================
// OYUN MEKANİKLERİ
// =======================
function updateGame() {
  updateRabbit();
  updateObstacles();
  
  score += 0.1;
  gameSpeed = 5 + score * 0.01;
}

function updateTimer() {
  // Geçen süreyi saniye cinsinden hesapla
  elapsedTime = (millis() - startTime) / 1000;
}

function updateRabbit() {
  rabbit.velocity.add(gravity);
  rabbit.y += rabbit.velocity.y;
  
  if (rabbit.y > groundLevel - rabbit.size/2) {
    rabbit.y = groundLevel - rabbit.size/2;
    rabbit.velocity.y = 0;
    rabbit.jumping = false;
  }
}

function updateObstacles() {
  if (frameCount % 90 === 0) {
    createNewObstacle();
  }
  
  for (let i = obstacles.length - 1; i >= 0; i--) {
    obstacles[i].x -= gameSpeed;
    
    if (!obstacles[i].passed && obstacles[i].x + obstacles[i].width < rabbit.x) {
      obstacles[i].passed = true;
      score += 10;
    }
    
    if (checkCollision(rabbit, obstacles[i])) {
      handleCollision(i);
      continue;
    }
    
    if (obstacles[i].x + obstacles[i].width < 0) {
      obstacles.splice(i, 1);
    }
  }
}

function createNewObstacle() {
  let obstacleType = random() > 0.5 ? 'tree' : 'bush';
  let obstacleHeight = obstacleType === 'tree' ? random(60, 100) : random(30, 50);
  
  obstacles.push({
    x: width,
    y: groundLevel - obstacleHeight + 20,
    width: obstacleType === 'tree' ? 30 : random(40, 60),
    height: obstacleHeight,
    type: obstacleType,
    color: obstacleType === 'tree' ? [139, 69, 19] : [34, random(120, 150), 34],
    passed: false
  });
}

function handleCollision(obstacleIndex) {
  lives--;
  obstacles.splice(obstacleIndex, 1);
  if (lives <= 0) {
    gameOver = true;
  }
}

function checkCollision(rabbit, obstacle) {
  let rabbitRight = rabbit.x + rabbit.size/2;
  let rabbitLeft = rabbit.x - rabbit.size/2;
  let rabbitBottom = rabbit.y + rabbit.size/2;
  
  let obstacleRight = obstacle.x + obstacle.width;
  let obstacleLeft = obstacle.x;
  let obstacleTop = obstacle.y;
  
  return rabbitRight > obstacleLeft && 
         rabbitLeft < obstacleRight && 
         rabbitBottom > obstacleTop;
}

// =======================
// GİRDİ İŞLEME
// =======================
function handleKeyInput() {
  if (key === ' ') {
    if (!gameStarted) {
      gameStarted = true;
      startTime = millis(); // Oyun başlangıç zamanını kaydet
    }
    
    if (!gameOver && !rabbit.jumping) {
      rabbit.velocity.y = rabbit.jumpForce;
      rabbit.jumping = true;
    }
  }
}

function handleMouseInput() {
  if (mouseButton === LEFT && gameOver) {
    restartGame();
  }
}

// =======================
// OYUN DURUM YÖNETİMİ
// =======================
function restartGame() {
  obstacles = [];
  score = 0;
  gameSpeed = 5;
  lives = 3;
  gameOver = false;
  gameStarted = true;
  rabbit.y = groundLevel - rabbit.size/2;
  rabbit.velocity.y = 0;
  rabbit.jumping = false;
  startTime = millis(); // Zamanlayıcıyı sıfırla
  elapsedTime = 0; // Geçen süreyi sıfırla
}