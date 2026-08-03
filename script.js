PlayGame();

function getComputerChoice(){
    const string1 = "rock";
    const string2 = "paper";
    const string3 = "scissors";
    const chance = Math.random();

    if(chance < 0.33){
        return string3;
    }
    else if(chance < 0.66){
        return string2;
    }
    else{
        return string1;
    }
};

function getHumanChoice(){
    const choice = prompt("Enter your choice:").toLowerCase();
   if( choice === "rock"
    || choice === "paper"
    || choice === "scissors"
   )
   {
    return choice;
   }
}


function PlayGame(){
    let humanScore = 0;
    let computerScore = 0;
    
    function playRound(humanChoice , computerChoice){

        if(computerChoice === "paper" && humanChoice === "rock"){
        console.log("You lose! Paper Beats Rock");
        computerScore++;
        }
        else if(computerChoice === "rock" && humanChoice === "scissors"){
        console.log("You lose! Rock  Beats scissors");
        computerScore++;
        }
        else if(computerChoice === "scissors" && humanChoice === "paper"){
        console.log("You lose! Scissors Beats Paper");
        computerScore++;
        }
        else if(humanChoice === computerChoice){
        console.log("Tie!")
        }
        else{
        humanScore++;
        }
    
    } 
    for(let i =0; i < 5; i++){

        const humanSelection = getHumanChoice();
        const computerSelection = getComputerChoice(); 
        console.log("Round:" + (i+1));
        playRound(humanSelection, computerSelection);
        console.log("humanscore: ", humanScore);
        console.log("ComputerScore: ",computerScore);
        

    }
    if(computerScore > humanScore){
        console.log("Computer wins");
    }
    else if (humanScore > computerScore){
        console.log("Human wins!");

    }
    else {
        console.log("Match tied!");
    }
}


    



