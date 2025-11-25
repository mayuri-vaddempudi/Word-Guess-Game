const WORDS = ["book", "pen", "paper", "pencel", "bag"]
const maxAttempt = 6;
let randomInput = Math.floor(Math.random() * WORDS.length);
let secretWord = WORDS[randomInput]
let guessedLetters = [];
let attemptsLeft = maxAttempt;
let wordProgress = Array(secretWord.length).fill("_")
alert("Welcome to the text game! Try to guess the word, one letter at a time from a - z.");
while (attemptsLeft > 0 && wordProgress.includes("_")) {
    let userInput = prompt(`Word: ${wordProgress.join(" ")}\nGuessed letters: ${guessedLetters.join(", ")}\nAttempts left: ${attemptsLeft}\nEnter a letter:`);
    if (userInput === null) {
        alert("Game canceled");
        break;
    }
    userInput = userInput.toLowerCase();
    if (guessedLetters.includes(userInput)) {
        alert("You already guessed that letter!");
        continue;
    }
    if (!/^[a-z]$/.test(userInput)) {
        alert("Invalid input! please enter valid input from a -z ");
        continue;
    }
    guessedLetters.push(userInput);
    if (secretWord.includes(userInput)) {
        for (let i = 0; i < secretWord.length; i++) {
            if (secretWord[i] === userInput) {
                wordProgress[i] = userInput;
            }
        }
        alert(`good job ${userInput} is in the word`)
    } else {
        attemptsLeft--;
        alert(`Sorry, '${userInput}' is not in the word. Attempts left: ${attemptsLeft}`);
    }
}
if (!wordProgress.includes("_")) {
    alert(`Congratulations! You guessed the word: ${secretWord}`);
} else if (attemptsLeft === 0) {
    alert(`Game over! The word was: ${secretWord}`);
}