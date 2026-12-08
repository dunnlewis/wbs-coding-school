// Rock · Paper · Scissors

// ─────────────────────────────────────────────
// Select elements
// ─────────────────────────────────────────────
const selection = document.querySelector("#selection");
const choiceButtons = selection.querySelectorAll("button");
const playButton = document.querySelector("#play-button");
const result = document.querySelector("#result");
const userScoreEl = document.querySelector("#user-score");
const computerScoreEl = document.querySelector("#computer-score");

// ─────────────────────────────────────────────
// Game state
// ─────────────────────────────────────────────
const CHOICES = ["rock", "paper", "scissors"];
const EMOJI = { rock: "🪨", paper: "📄", scissors: "✂️" };

let userChoice = null;
let userScore = 0;
let computerScore = 0;

// ─────────────────────────────────────────────
// Mark the user's selection
// One listener on the parent (event delegation) instead of one per button
// ─────────────────────────────────────────────
const SELECTED_CLASSES = ["ring-4", "ring-yellow-400", "scale-110"];

selection.addEventListener("click", (event) => {
  // closest() → the click may land on the <span> emoji, not the button
  const button = event.target.closest("button");
  if (!button) return;

  choiceButtons.forEach((btn) => btn.classList.remove(...SELECTED_CLASSES));
  button.classList.add(...SELECTED_CLASSES);
  userChoice = button.id; // 'rock' | 'paper' | 'scissors'
});

// ─────────────────────────────────────────────
// Computer pick
// ─────────────────────────────────────────────
function getComputerChoice() {
  return CHOICES[Math.floor(Math.random() * CHOICES.length)];
}

// ─────────────────────────────────────────────
// Decide the winner
// Returns 'user' | 'computer' | 'draw'
// ─────────────────────────────────────────────
function getWinner(user, computer) {
  const BEATS = { rock: "scissors", paper: "rock", scissors: "paper" };
  if (BEATS[user] === computer) {
  }

  if (user === computer) {
    console.log("DRAW");
  } else if (
    (user === "rock" && computer === "scissors") ||
    (user === "paper" && computer === "rock") ||
    (user === "scissors" && computer === "paper")
  ) {
    console.log("Player WON!");
  } else {
    console.log("Computer WON!");
  }
}

// ─────────────────────────────────────────────
// Play a round
// ─────────────────────────────────────────────
playButton.addEventListener("click", () => {
  // TODO: if no userChoice → alert and return

  const computerChoice = getComputerChoice();
  const winner = getWinner(userChoice, computerChoice);
  console.log(userChoice, "<------>", computerChoice);
  // TODO: bump userScore or computerScore and update
  //       userScoreEl / computerScoreEl

  // TODO: show something like "🪨 vs ✂️ — You win!" in `result`
  //       (EMOJI[userChoice] gives you the emoji)
});
