// Main logic for the password-protected portal.
const correctPassword = "AL511";
const pageShell = document.getElementById("pageShell");
const loginPanel = document.getElementById("loginPanel");
const gamesPanel = document.getElementById("gamesPanel");
const loginForm = document.getElementById("loginForm");
const passwordInput = document.getElementById("passwordInput");
const errorMessage = document.getElementById("errorMessage");
const playButton = document.getElementById("playButton");
const backButton = document.getElementById("backButton");

// Show the games panel when the user lands on the hash-based route.
function showGamesPanel() {
  loginPanel.classList.add("hidden");
  gamesPanel.classList.remove("hidden");
  pageShell.classList.add("games-mode");
}

function showLoginPanel() {
  gamesPanel.classList.add("hidden");
  loginPanel.classList.remove("hidden");
  pageShell.classList.remove("games-mode");
}

// Handle password submission.
loginForm.addEventListener("submit", (event) => {
  event.preventDefault();

  if (passwordInput.value.trim() === correctPassword) {
    errorMessage.textContent = "";
    window.location.hash = "#games";
    showGamesPanel();
  } else {
    errorMessage.textContent = "Incorrect password. Try AL511.";
    passwordInput.focus();
    passwordInput.classList.add("shake");
    setTimeout(() => passwordInput.classList.remove("shake"), 450);
  }
});

backButton.addEventListener("click", () => {
  window.location.hash = "";
  showLoginPanel();
  passwordInput.value = "";
  errorMessage.textContent = "";
});

// Keep the UI in sync if the page is reloaded on the games route.
if (window.location.hash === "#games") {
  showGamesPanel();
} else {
  showLoginPanel();
}
