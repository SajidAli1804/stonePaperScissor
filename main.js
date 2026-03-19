let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
const userScorePara = document.querySelector("#user-score");
const compScorePara = document.querySelector("#comp-score");


const genCompChoice =() => {
        let options = ["rock","paper","scissors"];
        const randIdx= Math.floor(Math.random()*3);
    //    console.log(options[randIdx]);
        return options[randIdx];
}

const drawGame = () => {
        console.log("game drawn");
msg.innerText = "GAME DRAWN";
msg.style.backgroundColor = "black";
}

const showWinner = (userWin, userChoice,compChoice) => {
        if (userWin) {
                console.log("user won");
                msg.innerText = `YOU WIN" ${userChoice} beats ${compChoice}`;
                msg.style.backgroundColor = "green";
                userScore++;
                userScorePara.innerText = userScore;
        }
        else {
                console.log("you lose ! computer won") ;
                msg.innerText = `YOU LOSE ! COMPUTER WON ${compChoice} beats ${userChoice}`;
                msg.style.backgroundColor = "red";
                compScore++;
                compScorePara.innerText = compScore;
        }
}

const playGame = (userChoice) => {
        console.log("user choice = ", userChoice);
        const compChoice = genCompChoice();
        console.log("computer choice = ",compChoice);
        
        
        if(compChoice===userChoice){
                drawGame();
        } else {
                let userWin = true;
                if (userChoice==="rock") {
                        //compChoice = ✂️ or 📜 
                       userWin= compChoice ==="paper" ? false : true;
                       
                } else if(userChoice=== "paper"){
                        //rock, scissors 
                        userWin = compChoice === "scissors" ? false : true;
                } else{
                        //paper,rock
                        userWin = compScore === "rock" ? false : true;
                }
                showWinner(userWin,userChoice,compChoice);
                        
                }
        }
        
        // generate comp choice


choices.forEach((choice) => {
        console.log(choice);
        choice.addEventListener("click",()=> {
                const userChoice = choice.getAttribute("id");
          //    console.log("choice was clicked",userChoice);
                playGame(userChoice);
                
        });
});