// Initialize scores
let humanScore = 0;
let computerScore = 0;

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

function playGame() {
  for (i = 0; i < 5; i++) {
    alert(`Round ${i + 1}!`)
    alert(playRound(getHumanChoice(), getComputerChoice()));
    alert(`The score is: \nComputer: ${computerScore} \nPlayer: ${humanScore}`);
  }
  return (humanScore > computerScore) ?
  'Congradulations, you won! \n the final score is: \nComputer: ${computerScore} \nPlayer: ${humanScore}'
  : 'Good game! the final score is: \nComputer: ${computerScore} \nPlayer: ${humanScore}';
}

console.log(playGame());
/*
----------
Play game Logic
----------
IF i equals zero; i is less than or equal to 4, i++
CALL play round function.
ELSE return the final score was computer {score} player {score}.


*/