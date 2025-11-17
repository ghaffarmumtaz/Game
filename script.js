/* elements */

let img = document.querySelector('img');
let crntScore1 = document.querySelector('.crScore1');
let crntScore2 = document.querySelector('.crScore2');
let totalScore1 = document.querySelector('.totalScorePlayer1');
let totalScore2 = document.querySelector('.totalScorePlayer2');
let player1 = document.querySelector('#player1');
let player2 = document.querySelector('#player2');
let winner = document.querySelector('.winner');
let nameplayer1 = document.querySelector('.name1');
let nameplayer2 = document.querySelector('.name2');

nameplayer1.innerHTML = prompt("Enter a name");
nameplayer2.innerHTML = prompt("Enter a name");

/* Buttons */
let rollDice = document.querySelector('.rollDice');
let btnHoldDice = document.querySelector('.holdDice');
let newGame = document.querySelector('.newGame');

player1Turn = true;
player2Turn = false;


let currentScore = 0;
let totalScore = 0;

rollDice.addEventListener('click', () => {
    rollDiceHandler();
});


player1.classList.toggle("active");
function rollDiceHandler() {

    let randomNum = Math.ceil(Math.random() * 6);

    img.src = `./images/${randomNum}.png`;
    

if (randomNum === 1) {
        player1.classList.toggle("active");   
        player2.classList.toggle("active"); 
    currentScore = 0;

    if (player1Turn) {  
        // Player 1 ka turn tha → ab Player 2 ka ho jayega
        crntScore1.textContent = 0;
        player1Turn = false;
        player2Turn = true;

        // Active class switch
        



    } else {
        // Player 2 ka turn tha → ab Player 1 ka ho jayega     
        crntScore2.textContent = 0;
        player1Turn = true;
        player2Turn = false;
    }

    return;
}



if(player1Turn){

    currentScore += randomNum;
    crntScore1.innerHTML = currentScore;
}else {

    currentScore += randomNum;
    crntScore2.innerHTML = currentScore;
}
}

/* Hold Dice Handler */

btnHoldDice.addEventListener('click', () => {
    holdDiceHandler();
})

function holdDiceHandler(){
        player1.classList.toggle("active");   
        player2.classList.toggle("active");  
    if (player1Turn){ 
        
        totalScore1.textContent = Number(totalScore1.textContent) + currentScore;
        currentScore = 0;
        crntScore1.textContent = currentScore;
        player1Turn = false;
        player2Turn = true;
    }else {
        // Player 2 ka turn tha → ab Player 1 ka ho jayega
        
        totalScore2.textContent = Number(totalScore2.textContent) + currentScore;
        currentScore = 0;
        crntScore2.textContent = currentScore;
        player2Turn = false;
        player1Turn = true;

    }
    checkWinner()
    return;
}

/* New Game */

newGame.addEventListener('click', () => {
    totalScore1.textContent = 0;
    totalScore2.innerText = 0;
    crntScore1.innerHTML = 0;
    crntScore2.textContent = 0;
    player1Turn = true;
    if(player1Turn){
        player1.classList.add('active');
        player2.classList.remove('active');
    }
    
})

/* Check Winner */ 


function checkWinner() {
    if (Number(totalScore1.textContent) >= 20) {

    winner.innerHTML = `Congrats Winner is: ${nameplayer1.textContent}! `
    localStorage.setItem(nameplayer1.textContent)
    let name1 = nameplayer1.trim
    winner.classList.add('showWinner')
    totalScore1.textContent = 0;
    totalScore2.innerText = 0;
    crntScore1.innerHTML = 0;
    crntScore2.textContent = 0;
        player1.classList.add('active');
        player2.classList.remove('active');
    } else if (Number(totalScore2.textContent) >= 20) {
    winner.innerHTML = `Congrats Winner is: ${nameplayer2}! `
    localStorage.setItem(nameplayer2)
    winner.classList.add('showWinner')        
    totalScore1.textContent = 0;
    totalScore2.innerText = 0;
    crntScore1.innerHTML = 0;
    crntScore2.textContent = 0;
        player1.classList.add('active');
        player2.classList.remove('active');
    }
}




