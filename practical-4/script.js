
// Get the chessboard container
const board = document.getElementById("chessboard");

// Apply CSS using JavaScript
document.body.style.fontFamily = "Arial";
document.body.style.textAlign = "center";
document.body.style.backgroundColor = "#f0f0f0";
document.body.style.padding = "20px";

// Style the heading
const heading = document.querySelector("h1");
heading.style.color = "#333";

// Style the chessboard
board.style.display = "grid";
board.style.gridTemplateColumns = "repeat(8, 60px)";
board.style.gridTemplateRows = "repeat(8, 60px)";
board.style.width = "480px";
board.style.margin = "20px auto";
board.style.border = "4px solid #333";

// Create 64 chessboard squares
for (let row = 0; row < 8; row++) {

    for (let col = 0; col < 8; col++) {

        // Create a new div
        const square = document.createElement("div");

        // Apply square size
        square.style.width = "60px";
        square.style.height = "60px";

        // Apply alternating colors
        if ((row + col) % 2 === 0) {
            square.style.backgroundColor = "#f0d9b5";
        } else {
            square.style.backgroundColor = "#b58863";
        }

        // Add square to chessboard
        board.appendChild(square);
    }
}
