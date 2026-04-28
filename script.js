// Randomly pick rock, paper, or scissors
function computerChoice(){
    const choice = ["rock", "paper", "scissors"]
    const randomIndex = Math.floor(Math.random() * choice.length);
    return choice[randomIndex];
}

// Ask user to choose Rock, paper, os scissors 
function playerChoice(){
    const choice = prompt("Rock, paper, or scissors?").toLowerCase();
    return choice;
}

// 
function playRound(playerSelection, computerSelection) {
    if ((playerSelection === "rock" && computerSelection === "rock") ||
    (playerSelection === "paper" && computerSelection === "paper") ||
    (playerSelection === "scissors" && computerSelection === "scissors"))
    {
        console.log("Tie");
    }
    else if ((playerSelection === "rock" && computerSelection === "scissors") ||
    (playerSelection === "paper" && computerSelection === "rock") ||
    (playerSelection === "scissors" && computerSelection === "paper"))
    {
        console.log("You won!");
    }
    else{
        console.log("You lost!");
    }
}

const computer = computerChoice();
const player = playerChoice();

console.log(computer);
playRound(player, computer);