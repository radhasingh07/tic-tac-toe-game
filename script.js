// ===========================
// Elements
// ===========================

const cells = document.querySelectorAll(".cell");

const status = document.getElementById("status");

const restartBtn = document.getElementById("restart");

const resetBtn = document.getElementById("resetScores");

const xScore = document.getElementById("xScore");

const oScore = document.getElementById("oScore");

const drawScore = document.getElementById("drawScore");

// ===========================
// Variables
// ===========================

let board = ["","","","","","","","",""];

let currentPlayer = "X";

let gameActive = true;

let scoreX = 0;

let scoreO = 0;

let scoreDraw = 0;

// ===========================
// Winning Combinations
// ===========================

const winningCombinations = [

[0,1,2],

[3,4,5],

[6,7,8],

[0,3,6],

[1,4,7],

[2,5,8],

[0,4,8],

[2,4,6]

];

// ===========================
// Cell Click
// ===========================

function cellClicked(){

const index = this.dataset.index;

if(

board[index]!=="" ||

!gameActive

){

return;

}

board[index]=currentPlayer;

this.textContent=currentPlayer;

this.classList.add(

currentPlayer.toLowerCase()

);

checkWinner();

}

// ===========================
// Event Listeners
// ===========================

cells.forEach(cell=>{

cell.addEventListener(

"click",

cellClicked

);

});

// ===========================
// Restart Game
// ===========================

function restartGame(){

board=[

"","","",

"","","",

"","",""

];

gameActive=true;

currentPlayer="X";

status.textContent=

"Player X's Turn";

cells.forEach(cell=>{

cell.textContent="";

cell.classList.remove(

"x",

"o",

"win"

);

});

}

restartBtn.addEventListener(

"click",

restartGame

);

// ===========================
// Reset Scores
// ===========================

function resetScores(){

scoreX=0;

scoreO=0;

scoreDraw=0;

xScore.textContent="0";

oScore.textContent="0";

drawScore.textContent="0";

restartGame();

}

resetBtn.addEventListener(

"click",

resetScores

);
// ===========================
// Check Winner
// ===========================

function checkWinner(){

let roundWon = false;

for(let i=0;i<winningCombinations.length;i++){

const [a,b,c]=winningCombinations[i];

if(

board[a]==="" ||

board[b]==="" ||

board[c]===""

){

continue;

}

if(

board[a]===board[b] &&

board[b]===board[c]

){

roundWon=true;

gameActive=false;

// Highlight Winning Cells

cells[a].classList.add("win");

cells[b].classList.add("win");

cells[c].classList.add("win");

// Update Score

if(currentPlayer==="X"){

scoreX++;

xScore.textContent=scoreX;

}

else{

scoreO++;

oScore.textContent=scoreO;

}

status.textContent=

`🎉 Player ${currentPlayer} Wins!`;

break;

}

}

// Draw

if(

!roundWon &&

!board.includes("")

){

gameActive=false;

scoreDraw++;

drawScore.textContent=scoreDraw;

status.textContent=

"🤝 It's a Draw!";

return;

}

// Change Turn

if(roundWon){

return;

}

currentPlayer=

currentPlayer==="X"

?

"O"

:

"X";

status.textContent=

`Player ${currentPlayer}'s Turn`;

}

// ===========================
// Auto Restart (Optional)
// ===========================

function autoRestart(){

setTimeout(()=>{

restartGame();

},2500);

}

// Restart Automatically
// Uncomment if you want auto restart

// if(!gameActive){
// autoRestart();
// }

// ===========================
// Keyboard Shortcut
// R = Restart
// ===========================

document.addEventListener(

"keydown",

(event)=>{

if(

event.key==="r" ||

event.key==="R"

){

restartGame();

}

});
// ===========================
// Local Storage for Scores
// ===========================

function saveScores(){

localStorage.setItem("tttScores",

JSON.stringify({

x:scoreX,

o:scoreO,

draw:scoreDraw

})

);

}

function loadScores(){

const saved=JSON.parse(

localStorage.getItem("tttScores")

);

if(saved){

scoreX=saved.x;

scoreO=saved.o;

scoreDraw=saved.draw;

xScore.textContent=scoreX;

oScore.textContent=scoreO;

drawScore.textContent=scoreDraw;

}

}

loadScores();

// ===========================
// Improve Winner
// ===========================

const oldCheckWinner=checkWinner;

checkWinner=function(){

oldCheckWinner();

saveScores();

};

// ===========================
// Game Mode
// ===========================

let vsComputer=false;

const modeButton=document.createElement("button");

modeButton.textContent="🤖 Vs Computer : OFF";

modeButton.style.width="100%";

modeButton.style.marginBottom="20px";

modeButton.style.padding="14px";

modeButton.style.border="none";

modeButton.style.borderRadius="12px";

modeButton.style.cursor="pointer";

modeButton.style.background="#2563eb";

modeButton.style.color="white";

modeButton.style.fontWeight="600";

document.querySelector(".container")

.insertBefore(

modeButton,

document.getElementById("status")

);

modeButton.addEventListener("click",()=>{

vsComputer=!vsComputer;

modeButton.textContent=

vsComputer

?

"🤖 Vs Computer : ON"

:

"🤖 Vs Computer : OFF";

restartGame();

});

// ===========================
// Computer Move
// ===========================

function computerMove(){

if(

!vsComputer ||

currentPlayer!=="O" ||

!gameActive

){

return;

}

const empty=[];

board.forEach((cell,index)=>{

if(cell===""){

empty.push(index);

}

});

if(empty.length===0){

return;

}

const random=

empty[Math.floor(

Math.random()*empty.length

)];

cells[random].click();

}

// ===========================
// Improve Turn Change
// ===========================

const oldCellClick=cellClicked;

cellClicked=function(){

oldCellClick();

setTimeout(

computerMove,

300

);

};

// ===========================
// Winning Sound
// ===========================

function playWinSound(){

const audio=new Audio(

"https://actions.google.com/sounds/v1/cartoon/clang_and_wobble.ogg"

);

audio.play();

}

const oldWinner=checkWinner;

checkWinner=function(){

const before=gameActive;

oldWinner();

if(before && !gameActive){

playWinSound();

}

saveScores();

};

// ===========================
// Keyboard Shortcut
// N = New Game
// ===========================

document.addEventListener("keydown",(event)=>{

if(

event.key==="n" ||

event.key==="N"

){

restartGame();

}

});

// ===========================
// Initialize
// ===========================

restartGame();