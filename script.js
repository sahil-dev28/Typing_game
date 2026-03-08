const word = document.getElementById("word");
const settingsBtn = document.getElementById("settings-btn");
const settings = document.getElementById("settings");
const settingsForm = document.getElementById("settings-form");
const difficultySelect = document.getElementById("difficulty");
const text = document.getElementById("text");
const timeEl = document.getElementById("time");
const scoreEl = document.getElementById("score");
const endGameEl = document.getElementById("end-game-container");

/// List of words
const words = [
  "sign",
  "worldwide",
  "signature",
  "mystery",
  "orange",
  "rectangle",
  "embrace",
  "airplane",
  "pies",
  "superficial",
  "nineteen",
  "dependent",
  "loving",
  "helicopter",
  "juice",
  "crore",
  "elephant",
  "lion",
  "deer",
  "location",
  "transition",
  "responsible",
  "reminder",
];
/// Focus on text at start
text.focus();

// Init random word
let randomWord;

// Adding score
let score = 0;

// Adding time
let time = 10;

//
let difficulty =
  localStorage.getItem("difficulty") !== null
    ? localStorage.getItem("difficulty")
    : "medium";

// Set difficulty select value
difficultySelect.value =
  localStorage.getItem("difficulty") !== null
    ? localStorage.getItem("difficulty")
    : "medium";

// Starting count down
const timeInterval = setInterval(updateTime, 1000);

// Generate random word
function getRandomWord() {
  return words[Math.floor(Math.random() * words.length)];
}

/// Adding random word to DOM
function addRandomToDOM() {
  randomWord = getRandomWord();
  word.innerHTML = randomWord;
}
addRandomToDOM();

/// Update score to DOM
function updateScore() {
  score++;
  scoreEl.innerHTML = score;
}

/// Update time
function updateTime() {
  time--;
  timeEl.innerHTML = time + "s";

  if (time === 0) {
    clearInterval(timeInterval);

    // End Game
    gameOver();
  }
}

/// Game over, show end screen
function gameOver() {
  endGameEl.innerHTML = `
        <h1>You ran out of time</h1>
        <p>Your score is ${score}</p>
        <button onclick="location.reload()">Play Again</button>
        `;

  endGameEl.style.display = "flex";
}

/// Adding event listeners

// Text
text.addEventListener("input", (e) => {
  const insertedText = e.target.value;

  if (insertedText === randomWord) {
    // Clear text
    e.target.value = "";

    addRandomToDOM();

    updateScore();

    if(difficulty === 'hard'){
        time += 2;
    } else if (difficulty === 'medium') {
        time += 3;
    } else {
        time += 5;
    }

    updateTime();
  }
});

// Settings btn
settingsBtn.addEventListener("click", () => {
  settings.classList.toggle("hide");
});

// Settings form
settingsForm.addEventListener("change", (e) => {
  difficulty = e.target.value;
  localStorage.setItem("difficulty", difficulty);
});
