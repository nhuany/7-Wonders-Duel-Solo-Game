
// Available leaders
const leaders = [
    "Hammurabi",
    "Cleopatra",
    "Caesar",
    "Aristotle",
    "Bilkis"
];

// All 12 move images
const allMoves = Array.from(
    { length: 12 },
    (_, i) => `move ${i + 1}`
);

// Game variables
let currentLeader = "";
let moveDeck = [];


// Shuffle an array using Fisher-Yates algorithm
function shuffle(array) {

    const shuffled = [...array];

    for (let i = shuffled.length - 1; i > 0; i--) {

        const j = Math.floor(Math.random() * (i + 1));

        [shuffled[i], shuffled[j]] =
        [shuffled[j], shuffled[i]];

    }

    return shuffled;
}


// Start Game
function startGame() {

    const selectedLeader =
        document.getElementById("leaderSelect").value;

    if (!selectedLeader) {
        alert("Please select a leader first!");
        return;
    }

    currentLeader = selectedLeader;

    // Initialize and shuffle the deck
    moveDeck = shuffle(allMoves);

    // Display selected leader
    document.getElementById("leaderName").textContent =
        currentLeader;

    document.getElementById("leaderImage").src =
        `leader/${currentLeader}.png`;

    // Clear previous move
    document.getElementById("moveImage").src = "";

    // Switch screens
    document.getElementById("selectionScreen")
        .classList.add("hidden");

    document.getElementById("gameScreen")
        .classList.remove("hidden");

}


// Move Button
function nextMove() {

    // If deck is empty, shuffle all 12 images again
    if (moveDeck.length === 0) {

        moveDeck = shuffle(allMoves);

    }

    // Draw one random move and remove it from deck
    const currentMove = moveDeck.pop();

    // Display current move
    document.getElementById("moveImage").src =
        `move/${currentMove}.png`;

}


// End Game
function endGame() {

    // Reset game variables
    currentLeader = "";
    moveDeck = [];

    // Reset images
    document.getElementById("leaderImage").src = "";
    document.getElementById("moveImage").src = "";

    // Reset selection
    document.getElementById("leaderSelect").value = "";

    // Return to selection screen
    document.getElementById("gameScreen")
        .classList.add("hidden");

    document.getElementById("selectionScreen")
        .classList.remove("hidden");

}
