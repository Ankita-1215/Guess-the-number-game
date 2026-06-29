let max = prompt("Enter any number as max:");
let random = Math.floor(Math.random() * max) + 1;
let guess = prompt("Enter your guess:");
let lastGuess;
while(1){
    if(guess == "quit"){
        alert("You're quitting the game!");
        break;
    }
    if(guess == random){
        alert("Congratulations! You guessed right.");
        break;
    }
    else if(guess < random){
        alert("You guessed a very small number. Try again!");
        guess = prompt("Guess again:");
    }
    else{
        alert("You guessed a very large number. Try again!");
        guess = prompt("Guess again:");
    }
}