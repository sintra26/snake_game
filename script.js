const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const box = 20; 
const canvasSize = 400;

let game; // store interval ID
let scoreElem = document.getElementById('score');
let retryBtn = document.getElementById('retryBtn');

retryBtn.addEventListener('click', () => {
  retryBtn.style.display = 'none';
  startGame();
});

function startGame() {
  // Initialize variables
  let snake = [{x: 8*box, y: 8*box}];
  let direction = 'RIGHT';
  let food = {
    x: Math.floor(Math.random() * (canvasSize/box)) * box,
    y: Math.floor(Math.random() * (canvasSize/box)) * box
  };
  let score = 0;
  scoreElem.innerText = score;

  // Listen for arrow keys
  document.onkeydown = (event) => {
    if(event.key === 'ArrowUp' && direction !== 'DOWN') direction = 'UP';
    if(event.key === 'ArrowDown' && direction !== 'UP') direction = 'DOWN';
    if(event.key === 'ArrowLeft' && direction !== 'RIGHT') direction = 'LEFT';
    if(event.key === 'ArrowRight' && direction !== 'LEFT') direction = 'RIGHT';
  };

  function collision(head, array) {
    for(let i = 0; i < array.length; i++) {
      if(head.x === array[i].x && head.y === array[i].y) return true;
    }
    return false;
  }

  function draw() {
    ctx.fillStyle = '#111';
    ctx.fillRect(0, 0, canvasSize, canvasSize);

    // Draw snake
    for(let i = 0; i < snake.length; i++){
      ctx.fillStyle = (i===0) ? 'lime' : 'green';
      ctx.fillRect(snake[i].x, snake[i].y, box, box);
    }

    // Draw food
    ctx.fillStyle = 'red';
    ctx.fillRect(food.x, food.y, box, box);

    let snakeX = snake[0].x;
    let snakeY = snake[0].y;

    if(direction === 'LEFT') snakeX -= box;
    if(direction === 'RIGHT') snakeX += box;
    if(direction === 'UP') snakeY -= box;
    if(direction === 'DOWN') snakeY += box;

    if(snakeX === food.x && snakeY === food.y){
      score++;
      scoreElem.innerText = score;
      food = {
        x: Math.floor(Math.random() * (canvasSize/box)) * box,
        y: Math.floor(Math.random() * (canvasSize/box)) * box
      };
    } else {
      snake.pop();
    }

    let newHead = {x: snakeX, y: snakeY};

    if(snakeX < 0 || snakeX >= canvasSize || snakeY < 0 || snakeY >= canvasSize || collision(newHead, snake)){
      clearInterval(game);
      retryBtn.style.display = 'block';
      alert('Game Over! Your score: ' + score);
      return;
    }

    snake.unshift(newHead);
  }

  game = setInterval(draw, 100);
}

// Start the game for the first time
startGame();