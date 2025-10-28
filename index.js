//Instructions:
// Using the template provided below, build a simple game where:

// A random number between 1 and 10 is generated as the secret number.

// The player has 3 chances to guess the number.

// Each guess is compared to the secret number, and the game provides feedback (too high, too low, or correct).

// If the player exceeds the allowed number of guesses, the game ends.

// Step 1: Define an Object to Store Game Data
// Create an object called game to store properties such as the secret number and the maximum number of guesses.

// Step 2: Write a Function to Handle User Guesses
// Write a function called makeGuess that takes a guess as a parameter, compares it to the secret number, and returns appropriate messages based on whether the guess is correct, too high, or too low.

// Step 3: Add Logic to Track Guesses
// Modify the makeGuess function to check if the user has exceeded the maximum number of guesses and display a message when they do.

// Step 4: Refactor
// How might one turn the makeGuess function into a method of the game object? Do additional research if necessary, as is often the case in the workplace, and then complete this task.

// Step 5: Create an Interface
// Once your game has been completed, build a simple HTML interface to interact with the game, and hook the game’s information and methods into the interface. With any remaining time, style the game using CSS.

let guessInput = document.getElementById("guessInput");

let inputSubmit = document.getElementById("inputSubmit");

let guessResult = document.getElementById("guessResult");



let game = {
  secretNumber: Math.floor(Math.random() * 10) + 1,
  maxGuesses: 3,
  currentGuess: 0,
  makeGuess: function (guess) {
    if (this.currentGuess >= this.maxGuesses) {
      return "No more Guesses! You only get 3 chances";
    }

    this.currentGuess++;

    console.log(`This is guess number: ${this.currentGuess}`);

    if (guess === this.secretNumber) {
      return "Congratulations! You Guessed Right!";
    } else if (guess > this.secretNumber) {
      return "Too High, Try again.";
    } else {
      return "Too Low, Try again.";
    }
  },
};

inputSubmit.addEventListener("click", function () {
   let userGuess = Number(guessInput.value);

   guessResult.innerText = game.makeGuess(userGuess);

   guessInput.value = "";
})

// console.log(`The Secret Number is: ${game.secretNumber}`);
// console.log(game.makeGuess(9));

