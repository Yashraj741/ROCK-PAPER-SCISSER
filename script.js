let userScore = 0
let compScore = 0
let choices = document.querySelectorAll(".choice")
let msg = document.querySelector("#msg");

let userscore = document.querySelector("#user-score");
let compscore = document.querySelector("#comp-score");
let draw = () => {
    console.log("Game Was Draw");
    msg.innerText = "Round was Draw"
    msg.style.backgroundColor = "black"
}
let showwinner = (userwin) => {
    if (userwin) {
        userScore++;
        userscore.innerText = userScore;
        console.log("You win ");
        msg.innerText = "You win"
        msg.style.backgroundColor = "green";

    } else {
        compScore++;
        compscore.innerText = compScore;
        console.log("You lose");
        msg.innerText = "You lose"
        msg.style.backgroundColor = "red";
    }
}

const genComputernumber = () => {
    const options = ["rock", "paper", "scisser"]
    const randomidx = Math.floor(Math.random() * 3)
    return options[randomidx]
}
const playgame = (userchoice) => {
    console.log("User Choice =", userchoice)
    const compchoice = genComputernumber();
    console.log("comp choice =", compchoice)
    if (userchoice === compchoice) {
        draw();
    } else {
        let userwin = true;
        if (userchoice === "rock") {
            //paper , scisser
            userwin = compchoice === "paper" ? false : true
        } else if (userchoice === "paper") {
            // rock ,scisser
            userwin = compchoice === "scisser" ? false : true
        } else {
            //rock , paper
            userwin = compchoice === "rock" ? false : true
        }
        showwinner(userwin);
    }
}

choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const userchoice = choice.getAttribute("id")
        playgame(userchoice)
    })
})


