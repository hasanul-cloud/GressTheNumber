const guessesSpan = document.getElementById("guessesSpan");
const remainingSpan = document.getElementById("remainingSpan");
const form = document.querySelector("form");
const guessField = document.querySelector("#guessField");
const submitBtn = document.querySelector(".guessSubmit");
const startOver = document.querySelector(".resultParas");
const lowOrHi = document.querySelector(".lowOrHi");
const vidMsg = document.querySelector(".vidMsg");

const p = document.createElement("p");

let randomNumber = parseInt(Math.random() * 100 + 1);

let prevGuess = [];
let numOfGuess = 1;

let playGame = true;

if (playGame) {
  submitBtn.addEventListener("click", function (e) {
    e.preventDefault();
    const guesses = parseInt(guessField.value);
    validGuess(guesses);
  });
}

function validGuess(guesses) {
  if (isNaN(guesses)) {
    vidMsg.innerHTML = "Please enter a valid number";
  } else if (guesses < 1 || guesses > 100) {
    vidMsg.innerHTML = `Please enter a number between 1 and 100`;
  } else {
    prevGuess.push(guesses);
    if (numOfGuess === 10) {
      displayGuess(guesses);
      displayMesssage(`Game Over 😞! Random number was ${randomNumber}`);
      endGame();
    } else {
      displayGuess(guesses);
      checkGuess(guesses);
    }
  }
}

function checkGuess(guesses) {
  if (guesses === randomNumber) {
    displayMesssage(
      `<span style="color: #9ef01a;">Congratulations!</span> You guess is Correct and the number was " ${randomNumber} 😉"`,
    );
    endGame();
  } else if (guesses < randomNumber) {
    displayMesssage(`Your guess is too low!😒`);
  } else if (guesses > randomNumber) {
    displayMesssage(`Your guess is too high!🙄`);
  }
}

function displayGuess(guesses) {
  guessField.value = "";
  guessesSpan.innerHTML += `${guesses}, `;
  numOfGuess++;
  remainingSpan.innerHTML = `${11 - numOfGuess}`;
}

function displayMesssage(message) {
  lowOrHi.innerHTML = `${message}`;
}

function endGame() {
  guessField.value = "";
  guessField.setAttribute("disabled", "");
  p.classList.add("botton");
  p.innerHTML = `<h3 id="newGame" style="cursor:pointer; color: #00e013"> Start New Game</h3>`;
  startOver.appendChild(p);
  playGame = false;
  resetGame();
}

function resetGame() {
  const newGameBtn = document.getElementById("newGame");
  newGameBtn.addEventListener("click", function (e) {
    randomNumber = parseInt(Math.random() * 100 + 1);
    prevGuess = [];
    numOfGuess = 1;
    guessesSpan.innerHTML = "";
    remainingSpan.innerHTML = `${11 - numOfGuess}`;
    guessField.removeAttribute("disabled");
    startOver.removeChild(p);
    playGame = true;
  });
}
