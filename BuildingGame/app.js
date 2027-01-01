let userScore=0;
let comScore=0;

const choices=document.querySelectorAll('.choice');
const msg=document.querySelector('#msg');
const user_score=document.querySelector('#user-score');
const com_score=document.querySelector('#com-score');
const getComChoice=()=>{
    let options=["rock","paper","scissors"];
    return options[Math.floor(Math.random()*3)];
}

const drawGame=()=>{
    msg.innerText="Game was Draw. Play Again";
    msg.style.backgroundColor="#081b31";
}

const showWinner=(userWin,userChoice,comChoice)=>{
    if(userWin){
        userScore++;
        msg.innerText=`You Won! ${userChoice} beats ${comChoice}`;
        msg.style.backgroundColor="green";
        user_score.innerHTML=userScore;
    }
    else{
        comScore++;
        msg.innerText=`You Lost! ${comChoice} beats ${userChoice}`;
        msg.style.backgroundColor="red";
        com_score.innerHTML=comScore;
    }
}
const playGame=(userChoice)=>{
    //Generate computer choice
    const comChoice=getComChoice();

    if(userChoice===comChoice){
        drawGame();
    }
    else{
        let userWin=true;
        if(userChoice==="rock" ){
            userWin =comChoice==="paper"?false:true;
        }
        else if(userChoice==="paper"){
            userWin=comChoice==="scissors"?false:true;
        }
        else {
            userWin=comChoice==="rock"?false:true;
        }
        showWinner(userWin,userChoice,comChoice);
    }
}
choices.forEach(choice=>{
    choice.addEventListener("click",()=>{
        const userChoice=choice.getAttribute("id");
        playGame(userChoice);
    });
});