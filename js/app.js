//Core Variables
let counter = 0;


// Refreneces
const textOne = document.getElementById("text");
const button = document.getElementById ("button0");


// Events
button.addEventListener ("click", () => {
  counter++;
  changeText()
});


button.addEventListener ("mouseover", () => {
  console.log("mouseover");
});


// Functions
function changeText() {
  textOne.innerText = counter;
}
