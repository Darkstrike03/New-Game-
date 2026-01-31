import Phaser from "phaser";

const config = {
  type: Phaser.AUTO,
  width: 600,
  height: 600,
  backgroundColor: "#0f172a",
  scene: {
    create,
    update
  }
};

new Phaser.Game(config);

const GRID_SIZE = 20;
const MOVE_DELAY = 120;

let snake;
let food;
let cursors;
let lastMoveTime = 0;
let direction = "RIGHT";

function create() {
  cursors = this.input.keyboard.createCursorKeys();

  snake = [
    { x: 10, y: 10 },
    { x: 9, y: 10 },
    { x: 8, y: 10 }
  ];

  food = spawnFood();

  this.graphics = this.add.graphics();
}

function update(time) {
  if (time < lastMoveTime + MOVE_DELAY) return;

  handleInput();

  const head = { ...snake[0] };

  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;
  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;

  // Wall collision
  if (
    head.x < 0 ||
    head.y < 0 ||
    head.x >= config.width / GRID_SIZE ||
    head.y >= config.height / GRID_SIZE
  ) {
    restartGame.call(this);
    return;
  }

  // Self collision
  for (let part of snake) {
    if (part.x === head.x && part.y === head.y) {
      restartGame.call(this);
      return;
    }
  }

  snake.unshift(head);

  // Food collision
  if (head.x === food.x && head.y === food.y) {
    food = spawnFood();
  } else {
    snake.pop();
  }

  drawGame.call(this);
  lastMoveTime = time;
}

function handleInput() {
  if (cursors.left.isDown && direction !== "RIGHT") direction = "LEFT";
  if (cursors.right.isDown && direction !== "LEFT") direction = "RIGHT";
  if (cursors.up.isDown && direction !== "DOWN") direction = "UP";
  if (cursors.down.isDown && direction !== "UP") direction = "DOWN";
}

function drawGame() {
  this.graphics.clear();

  // Snake
  this.graphics.fillStyle(0x22c55e);
  for (let part of snake) {
    this.graphics.fillRect(
      part.x * GRID_SIZE,
      part.y * GRID_SIZE,
      GRID_SIZE - 2,
      GRID_SIZE - 2
    );
  }

  // Food
  this.graphics.fillStyle(0xef4444);
  this.graphics.fillRect(
    food.x * GRID_SIZE,
    food.y * GRID_SIZE,
    GRID_SIZE - 2,
    GRID_SIZE - 2
  );
}

function spawnFood() {
  return {
    x: Phaser.Math.Between(0, 29),
    y: Phaser.Math.Between(0, 29)
  };
}

function restartGame() {
  snake = [
    { x: 10, y: 10 },
    { x: 9, y: 10 },
    { x: 8, y: 10 }
  ];
  direction = "RIGHT";
  food = spawnFood();
}
