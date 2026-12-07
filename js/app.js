// HTML ELEMENTS


const text = document.getElementById("text");
const button0 = document.getElementById("button0");



// VARIABLES


let clicks = 0;


// EVENTS

//button0.addEventListener("click", () => {
// changeText();
//increaseNumber();
//updateNumber();
//});


// FUNCTIONS


function changeText() {
  clicks = clicks + 1;
  button0.textContent = `Ouch! Clicked ${clicks} times`;
}
// function increaseNumber()( {
// count++;
//}

// function updateNumber()( {
// text.innerText = count.toString();
//}

// EVENT LISTENERS


button0.addEventListener("click", changeText);



// INITIAL PAGE SETUP


text.innerText = "Heeeey!";
text.style.color = "red";
