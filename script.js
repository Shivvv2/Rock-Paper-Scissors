const rock = document.querySelector('#rock');
const paper =  document.querySelector('#paper');
const scissors = document.querySelector('#scissors');
const result = document.querySelector('#result');
const Human_score = document.querySelector('#Human');
const Computer_score = document.querySelector('#Computer');

let humanScore = 0;
let computerScore = 0;
let gameOver = false;
//adding eventlistener 
rock.addEventListener('click', ()=> playRound("rock"));
paper.addEventListener('click' ,()=> playRound("paper"));
scissors.addEventListener('click' , ()=> playRound("scissors"));

function getComputerChoice(){
    const x = Math.floor(Math.random() *3);
    const choices = ["rock","paper","scissors"];
    return choices[x];
    
}
function playRound(playerSelection){

    if(gameOver){
        return;
    }
    const computerChoice = getComputerChoice();
    const humanChoice = playerSelection;

    if(humanChoice==='paper'&& computerChoice==='rock'){
        result.textContent ="Paper beats Rock you win!";
        humanScore++;
    }
    else if(humanChoice==='rock' && computerChoice==='scissors'){
        result.textContent = "Rock beats Scissors you win!";
        humanScore++;
    }
    else if(humanChoice==='scissors' && computerChoice==='paper'){
        result.textContent = "scissors beats paper you win!";
        humanScore++;
    }
    else if(humanChoice===computerChoice){
        result.textContent = "tie";
    }
    else{
        result.textContent=`${computerChoice} beats ${humanChoice} you loose!`;
        computerScore++;
    }
    Human_score.textContent = "Human Score: " + humanScore;
    Computer_score.textContent = "Computer Score: " + computerScore;
    if (humanScore === 5) {
        result.textContent = "Human wins the game! 🎉";
        gameOver = true;
    }
    else if (computerScore === 5) {
        result.textContent = "Computer wins the game!";
        gameOver = true;
    }

    // Disable buttons when game ends
    if (gameOver) {
        rock.disabled = true;
        paper.disabled = true;
        scissors.disabled = true;
    }
}
   




