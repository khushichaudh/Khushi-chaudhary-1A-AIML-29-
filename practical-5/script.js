
// Get board element
const board = document.getElementById("board");

// Snake positions
const snakes = {
    99: 54,
    70: 55,
    52: 42,
    25: 2,
    95: 72
};

// Ladder positions
const ladders = {
    6: 25,
    11: 40,
    46: 90,
    60: 85,
    17: 69
};

// Player positions
let positions = [0, 0];

// Current player
let currentPlayer = 0;

// Game status
let gameOver = false;

// Dice faces
const diceFaces = ["⚀", "⚁", "⚂", "⚃", "⚄", "⚅"];

// Create chess-like numbered board
function createBoard() {

    board.innerHTML = "";

    for (let row = 0; row < 10; row++) {

        for (let col = 0; col < 10; col++) {

            let actualRow = 9 - row;

            let number;

            if (actualRow % 2 === 0) {
                number = actualRow * 10 + col + 1;
            } else {
                number = actualRow * 10 + (10 - col);
            }

            let cell = document.createElement("div");
            cell.className = "cell";
            cell.id = "cell-" + number;

            let marker = "";

            if (snakes[number]) {
                marker = "🐍";
            }

            if (ladders[number]) {
                marker = "🪜";
            }

            cell.innerHTML = `
                <span>${number}</span>
                <span class="marker">${marker}</span>
                <span class="tokens"></span>
            `;

            board.appendChild(cell);
        }
    }

    updateBoard();
}

// Update player positions on board
function updateBoard() {

    for (let i = 1; i <= 100; i++) {

        let cell = document.getElementById("cell-" + i);

        if (cell) {
            cell.querySelector(".tokens").innerHTML = "";
        }
    }

    positions.forEach((position, index) => {

        if (position > 0) {

            let cell = document.getElementById(
                "cell-" + position
            );

            let token = document.createElement("span");

            token.textContent = index === 0 ? "🔴" : "🔵";

            cell.querySelector(".tokens").appendChild(token);
        }
    });

    document.getElementById("p1").textContent = positions[0];
    document.getElementById("p2").textContent = positions[1];
}

// Roll dice
function rollDice() {

    if (gameOver) {
        return;
    }

    let dice = Math.floor(Math.random() * 6) + 1;

    document.getElementById("dice").textContent =
        diceFaces[dice - 1];

    let oldPosition = positions[currentPlayer];

    let newPosition = oldPosition + dice;

    let message = "Player " + (currentPlayer + 1) +
                  " rolled " + dice + ".";

    if (newPosition <= 100) {

        positions[currentPlayer] = newPosition;

        // Check snake
        if (snakes[newPosition]) {

            positions[currentPlayer] = snakes[newPosition];

            message += " Oh no! Snake bite! Go down to " +
                       snakes[newPosition];

        }

        // Check ladder
        else if (ladders[newPosition]) {

            positions[currentPlayer] = ladders[newPosition];

            message += " Great! Ladder! Climb up to " +
                       ladders[newPosition];

        }

    } else {

        message += " Need exact number to reach 100!";
    }

    updateBoard();

    // Check winner
    if (positions[currentPlayer] === 100) {

        message = "🎉 Player " + (currentPlayer + 1) +
                  " Wins the Game!";

        gameOver = true;

        document.getElementById("message").textContent =
            message;

        return;
    }

    document.getElementById("message").textContent = message;

    // Switch player
    currentPlayer = currentPlayer === 0 ? 1 : 0;

    document.getElementById("turn").textContent =
        "Player " + (currentPlayer + 1) + "'s Turn";
}

// Reset game
function resetGame() {

    positions = [0, 0];

    currentPlayer = 0;

    gameOver = false;

    document.getElementById("dice").textContent = "🎲";

    document.getElementById("turn").textContent =
        "Player 1's Turn";

    document.getElementById("message").textContent =
        "Game Restarted! Roll the Dice.";

    updateBoard();
}

// Start game
createBoard();
