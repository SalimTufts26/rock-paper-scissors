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
    console.log(`The computer chose ROCK`);
  } else if (num === 2){
    console.log(`The computer chose PAPER`);
  } else {
    console.log(`The computer chose SCISSORS`);
  }
  return num;

}


// Determine human choice
let getHumanChoice = function() {
  // Prompt for choice
  const choice = prompt('Rock, Paper, or Scissors?');

  // Print out your choice for comparison
  console.log(`You chose ${choice.toUpperCase()}`);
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
    return `It's a tie! \n`;
  } else {
    computerScore = computerScore + 1;
    return 'Sorry, you lose...';
  }
}
console.log(playRound(getHumanChoice(), getComputerChoice()));
console.log(`The score is: \nComputer: ${computerScore} \nPlayer: ${humanScore}`);
/*

-------------------
Round Play Function (a[humanChoice], b(computerChoice))
-------------------
Create userWin variable, and set it equal to win conditions.
IF a is greater than b OR a is equal to 1 and b is equal to 3, userWin is true.
IF userwin is true, increment humanscore, return "you win"
ELSE increment computerscore, return "you lose".

----------
Play game Logic
----------
IF i equals zero; i is less than or equal to 4, i++
CALL play round function.
ELSE return the final score was computer {score} player {score}.


*/