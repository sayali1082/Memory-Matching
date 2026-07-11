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
restartBut.addEventListener("click", () => {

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

        card.style.display = "block";          // Show card again
        card.style.visibility = "visible";     // Make visible
        card.style.opacity = "1";              // Reset fade
        card.style.pointerEvents = "auto";     // Clickable again
        card.style.transition = ""; 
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


// Pair Count
const pairCount = document.getElementById("pairCount");

let firstCard = null;
let secondCard = null;
let lockBoard = false;
let pairs = 0;

cards.forEach(card => {
    card.addEventListener("click", flipCard);
});

function flipCard() {

    if (lockBoard) return;

    if (this === firstCard) return;

    if (this.classList.contains("matched")) return;

    this.classList.add("flip");

    if (!firstCard) {
        firstCard = this;
        return;
    }

    secondCard = this;
    lockBoard = true;

    checkMatch();
}

function checkMatch() {

    if (firstCard.dataset.card === secondCard.dataset.card) {

        pairs++;
        pairCount.textContent = pairs;

        if (pairs === 12) {

            clearInterval(interval);

            document.getElementById("winner").style.display = "flex";

            document.getElementById("finalMoves").textContent = moves;
            document.getElementById("finalTime").textContent = timer.textContent;
        }

        firstCard.classList.add("matched");
        secondCard.classList.add("matched");

        // Fade animation
        firstCard.style.transition = "opacity 0.5s";
        secondCard.style.transition = "opacity 0.5s";

        firstCard.style.opacity = "0";
        secondCard.style.opacity = "0";

        setTimeout(() => {

            firstCard.style.visibility = "hidden";
            secondCard.style.visibility = "hidden";

            firstCard.style.pointerEvents = "none";
            secondCard.style.pointerEvents = "none";

            resetBoard();

        }, 500);

    } else {

        setTimeout(() => {

            firstCard.classList.remove("flip");
            secondCard.classList.remove("flip");

            resetBoard();

        }, 800);

    }
}

function resetBoard() {
    firstCard = null;
    secondCard = null;
    lockBoard = false;
}

document.getElementById("playAgain").addEventListener("click", () => {
    location.reload();
});