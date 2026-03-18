'use strict';
const secretNumber = Math.trunc(Math.random() * 20) + 1;
let score = 20;



document.querySelector('.check').addEventListener("click", function () {
    let guess = Number(document.querySelector('.guess').value)

    if (!guess) {
        document.querySelector('.message').textContent = 'No number'
    }
    else if (secretNumber === guess) {
        document.querySelector(".message").textContent = "Correct Number"

        document.body.style.backgroundColor = 'green';

        document.querySelector(".number").textContent = secretNumber

    }
    else if (guess > secretNumber) {

        if (score > 1) {
            document.querySelector(".message").textContent = "Too high"
            score--
            document.querySelector(".score").textContent = score;

        }else{
            document.querySelector(".message").textContent = "Lost game"
            document.querySelector(".score").textContent = 0;

        }

    } else if (guess < secretNumber) {

        if (score > 1) {
            document.querySelector(".message").textContent = "Too Low"
            score--
            document.querySelector(".score").textContent = score;

        }else{
            document.querySelector(".message").textContent = "Lost game"
            document.querySelector(".score").textContent = 0;

        }
    }

})

document.querySelector(".again").addEventListener('click', function(){
    location.reload();
})


// document.querySelector('.check').addEventListener('click', checkButton)

console.log(secretNumber)