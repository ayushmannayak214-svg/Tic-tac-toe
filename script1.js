let boxes=document.querySelectorAll(".box");
let status=document.getElementById("status");
let rstBtn=document.getElementById("reset");
let newBtn=document.querySelector(".new");
const body=document.querySelector("body");

let turn=true;

const win=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];

const reset = () =>  {
    enableAll();
    turn=true;
    status.innerText="Turn: X";
    newBtn.classList.add("hide");
}

boxes.forEach((box) => {
    box.addEventListener("click", () => {
        box.innerText = "X";
        if (turn==true) {
            box.innerText ="X";
            console.log("X");
            turn=false;
            status.innerText="Turn: O";
            box.style.color= "black";
        } else {
            box.innerText="O";
            console.log("O");
            turn=true;
            status.innerText="Turn: X";
            box.style.color="white";
        }
        box.disabled= true;

        checkwin();

    });
});

const disableAll= () => {
    for ( let box of boxes) {
        box.disabled= true;
    }
}

const enableAll= () => {
    for ( let box of boxes) {
        box.disabled= false;
        box.innerText="";
    }
}

const showWinner= (winner) => {
    disableAll();
    status.innerText =`Winner: ${winner}`;
    newBtn.classList.remove("hide");
}

const isFull = () => {
    for (let box of boxes) {
        if (box.innerText === "") {
            return false;
        }
    }
    return true;
}

const showDraw = () => {
    disableAll();
    status.innerText = "Draw!";
    newBtn.classList.remove("hide");
}

const checkwin = () => {
    for (let pattern of win) {
        if (boxes[pattern[0]].innerText !== "" && boxes[pattern[1]].innerText !== "" && boxes[pattern[2]].innerText !== "") {
            if (boxes[pattern[0]].innerText === boxes[pattern[1]].innerText && boxes[pattern[1]].innerText === boxes[pattern[2]].innerText) {
                console.log("Winner!");
                showWinner(boxes[pattern[0]].innerText);
            }
        }
    }

    if (isFull()) {
        showDraw();
        console.log("Draw!");
    }
}

rstBtn.addEventListener("click", reset);
newBtn.addEventListener("click", () => {
    reset();
});