const buttons = document.querySelectorAll(".choice");

const playerScoreText = document.getElementById("playerScore");
const computerScoreText = document.getElementById("computerScore");

const playerChoiceText = document.getElementById("playerChoice");
const computerChoiceText = document.getElementById("computerChoice");

const winnerText = document.getElementById("winner");

const resetBtn = document.getElementById("reset");

let playerScore = 0;
let computerScore = 0;

const choices = ["Rock","Paper","Scissors"];

buttons.forEach(button=>{
    button.addEventListener("click",()=>{

        const playerChoice = button.dataset.choice;

        const computerChoice =
        choices[Math.floor(Math.random()*3)];

        playerChoiceText.textContent =
        "You: " + playerChoice;

        computerChoiceText.textContent =
        "Computer: " + computerChoice;

        let result="";

        if(playerChoice===computerChoice){
            result="Draw!";
        }

        else if(
            (playerChoice==="Rock" && computerChoice==="Scissors")||
            (playerChoice==="Paper" && computerChoice==="Rock")||
            (playerChoice==="Scissors" && computerChoice==="Paper")
        ){
            playerScore++;
            result="🎉 You Win!";
        }

        else{
            computerScore++;
            result="💻 Computer Wins!";
        }

        winnerText.textContent=result;

        playerScoreText.textContent=playerScore;
        computerScoreText.textContent=computerScore;

    });
});

resetBtn.addEventListener("click",()=>{

    playerScore=0;
    computerScore=0;

    playerScoreText.textContent=0;
    computerScoreText.textContent=0;

    playerChoiceText.textContent="";
    computerChoiceText.textContent="";
    winnerText.textContent="";

});