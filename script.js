const cards = document.querySelectorAll(".card");
const move = document.querySelector(".moveCount");
const restartBtn = document.getElementById("restartbut");

let moves = 0;

cards.forEach(card => {
    card.addEventListener("click", () => {

        if(card.classList.contains("flip")) return;

        card.classList.add("flip");

        moves++;
        move.textContent = moves;
    });
});



// Restart Game
restartbut.addEventListener("click", () => {

    // Reset moves
    moves = 0;
    move.textContent = 0;
    //pair reset
    pairs = 0;
    pairCount.textContent = 0;

    // reset timer
    clearInterval(interval);
    seconds = 0;
    timer.textContent = "00:00";
    startTimer();

    // Flip all cards back
    cards.forEach(card => {
        card.classList.remove("flip");
        card.classList.remove("matched");
    });

});




//time
const timer = document.getElementById("timecount");

let seconds = 0;
let interval;

function startTimer() {
    clearInterval(interval);   // Prevent multiple timers

    interval = setInterval(() => {
        seconds++;

        let minutes = Math.floor(seconds / 60);
        let secs = seconds % 60;

        timer.textContent =
            `${String(minutes).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
    }, 1000);
}

startTimer();


//pair count
const pairCount = document.getElementById("pairCount");
let pairs = 0;
if(firstCard.dataset.image === secondCard.dataset.image){

    pairs++;
    pairCount.textContent = pairs;

    firstCard.classList.add("matched");
    secondCard.classList.add("matched");
}

let firstCard = null;
let secondCard = null;
let lockBoard = false;

cards.forEach(card => {

    card.addEventListener("click", () => {

        if(lockBoard) return;
        if(card === firstCard) return;

        card.classList.add("flip");

        if(firstCard === null){
            firstCard = card;
            return;
        }

        secondCard = card;

        if(firstCard.dataset.card === secondCard.dataset.card){

            pairs++;
            pairCount.textContent = pairs;

            firstCard = null;
            secondCard = null;

        }else{

            lockBoard = true;

            setTimeout(() => {

                firstCard.classList.remove("flip");
                secondCard.classList.remove("flip");

                firstCard = null;
                secondCard = null;

                lockBoard = false;

            },1000);
        }

    });

});