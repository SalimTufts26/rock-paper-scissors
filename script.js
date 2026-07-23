// Initialize scores
let humanScore = 0;
let computerScore = 0;

// Create & append buttons
const rockButton = document.createElement("button");
const paperButton = document.createElement("button");
const scissorsButton = document.createElement("button");
const buttonsDiv = document.querySelector("#buttons");
rockButton.textContent = "Rock";
paperButton.textContent = "Paper";
scissorsButton.textContent = "Scissors";
buttonsDiv.appendChild(rockButton);
buttonsDiv.appendChild(paperButton);
buttonsDiv.appendChild(scissorsButton);

// Determines computer choice
// Rock, paper, and scissors are represented by integers 1, 2, and 3.
let getComputerChoice = function(){

  // Pick a random number between 1 and 3
  const num = (Math.floor((Math.random() * 3) + 1));

  // Print the computer's choice by translating integer to interpreted value.
  if (num === 1) {
    alert(`The computer chose ROCK`);
  } else if (num === 2){
    alert(`The computer chose PAPER`);
  } else {
    alert(`The computer chose SCISSORS`);
  }
  return num;

}


// Determine human choice
let getHumanChoice = function() {

  // Prompt for choice
  const choice = prompt('Rock, Paper, or Scissors?');

  // Print out your choice for comparison
  alert(`You chose ${choice.toUpperCase()}`);

  // Translate string to respective integer for comparison in playRound
  return (choice.toUpperCase() === 'ROCK') ? 1
  : (choice.toUpperCase() === 'PAPER') ? 2
  : 3;
}

// Rock == 1
// paper == 2
// scissors == 3

// playRound runs one round of rock paper scissors.
function playRound(humanChoice, computerChoice) {
  if (humanChoice > computerChoice || humanChoice === 1 && computerChoice === 3) {
    humanScore = humanScore + 1;
    return 'You Win!';
  } else if (humanChoice === computerChoice){
    return `It's a tie!`;
  } else {
    computerScore = computerScore + 1;
    return 'Sorry, you lose...';
  }
}

// playGame function calls the playRound function 5 times, and returns the score after each round.
/* function playGame() {

  // Iterate round, alert the round, alert the result of previous round, alert total score.
  for (i = 0; i < 5; i++) {
    alert(`Round ${i + 1}!`)
    alert(playRound(getHumanChoice(), getComputerChoice()));
    alert(`The score is: \nComputer: ${computerScore} \nPlayer: ${humanScore}`);
  }

  // After all 5 games are complete, display different messages depending on final score.
  return (humanScore > computerScore) ?   `Congradulations, you won!`
  : (humanScore === computerScore) ? `Holy moly it's a tie!`
  :`Good game!`;
} */

alert(playGame());
console.log(`The final score is: \nComputer: ${computerScore} \nPlayer: ${humanScore}`)
