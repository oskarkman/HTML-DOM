// Core Variables
let count = 0;
let increasePerClick = 500;
const winningScore = 10000;


// References
const text = document.getElementById("text");
const button = document.getElementById("button0");
const resetButton = document.getElementById("buttonReset");


// Events
button.addEventListener("click", () => {
  changeText();
  increaseNumber(increasePerClick);
  updateNumber();
  scoreCheck();
});

resetButton.addEventListener("click", () => {
  resetGame();
  updateNumber();
});

button.addEventListener("mouseover", () => {
  console.log("mouseover");
});


// Functions
function increaseNumber(increment) {
  count += increment;
}

function updateNumber() {
  text.innerText = count.toString();
}

function changeText() {
  button.innerText = "Ouch!";
}

function scoreCheck() {
  if (count >= winningScore) {
    text.innerText = "You win!";
  }
}

function resetGame () {
  count = 0;
}
