const cards= document.querySelectorAll(".card");

cards.forEach(card=>{

    card.addEventListener("click",()=>{

        card.classList.toggle("flip");

    });

});

const move= document.querySelector(".moveCount");

let moves =0;
cards.forEach(card => {
    card.addEventListener("click", () => {
        moves++;
        move.textContent = moves;
    });
});

