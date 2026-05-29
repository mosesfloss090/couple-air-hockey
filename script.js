const ROWS = 6;
const COLS = 7;

let currentPlayer = "pink";
let gameOver = false;

const board = [];

const boardElement = document.getElementById("board");
const turnText = document.getElementById("turnText");
const winnerPopup = document.getElementById("winnerPopup");
const winnerText = document.getElementById("winnerText");

function createBoard() {

    boardElement.innerHTML = "";

    for (let row = 0; row < ROWS; row++) {

        board[row] = [];

        for (let col = 0; col < COLS; col++) {

            board[row][col] = "";

            const cell = document.createElement("div");

            cell.className = "cell";

            cell.dataset.row = row;
            cell.dataset.col = col;

            // FIXED JSHINT WARNING
            cell.addEventListener(
                "click",
                handleColumnClick.bind(null, col)
            );

            boardElement.appendChild(cell);
        }
    }
}

function handleColumnClick(col) {
    placePiece(col);
}

function placePiece(col) {

    if (gameOver) {
        return;
    }

    for (let row = ROWS - 1; row >= 0; row--) {

        if (board[row][col] === "") {

            board[row][col] = currentPlayer;

            updateBoard();

            if (checkWinner(row, col)) {

                gameOver = true;

                if (currentPlayer === "pink") {
                    winnerText.innerText = "=– Pink Player Wins!";
                } else {
                    winnerText.innerText = "=™ Blue Player Wins!";
                }

                winnerPopup.classList.remove("hidden");

                return;
            }

            currentPlayer =
                currentPlayer === "pink"    ? "blue"
              : "pink";

            turnText.innerText =
                currentPlayer === "pink"      ? "Pink Player's Turn"
  : "Blue Player's Turn";

            return;
        }
    }
}

function updateBoard() {

    const cells = document.querySelectorAll(".cell");

    cells.forEach(function(cell) {

        const row = parseInt(cell.dataset.row);
        const col = parseInt(cell.dataset.col);

        cell.classList.remove("pink");
        cell.classList.remove("blue");

        if (board[row][col] !== "") {
            cell.classList.add(board[row][col]);
        }

    });
}

function checkWinner(row, col) {

    return (
        checkDirection(row, col, 1, 0) ||
        checkDirection(row, col, 0, 1) ||
        checkDirection(row, col, 1, 1) ||
        checkDirection(row, col, 1, -1)
    );
}

function checkDirection(row, col, rowDir, colDir) {

    let count = 1;

    count += countPieces(row, col, rowDir, colDir);

    count += countPieces(row, col, -rowDir, -colDir);

    return count >= 4;
}

function countPieces(row, col, rowDir, colDir) {

    let count = 0;

    let r = row + rowDir;
    let c = col + colDir;

    while (
        r >= 0 &&
        r < ROWS &&
        c >= 0 &&
        c < COLS &&
        board[r][c] === currentPlayer
    ) {

        count++;

        r += rowDir;
        c += colDir;
    }

    return count;
}

function restartGame() {

    currentPlayer = "pink";

    gameOver = false;

    turnText.innerText = "Pink Player's Turn";

    winnerPopup.classList.add("hidden");

    createBoard();
}

createBoard();