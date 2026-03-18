'use strict';
  let number = Math.random()

function checkButton(){
    let guess = Number(document.querySelector('.guess').value)
    console.log(guess)

    if(!guess){
        document.querySelector('.message').textContent = 'No number.....🐱'
    }
}

document.querySelector('.check').addEventListener('click', checkButton)