// Bootstrap for DOUBLE DUTY — wires the Game to the page, runs the clock,
// keeps the best score, and renders the three screenshot demo states.
// Open with ?shot=start | ?shot=play | ?shot=end for a fixed, deterministic
// view of each screen (used for the entry's screenshots).

import { Game } from "./game.js";
import { ROUND_SECONDS, MAX_HINTS_PER_ROUND } from "./scoring.js";
import * as render from "./render.js";
import * as sound from "./sound.js";

const BEST_KEY = "doubleDutyBest";

/** Deterministic RNG (mulberry32) so ?shot= states never change. */
function seededRandom(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function loadBest() {
  try {
    return Number(localStorage.getItem(BEST_KEY) ?? 0) || 0;
  } catch {
    return 0;
  }
}

function saveBest(value) {
  try {
    localStorage.setItem(BEST_KEY, String(value));
  } catch {
    // Private mode or no storage: the game still plays, the best just isn't kept.
  }
}

const game = new Game();
let best = loadBest();
let timerId = null;

function stopClock() {
  if (timerId !== null) {
    clearInterval(timerId);
    timerId = null;
  }
}

function startClock() {
  stopClock();
  timerId = setInterval(() => {
    if (game.phase !== "playing") return;
    const timedOut = game.tick();
    render.updateTimer(game);
    if (game.secondsLeft <= 5 && game.secondsLeft > 0) sound.playTick();
    if (timedOut) {
      stopClock();
      sound.playWrong();
      render.showRoundEnd(game);
    }
  }, 1000);
}

function startGame() {
  sound.playClick();
  game.start();
  render.showPlay(game, best);
  startClock();
}

function submitGuess() {
  const input = document.getElementById("guess-input");
  const result = game.submitGuess(input.value);
  if (result.status === "ignored") return;
  if (result.status === "correct") {
    stopClock();
    sound.playCorrect();
    render.updateHud(game, best);
    render.showRoundEnd(game);
    return;
  }
  // Wrong guess: shake, list it, show the free letter it earned.
  sound.playWrong();
  render.markWrongGuess(input.value.trim().toUpperCase());
  render.updateRound(game);
  render.updateHud(game, best);
  if (game.phase === "roundEnd") {
    stopClock();
    render.showRoundEnd(game);
  } else {
    render.setFeedback(
      game.attemptsLeft > 0 ? `Not it — ${game.attemptsLeft} ${game.attemptsLeft === 1 ? "try" : "tries"} left. A letter was revealed!` : "",
      "bad",
    );
  }
}

function buyHint() {
  if (!game.useHint()) {
    render.setFeedback("No more hints this round.", "hint");
    return;
  }
  sound.playClick();
  render.updateRound(game);
  render.disableHint(game.hintsUsed >= MAX_HINTS_PER_ROUND);
  render.setFeedback(`Hint: a letter was revealed (−25 pts). ${MAX_HINTS_PER_ROUND - game.hintsUsed} hint(s) left.`, "hint");
}

function nextRound() {
  sound.playClick();
  game.next();
  if (game.phase === "over") {
    const isNewBest = game.score > best;
    if (isNewBest) {
      best = game.score;
      saveBest(best);
    }
    sound.playWin();
    render.showGameOver(game, loadBest(), isNewBest);
    return;
  }
  render.showPlay(game, best);
  startClock();
}

// ---- Wire up the page ----
document.getElementById("btn-start").addEventListener("click", startGame);
document.getElementById("btn-again").addEventListener("click", () => {
  render.showMenu(best);
  startGame();
});
document.getElementById("btn-next").addEventListener("click", nextRound);
document.getElementById("guess-form").addEventListener("submit", (event) => {
  event.preventDefault();
  submitGuess();
});
document.getElementById("btn-hint").addEventListener("click", buyHint);
document.getElementById("btn-howto").addEventListener("click", () => render.showHowTo(true));
document.getElementById("btn-close-howto").addEventListener("click", () => {
  render.showHowTo(false);
  render.focusInput();
});
document.getElementById("btn-mute").addEventListener("click", () => {
  render.setMuteLabel(sound.toggleMute());
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") render.showHowTo(false);
});

// ---- Screenshot demo states (?shot=...) ----
const shot = new URLSearchParams(location.search).get("shot");
if (shot === "play") {
  // Mid-game, round 4, on a streak, one wrong guess in, clock at 18s.
  const demo = new Game(seededRandom(7));
  demo.start();
  demo.round = 4;
  demo.beginRound();
  demo.score = 420;
  demo.streak = 3;
  demo.bestStreak = 3;
  demo.correctCount = 3;
  demo.secondsLeft = 18;
  demo.attemptsLeft = 2;
  demo.guesses = ["LOCK", "DOOR"];
  demo.revealed.add(0);
  demo.revealed.add(Math.min(2, demo.answer.length - 1));
  render.showPlay(demo, 980);
  render.updateHud(demo, 980);
  render.updateRound(demo);
  const list = document.getElementById("wrong-list");
  for (const guess of demo.guesses) {
    const li = document.createElement("li");
    li.textContent = guess;
    list.appendChild(li);
  }
  render.setFeedback("Not it — 2 tries left. A letter was revealed!", "bad");
  document.getElementById("guess-input").value = "";
} else if (shot === "end") {
  // Final screen of a strong game: 8 of 10 words, new best.
  const demo = new Game(seededRandom(7));
  demo.start();
  demo.score = 1240;
  demo.correctCount = 8;
  demo.bestStreak = 5;
  demo.phase = "over";
  render.showGameOver(demo, 980, true);
} else {
  render.showMenu(best);
}

// Keep the page honest about its own state for automated checks.
window.__doubleDuty = { game, ROUND_SECONDS };
