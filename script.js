const cards = document.querySelectorAll(".card");
const move = document.querySelector(".moveCount");
const restartbut = document.getElementById("restartbut");

let moves = 0;

cards.forEach(card => {
    card.addEventListener("click", () => {
        card.classList.toggle("flip");
    });
});

clear
cards.forEach(card => {
    card.addEventListener("click", () => {
        moves++;
        move.textContent = moves;
    });
});


restartbut.addEventListener("click", () => {

    moves = 0;
    move.textContent = 0;

    cards.forEach(card => {
        card.classList.remove("flip");
    });

});