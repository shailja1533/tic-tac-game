boxes = document.querySelectorAll(".boxes")
messagecontainer = document.querySelector(".messagecont")
message = document.querySelector("#message")
messageBtn = document.querySelector("#message-btn")
reset = document.querySelector(".button")
let turnO = true;//TURN OF PLAYERS
let count = 0;//FOR DRAW
const winPattern = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 7, 8],

]


enable = () => {
    for (let box of boxes) {
        box.disabled = false;
        box.innerText = "";
        messagecontainer.classList.add("hide")
        count = 0;

    }
};
//FOR RESET BTN
const resetfXn = () => {
    for (let box of boxes) {
        turnO = true;
        enable();
    }
};

const disabledbtn = () => {
    for (let box of boxes) {
        box.disabled = true;
    }
};

boxes.forEach((box) => {
    box.addEventListener("click", () => {
        if (turnO) {
            box.innerText = "O"
            turnO = false;

        } else {
            box.innerText = "x"
            turnO = true;
        }
        box.disabled = true;
        count++;
        checkwinner()
        let isWinner = checkwinner();
        if (count === 9 && !isWinner) {
            gameDraw();
        }
    })
    const gameDraw = () => {
        message.innerText = `Game was a Draw.`;
        messagecontainer.classList.remove("hide");
        disabledbtn();
    };


});
const addmessage = (winner) => {
    message.innerText = `congratulations winner is ${winner}`
    messagecontainer.classList.remove("hide")
}

const checkwinner = () => {
    for (let pattern of winPattern) {
        let pos1val = boxes[pattern[0]].innerText;
        let pos2val = boxes[pattern[1]].innerText;
        let pos3val = boxes[pattern[2]].innerText;

        if (pos1val != "" && pos2val != "" && pos3val != "") {
            if (pos1val === pos2val && pos2val === pos3val) {
                boxes.innerText = ""
                disabledbtn()
                addmessage(pos1val)


            }
        }
    }

}

reset.addEventListener("click", resetfXn);
messageBtn.addEventListener("click", resetfXn);