function getComputerChoice() {
    let randomIndex = Math.floor(Math.random() * 3);
    switch (randomIndex) {
        case 0:
            return "rock"
        case 1:
            return "paper"
        case 2:
            return "scissors"
        default:
            return null
     }
}

function getHumanChoice() {
    let pick = prompt("rock, paper, or scissors?", "");
    return pick
}


let computerScore = 0;
let humanScore = 0;

function playRound(computerSelection, humanSelection) {
    let human = humanSelection.toLowerCase();

    if (computerSelection === human) {
        alert(`Both chose ${human}. It's a tie`);
    }
    else if (
        (computerSelection === "rock" && human === "scissors") ||
        (computerSelection === "paper" && human === "rock") ||
        (computerSelection === "scissors" && human === "paper")
    ) {
        computerScore++;
        alert(`Computer chose ${computerSelection}. Computer wins this round`);
    }
    else {
        humanScore++;
        alert(`Computer chose ${computerSelection}. You win this round`);
    }
}


function playGame() {
    for (let i = 1; i <= 5; i++) {
        let computerChoice = getComputerChoice();
        let humanChoice = getHumanChoice();
        playRound(computerChoice, humanChoice);
    }
    if (humanScore > computerScore) {
        alert("The human wins this game")
    }
    else if (humanScore < computerScore) {
        alert("The computer wins this game")
    }
    else {
        alert("The game ends in a tie")
    }
}

playGame()
