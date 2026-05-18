let yourName = prompt("Welcome to the game! Please enter your name");
alert("Hello " + yourName + "!");

let playerChoice = prompt("Who are you: Bear, Ninja or Hunter?");


playerChoice = playerChoice.trim().toLowerCase();

const choices = ["Bear", "Ninja", "Hunter"];
const computerChoice = choices[Math.floor(Math.random() * 3)];

let result = "";


let comp = computerChoice.toLowerCase();

switch (playerChoice) {
    case "bear":
        if (comp === "ninja") {
            result = "You win!!";
        } else if (comp === "hunter") {
            result = "The computer wins!!";
        } else {
            result = "Tie!";
        }
        break;

    case "ninja":
        if (comp === "bear") {
            result = "The computer wins!!";
        } else if (comp === "hunter") {
            result = "You win!!";
        } else {
            result = "Tie!!";
        }
        break;

    case "hunter":
        if (comp === "bear") {
            result = "You win!!";
        } else if (comp === "ninja") {
            result = "The computer wins!";
        } else {
            result = "Tie!!";
        }
        break;

    default:
        result = "Invalid choice, please choose Bear, Ninja or Hunter.";
}


let resultMessage =
    yourName +
    " you chose " + playerChoice +
    "<br>The computer chose " + computerChoice +
    "<br>" + result;

document.getElementById("demo").innerHTML = resultMessage;

