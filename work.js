const choise=["rock","paper","scissors"];
const playerScore=document.getElementById("player-score");
const computerScore=document.getElementById("computer-score");
const playerChoise=document.getElementById("player-choise");
const computerChoise=document.getElementById("computer-choise");
const resultdisplay=document.getElementById("result");

function playGame(playerSelection){

    const computerSelection=choise[Math.floor(Math.random()*3)];

    let result="";

    if(playerSelection===computerSelection){
        result="It's a tie!";
    }
    else{
        switch(playerSelection){
            case "rock":
                result=(computerSelection==="scissors")?"You win!":"You lose!";
                break;
            case "paper":
                result=(computerSelection==="rock")?"You win!":"You lose!";
                break;
            case "scissors":
                result=(computerSelection==="paper")?"You win!":"You lose!";
                break;
        }
    }
    playerChoise.textContent=`Player chose: ${playerSelection}`;
    computerChoise.textContent=`Computer chose: ${computerSelection}`;
    resultdisplay.textContent=result;

    resultdisplay.classList.remove("greentext","redtext");

    if(result==="You win!"){
        resultdisplay.classList.add("greentext");
        playerScore.textContent=parseInt(playerScore.textContent)+1;
    }
    
    else if(result==="You lose!"){
        resultdisplay.classList.add("redtext");
        computerScore.textContent=parseInt(computerScore.textContent)+1;
    }
}