const board = Array(9).fill(null);
let currentPlayer = "X";

const status = document.getElementById("status");
const boardDiv = document.getElementById("board");
const celebration = document.getElementById("celebration");

/* Scoreboard */
let scores = JSON.parse(localStorage.getItem("xoScores")) || {
    X: 0,
    O: 0,
    draw: 0
};

const xScoreEl = document.getElementById("xScore");
const oScoreEl = document.getElementById("oScore");
const drawScoreEl = document.getElementById("drawScore");

function updateScoreboard() {
    xScoreEl.textContent = scores.X;
    oScoreEl.textContent = scores.O;
    drawScoreEl.textContent = scores.draw;
    localStorage.setItem("xoScores", JSON.stringify(scores));
}

updateScoreboard();

const winPatterns = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
];

function checkWinner(player) {
    return winPatterns.some(pattern =>
        pattern.every(i => board[i] === player)
    );
}

function showCelebration(player) {
    celebration.style.display = "flex";
    celebration.innerHTML = `🎉 Player ${player} Wins! 🎉`;
    setTimeout(() => {
        celebration.style.display = "none";
    }, 2500);
}

function render() {
    boardDiv.innerHTML = "";
    board.forEach((cell, index) => {
        const div = document.createElement("div");
        div.className = "cell";
        div.textContent = cell || "";
        div.onclick = () => handleClick(index);
        boardDiv.appendChild(div);
    });
}

function handleClick(index) {
    if (board[index]) return;

    board[index] = currentPlayer;

    if (checkWinner(currentPlayer)) {
        status.textContent = `🎉 Player ${currentPlayer} wins!`;
        scores[currentPlayer]++;
        updateScoreboard();
        render();
        showCelebration(currentPlayer);
        return;
    }

    if (!board.includes(null)) {
        status.textContent = "It's a draw!";
        scores.draw++;
        updateScoreboard();
        render();
        return;
    }

    currentPlayer = currentPlayer === "X" ? "O" : "X";
    status.textContent = `Player ${currentPlayer}'s turn`;
    render();
}

document.getElementById("restart").onclick = () => {
    board.fill(null);
    currentPlayer = "X";
    status.textContent = "Player X's turn";
    render();
};

render();
