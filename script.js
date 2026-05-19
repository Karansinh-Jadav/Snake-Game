const board = document.querySelector(".board");
const startButton = document.querySelector(".btn-start");
const modal = document.querySelector(".modal");
const startGameModal = document.querySelector(".start-game");
const gamOverModal = document.querySelector(".game-over");
const restartButton = document.querySelector(".btn-restart");
const highScoreElement = document.querySelector("#high-score");
const scoreElement = document.querySelector("#score");
const timeElement = document.querySelector("#time");

const blockSize = 50;

let intervalId = null;
let timerintervalId = null;

let highScore = localStorage.getItem("highScore") || 0;
let score = 0;
let time = `00-00`;

highScoreElement.textContent = highScore;

const cols = Math.floor(board.clientWidth / blockSize);
const rows = Math.floor(board.clientHeight / blockSize);

let food = { x: Math.floor(Math.random() * rows), y: Math.floor(Math.random() * cols), };
const blocks = [];
let snake = [{
    x: 1, y: 12
}];
let direction = "left";

const fragment = document.createDocumentFragment();


for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
        const block = document.createElement("div");
        block.className = "block";
        fragment.appendChild(block);
        blocks[`${row}-${col}`] = block;
    }
}
board.appendChild(fragment);

function render() {
    let head = null;

    blocks[`${food.x}-${food.y}`].classList.add("food");

    if (direction === "left") {
        head = { x: snake[0].x, y: snake[0].y - 1 }
    }
    else if (direction === "right") {
        head = { x: snake[0].x, y: snake[0].y + 1 }
    }
    else if (direction === "up") {
        head = { x: snake[0].x - 1, y: snake[0].y }
    }
    else if (direction === "down") {
        head = { x: snake[0].x + 1, y: snake[0].y }
    }
    // wall collsion logic
    if (head.x < 0 || head.x >= rows || head.y < 0 || head.y >= cols) {
        clearInterval(intervalId);
        modal.style.display = "flex";
        startGameModal.style.display = "none";
        gamOverModal.style.display = "flex";
        return;
    }
    // food consume logic
    if (head.x === food.x && head.y === food.y) {
        blocks[`${food.x}-${food.y}`].classList.remove("food");
        food = { x: Math.floor(Math.random() * rows), y: Math.floor(Math.random() * cols), };
        blocks[`${food.x}-${food.y}`].classList.add("food");
        snake.unshift(head);

        score+=10;
        scoreElement.textContent = score;

        if(score>highScore){
            highScore = score;
            localStorage.setItem("highScore", highScore);
        }
    }
    snake.forEach(segment => {
        blocks[`${segment.x}-${segment.y}`].classList.remove("fill");
    })
    snake.unshift(head);
    snake.pop();

    snake.forEach(segment => {
        blocks[`${segment.x}-${segment.y}`].classList.add("fill");
    })
}

function restartGame() {
    score = 0;
    time = `00-00`;

    scoreElement.textContent = score;
    timeElement.textContent = time;
    highScoreElement.textContent = highScore;
    timeintervalId = setInterval(() => {
        let[min,sec] = time.split("-").map(Number)
        if(sec==59){
            min+=1;
            sec=0;
        }
        else{
            sec+=1;
        }
        time = `${min}-${sec}`;
        timeElement.textContent = time;
    }, 1000);

    // clearInterval(intervalId);
    blocks[`${food.x}-${food.y}`].classList.remove("food");
    snake.forEach(segment => {
        blocks[`${segment.x}-${segment.y}`].classList.remove("fill");
    });
    snake = [{
        x: 1, y: 12
    }];
    food = { x: Math.floor(Math.random() * rows), y: Math.floor(Math.random() * cols), };
    direction = "left";
    modal.style.display = "none";

    render();
    intervalId = setInterval(render, 300);
}

startButton.addEventListener("click", () => {
    modal.style.display = "none";

    intervalId = setInterval(render, 300);

    timeintervalId = setInterval(() => {
        let[min,sec] = time.split("-").map(Number)
        if(sec==59){
            min+=1;
            sec=0;
        }
        else{
            sec+=1;
        }
        time = `${min}-${sec}`;
        timeElement.textContent = time;
    }, 1000);
})
restartButton.addEventListener("click", restartGame);


addEventListener("keydown", (event) => {
    if (event.key === "ArrowUp") {
        direction = "up"
    }
    else if (event.key === "ArrowDown") {
        direction = "down"
    }
    else if (event.key === "ArrowLeft") {
        direction = "left"
    }
    else if (event.key === "ArrowRight") {
        direction = "right"
    }
})


