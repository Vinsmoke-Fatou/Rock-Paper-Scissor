let score = JSON.parse(localStorage.getItem("score")) || {
  wins: 0,
  losses: 0,
  ties: 0,
};

updateScoreElement();

function pickComputerMove() {
  const randomNumber = Math.random();
  let computerMove = "";

  if (randomNumber >= 0 && randomNumber < 1 / 3) {
    computerMove = "rock";
  } else if (randomNumber >= 1 / 3 && randomNumber < 2 / 3) {
    computerMove = "paper";
  } else if (randomNumber >= 2 / 3 && randomNumber < 1) {
    computerMove = "scissors";
  }

  return computerMove;
}

let isAutoPlaying = false;
let intervalId;

function autoPlay() {
  if (!isAutoPlaying){
    intervalId = setInterval(() => {
    const playerMove = pickComputerMove();
    playGame(playerMove);
    }, 1000);
    isAutoPlaying = true;
  } else {
    clearInterval(intervalId);
    isAutoPlaying = false;
  }
}

document.querySelector('.js-rock-button').addEventListener('click', () => {
  playGame('rock');
});
document.querySelector('.js-paper-button').addEventListener('click', () => {
  playGame('paper');
});
document.querySelector('.js-scissors-button').addEventListener('click', () => {
  playGame('scissors');
});

document.body.addEventListener('keydown', (event) => {
  if (event.key === 'r') {
    playGame('rock');
  } else if (event.key === 'p') {
    playGame('paper');
  } else if (event.key === 's') {
    playGame('scissors');
  }
});

document.querySelector('.js-reset-button').addEventListener('click', () => {
  score.wins= 0; score.losses= 0; score.ties= 0; 
  localStorage.removeItem('score');
  updateScoreElement();
});
document.querySelector('.js-auto-play-button').addEventListener('click', () => {
  autoPlay();
});

function playGame(playerMove) {
  const computerMove = pickComputerMove();
  let result = "";

  if (playerMove === "rock") {
    if (computerMove === "rock") {
      result = "Tie!";
    } else if (computerMove === "paper") {
      result = "You Lose!";
    } else if (computerMove === "scissors") {
      result = "You Win!";
    }
  } else if (playerMove === "paper") {
    if (computerMove === "rock") {
      result = "You Win!";
    } else if (computerMove === "paper") {
      result = "Tie!";
    } else if (computerMove === "scissors") {
      result = "You Lose!";
    }
  } else if (playerMove === "scissors") {
    if (computerMove === "rock") {
      result = "You Lose!";
    } else if (computerMove === "paper") {
      result = "You Win!";
    } else if (computerMove === "scissors") {
      result = "Tie!";
    }
  }

  if (result === "You Win!") {
    score.wins += 1;
  } else if (result === "You Lose!") {
    score.losses += 1;
  } else if (result === "Tie!") {
    score.ties += 1;
  }
  localStorage.setItem("score", JSON.stringify(score));

  updateScoreElement();

  document.querySelector(".result").innerHTML = result;
  document.querySelector(
    ".moves"
  ).innerHTML = ` You:<img src="img/${playerMove}.png" alt="" class="move_icon" /> Computer:
      <img src="img/${computerMove}.png" alt="" class="move_icon" />
    `;
}

function updateScoreElement() {
  document.querySelector(
    ".score"
  ).innerHTML = `Wins: ${score.wins}, Losses: ${score.losses}, Ties: ${score.ties}`;
}
