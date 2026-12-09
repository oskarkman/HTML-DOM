// Core Variables
let count = 0;
let increasePerClick = 500;
const winningScore = 10000;

let entries = [];


// References
const text = document.getElementById("text");
const button = document.getElementById("button0");
const resetButton = document.getElementById("buttonReset");

const textInput = document.getElementById("textInput");
const warning = document.getElementById("warning");
const saveButton = document.getElementById("saveButton");


textInput.addEventListener ("focusout", () => {
  console.log(checkInput(textInput.value));

  if (!checkInput(textInput.value)) {
    warning.innerText = "Invalid";
  }
  else {
    warning.innerText = "!";
  }
});

saveButton.addEventListener("click", () => {
  storeInput();
  showInput();
});

function checkInput(personnummer) {
  return personnummer.length === 10 || personnummer.length === 12;
}

function storeInput() {
  entries.push(textInput.value);
}

function showInput () {
  entries.forEach((element) => {
    console.log(element);
  });
}

// Events
button.addEventListener("click", () => {
  changeText();
  increaseNumber(increasePerClick);
  updateNumber();
  scoreCheck();
  changeColor();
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
    button.disabled = true;
  }
}

function resetGame () {
  count = 0;
  button.disabled = false;
  button.innerText = "Click me";
  text.style.color = "black";
}

function changeColor () {
  if (count <= 2499) {
    text.style.color = "black";
  }
  else if (count <= 4999) {
    text.style.color = "yellow";
  }
  else if (count <= 7499) {
    text.style.color = "orange";
  }
  else if (count <= 9999) {
    text.style.color = "red";
  }
  else {
    text.style.color = "green";
  }
}
