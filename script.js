// Initialize scores
let humanScore = 0;
let computerScore = 0;

// Create & append elements
const rockButton = document.createElement("button");
const paperButton = document.createElement("button");
const scissorsButton = document.createElement("button");

const myChoice = document.createElement("p");
const computerChoice = document.createElement("p");
const winDialogue = document.createElement("p");
const score = document.createElement("p");

const buttonsDiv = document.querySelector("#buttons");
const results = document.querySelector("#results");
rockButton.textContent = "Rock";
paperButton.textContent = "Paper";
scissorsButton.textContent = "Scissors";
buttonsDiv.appendChild(rockButton);
buttonsDiv.appendChild(paperButton);
buttonsDiv.appendChild(scissorsButton);

// Event Listeners
rockButton.addEventListener("click", () => {
  myChoice.textContent = "You chose rock";
  results.appendChild(myChoice);
  playRound(getComputerChoice(), 1);
});
paperButton.addEventListener("click", () => {
  myChoice.textContent = "You chose paper";
  results.appendChild(myChoice);
  playRound(getComputerChoice(), 2);
});
scissorsButton.addEventListener("click", () => {
  myChoice.textContent = "You chose scissors";
  results.appendChild(myChoice);
  playRound(getComputerChoice(), 3);
});

// Determines computer choice
// Rock, paper, and scissors are represented by integers 1, 2, and 3.
let getComputerChoice = function(){

  // Pick a random number between 1 and 3
  const num = (Math.floor((Math.random() * 3) + 1));

  // Print the computer's choice by translating integer to interpreted value.
  if (num === 1) {
    computerChoice.textContent = "Computer chose rock";
    results.appendChild(computerChoice);
  } else if (num === 2){
    computerChoice.textContent = "Computer chose paper";
    results.appendChild(computerChoice);
  } else {
    computerChoice.textContent = "Computer chose scissors";
    results.appendChild(computerChoice);
  }
  return num;

}

// Rock == 1
// paper == 2
// scissors == 3

// playRound runs one round of rock paper scissors.
function playRound(computerChoice, humanChoice) {
  if (humanChoice > computerChoice || humanChoice === 1 && computerChoice === 3) {
    humanScore = humanScore + 1;
    winDialogue.textContent = "You Win!";
    results.appendChild(winDialogue);
  } else if (humanChoice === computerChoice){
    winDialogue.textContent = "It's a tie!";
    results.appendChild(winDialogue);
  } else {
    computerScore = computerScore + 1;
    winDialogue.textContent = "Sorry, you lose...";
    results.appendChild(winDialogue);
  }
    score.textContent = `Your Score: ${humanScore} \n Computer Score: ${computerScore}`;
    results.appendChild(score);
  if (humanScore == 5) {
    results.textContent = `Game Over! You win! \n Final Score: \n Computer: ${computerScore} \n You: ${humanScore}`;
  } else if (computerScore === 5) {
    results.textContent = `Game Over! You Lose! \n Final Score: \n Computer: ${computerScore} \n You: ${humanScore}`;
  }
}
