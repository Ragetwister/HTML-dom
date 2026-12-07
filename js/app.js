// HTML ELEMENTS


const text = document.getElementById("text");
const button0 = document.getElementById("button0");
const resetButton = document.getElementById("resetButton");



// VARIABLES

const winningScore = 10000;
let clicks = 0;


// EVENTS

//button0.addEventListener("click", () => {
// changeText();
//increaseNumber();
//updateNumber();
//});


// FUNCTIONS

function resetGame() {
  clicks = 0;
  button0.textContent = "Click me";
  text.innerText = "Heeeey!";
}

function changeText() {
  clicks = clicks + 1000;
  button0.textContent = `Ouch! Clicked ${clicks} times`;

  scoreCheck()
}

function scoreCheck() {
  if (clicks >= winningScore) {
    text.innerText = "You win!";
  }
}
// function increaseNumber()( {
// count++;
//}

// function updateNumber()( {
// text.innerText = count.toString();
//}

// EVENT LISTENERS


button0.addEventListener("click", changeText);
resetButton.addEventListener("click", resetGame);



// INITIAL PAGE SETUP


text.innerText = "Heeeey!";
text.style.color = "red";
