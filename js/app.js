// Core Variables
let count = 0;
let increasePerClick = 500;

// References
const text = document.getElementById("text");
const button = document.getElementById("button0");

// Events
button.addEventListener("click", () => {
  changeText();
  increaseNumber(increasePerClick);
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
