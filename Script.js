// ==============================
// PAGE CRICKET GAME
// ==============================

const runsElement = document.getElementById("runs");
const wicketsElement = document.getElementById("wickets");
const ballsElement = document.getElementById("balls");
const targetElement = document.getElementById("target");

const pageNumber = document.getElementById("pageNumber");
const resultText = document.getElementById("resultText");
const gameMessage = document.getElementById("gameMessage");

const playBtn = document.getElementById("playBtn");
const restartBtn = document.getElementById("restartBtn");

const history = document.getElementById("history");
const inningsLabel = document.getElementById("inningsLabel");

const targetBox = document.getElementById("targetBox");


// GAME SETTINGS

const MAX_BALLS = 12;
const MAX_WICKETS = 2;


// GAME VARIABLES

let runs = 0;
let wickets = 0;
let balls = 0;

let target = null;
let innings = 1;

let gameOver = false;


// PAGE NUMBER GENERATOR

function generatePage() {

  // Random page number from 1 to 300

  return Math.floor(Math.random() * 300) + 1;

}


// GET RUNS FROM LAST DIGIT

function getRuns(page) {

  const digit = page % 10;

  if (digit === 0) {
    return {
      runs: 0,
      wicket: false,
      message: "Dot Ball!"
    };
  }

  if (digit >= 1 && digit <= 6) {
    return {
      runs: digit,
      wicket: false,
      message: `${digit} Runs!`
    };
  }

  return {
    runs: 0,
    wicket: true,
    message: "WICKET!"
  };

}


// UPDATE SCOREBOARD

function updateScore() {

  runsElement.textContent = runs;
  wicketsElement.textContent = wickets;
  ballsElement.textContent = balls;

  targetElement.textContent =
    target === null ? "--" : target;

}


// ADD BALL TO HISTORY

function addHistory(value, type) {

  if (history.querySelector(".empty-history")) {
    history.innerHTML = "";
  }

  const ball = document.createElement("div");

  ball.className = `ball ${type}`;
  ball.textContent = value;

  history.appendChild(ball);

}


// PLAY ONE BALL

function playBall() {

  if (gameOver) return;

  const page = generatePage();

  const result = getRuns(page);

  pageNumber.textContent = page;
  resultText.textContent = result.message;

  balls++;

  if (result.wicket) {

    wickets++;

    addHistory("W", "wicket");

    gameMessage.textContent = "A wicket has fallen!";

  } else {

    runs += result.runs;

    if (result.runs === 0) {
      addHistory("•", "dot");
    } else {
      addHistory(result.runs, "run");
    }

    gameMessage.textContent =
      `${result.runs} run${result.runs === 1 ? "" : "s"} scored!`;

  }

  updateScore();

  // CHECK CHASE

  if (innings === 2 && runs >= target) {
    finishMatch("won");
    return;
  }

  // CHECK INNINGS END

  if (balls >= MAX_BALLS || wickets >= MAX_WICKETS) {

    if (innings === 1) {
      endFirstInnings();
    } else {
      finishMatch("completed");
    }

  }

}


// FIRST INNINGS END

function endFirstInnings() {

  target = runs + 1;

  innings = 2;

  runs = 0;
  wickets = 0;
  balls = 0;

  inningsLabel.textContent = "2ND INNINGS";

  history.innerHTML =
    '<p class="empty-history">Second innings started.</p>';

  pageNumber.textContent = "2";
  resultText.textContent = "Chase your target!";

  gameMessage.textContent =
    `First innings complete! Target: ${target}`;

  updateScore();

}


// FINISH MATCH

function finishMatch(status) {

  gameOver = true;

  playBtn.disabled = true;

  if (status === "won") {

    gameMessage.textContent =
      `YOU WON! Target chased in ${balls} balls.`;

    resultText.textContent = "MATCH WON!";

  } else if (runs === target - 1) {

    gameMessage.textContent = "MATCH TIED!";

    resultText.textContent = "IT'S A TIE!";

  } else {

    gameMessage.textContent =
      `MATCH OVER! You lost by ${target - 1 - runs} runs.`;

    resultText.textContent = "INNINGS OVER!";

  }

}


// RESTART MATCH

function restartGame() {

  runs = 0;
  wickets = 0;
  balls = 0;

  target = null;
  innings = 1;

  gameOver = false;

  pageNumber.textContent = "?";
  resultText.textContent = "Your next page awaits...";

  gameMessage.textContent =
    "Tap the button to start your innings.";

  inningsLabel.textContent = "1ST INNINGS";

  playBtn.disabled = false;

  history.innerHTML =
    '<p class="empty-history">Your match history will appear here.</p>';

  updateScore();

}


// BUTTON EVENTS

playBtn.addEventListener("click", playBall);

restartBtn.addEventListener("click", restartGame);


// INITIALIZE

updateScore();
