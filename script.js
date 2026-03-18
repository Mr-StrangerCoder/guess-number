'use strict';
let secretNumber = Math.trunc(Math.random() * 20) + 1;
let score = 20;
let highScore = 0



document.querySelector('.check').addEventListener("click", function () {

    let guess = Number(document.querySelector('.guess').value)

    if (!guess) {
        document.querySelector('.message').textContent = 'No number'
    }
    else if (secretNumber === guess) {
        document.querySelector(".message").textContent = "Correct Number"

        document.body.style.backgroundColor = 'green';

        document.querySelector(".number").textContent = secretNumber

        document.querySelector('.guess').value = ""

        if (score > highScore) {
            highScore = score
            document.querySelector(".highscore").textContent = highScore
        }


    }
    else if (guess > secretNumber) {

        if (score > 1) {
            document.querySelector(".message").textContent = "Too high"
            score--
            document.querySelector(".score").textContent = score;

            document.querySelector('.guess').value = ""

        } else {
            document.querySelector(".message").textContent = "Lost game"
            document.querySelector(".score").textContent = 0;

            document.querySelector('.guess').value = ""

        }

    } else if (guess < secretNumber) {

        if (score > 1) {
            document.querySelector(".message").textContent = "Too Low"
            score--
            document.querySelector(".score").textContent = score;

            document.querySelector('.guess').value = ""

        } else {
            document.querySelector(".message").textContent = "Lost game"
            document.querySelector(".score").textContent = 0;

            document.querySelector('.guess').value = ""

        }
    }

})

document.querySelector('.again').addEventListener('click', function () {
    score = 20;
    secretNumber = Math.trunc(Math.random() * 20) + 1;
    document.querySelector('.message').textContent = 'Start guessing...'
    document.querySelector('.score').textContent = score;
    document.querySelector('.number').textContent = '?';
    document.querySelector('.guess').value = '';
});
