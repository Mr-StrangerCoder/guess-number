'use strict';
  const secretNumber =Math.trunc( Math.random()*20)+1;
  document.querySelector(".number").textContent = secretNumber 

function checkButton(){
    let guess = Number(document.querySelector('.guess').value)
    console.log(guess)

    if(!guess){
        document.querySelector('.message').textContent = 'No number.....🐱'
    }
}

// document.querySelector('.check').addEventListener('click', checkButton)

console.log(secretNumber )