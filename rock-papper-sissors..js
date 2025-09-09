let player_score=document.getElementById("player_score");
let computer_score=document.getElementById("computer_score");
let Player_outcome=document.getElementById("Player_outcome");
let computer_outcome=document.getElementById("computer_outcome");
let outcome=document.getElementById("won_or_lose");

function playGame(player_choice){
    let digit=Math.floor((Math.random()*3));
    let result;
    let choices=['rock', 'paper', 'scissors'];
    switch(player_choice){
        case 'rock':
            if(choices[digit]!=='rock'){
                result=(choices[digit]==='paper')?"lose":"win";
            }
            else result="tie";
            break;
        case 'paper':
            if(choices[digit]!=='paper'){
                result=(choices[digit]==='scissors')?"lose":"win";
            }
            else result="tie";
            break;
        case 'scissors':
            if(choices[digit]!=='scissors'){
                result=(choices[digit]==='rock')?"lose":"win";
            }
            else result="tie";
            break;
    }
    Player_outcome.textContent=player_choice;
    computer_outcome.textContent=choices[digit];
     switch(result){
        case 'win':
            outcome.textContent="YOU WIN"
            player_score.textContent=Number(player_score.textContent)+1;
            break;
        case 'lose':
            outcome.textContent="YOU LOSE"
            computer_score.textContent=Number(computer_score.textContent)+1;
            break;
        case 'tie':
            outcome.textContent="IT'S A TIE"
            break;
     }
    }
