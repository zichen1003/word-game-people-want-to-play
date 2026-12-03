// Rendering for DOUBLE DUTY — everything the player sees, driven by a Game.
// The page's structure lives in index.html; this file only fills it in and
// switches screens, so the rules (game.js) never touch the DOM.

import { ROUND_SECONDS, ROUNDS_PER_GAME, difficultyName } from "./scoring.js";

const $ = (id) => document.getElementById(id);

const screens = {
  menu: $("screen-menu"),
  play: $("screen-play"),
  roundEnd: $("screen-round-end"),
  over: $("screen-over"),
};

function show(name) {
  for (const [key, el] of Object.entries(screens)) el.hidden = key !== name;
}

export function showMenu(best) {
  show("menu");
  $("best-line").innerHTML =
    best > 0 ? `Your best score: <b>${best}</b> — can you beat it?` : "No games played yet — your first score sets the bar.";
}

export function showPlay(game, best) {
  show("play");
  updateHud(game, best);
  updateRound(game);
  setFeedback("", "");
  $("wrong-list").innerHTML = "";
  $("guess-input").value = "";
  $("guess-input").disabled = false;
  $("btn-guess").disabled = false;
  $("btn-hint").disabled = false;
  $("guess-input").focus();
}

export function updateHud(game, best) {
  $("hud-round").textContent = `${game.round} / ${ROUNDS_PER_GAME}`;
  $("hud-diff").textContent = difficultyName(game.word ? game.word.d : 1);
  $("hud-score").textContent = String(game.score);
  const streakEl = $("hud-streak");
  streakEl.textContent = `🔥 ${game.streak}`;
  streakEl.classList.toggle("hot", game.streak >= 3);
  $("hud-best").textContent = String(Math.max(best, game.score));
}

export function updateRound(game) {
  $("clue-1").textContent = game.word ? game.word.c1 : "";
  $("clue-2").textContent = game.word ? game.word.c2 : "";
  $("pattern").textContent = game.pattern();
  $("attempts").textContent = `Tries left: ${"●".repeat(game.attemptsLeft)}${"○".repeat(3 - game.attemptsLeft)}`;
  updateTimer(game);
}

export function updateTimer(game) {
  const bar = $("timer-bar");
  bar.style.width = `${(game.secondsLeft / ROUND_SECONDS) * 100}%`;
  bar.classList.toggle("low", game.secondsLeft <= 10);
  $("timer-text").textContent = `${game.secondsLeft}s left`;
}

export function setFeedback(text, kind) {
  const el = $("feedback");
  el.textContent = text;
  el.className = `feedback${kind ? ` ${kind}` : ""}`;
}

export function markWrongGuess(guess) {
  const input = $("guess-input");
  input.classList.remove("shake");
  void input.offsetWidth; // restart the shake animation
  input.classList.add("shake");
  const li = document.createElement("li");
  li.textContent = guess;
  $("wrong-list").appendChild(li);
  input.value = "";
  input.focus();
}

export function showRoundEnd(game) {
  const result = game.lastResult;
  show("roundEnd");
  const title = $("round-end-title");
  if (result.won) {
    title.textContent = "🎉 That's the one!";
    title.className = "end-title won";
  } else {
    title.textContent = "⏰ Out of tries — the word was…";
    title.className = "end-title lost";
  }
  $("round-end-word").textContent = result.word.w.split("").join(" ");
  $("round-end-why").textContent = result.why;
  $("round-end-points").textContent = result.won
    ? `+${result.points} points  ·  streak ${game.streak}  ·  total ${game.score}`
    : `No points this round  ·  total ${game.score}`;
  $("btn-next").textContent = game.round >= ROUNDS_PER_GAME ? "See my final score →" : "Next round →";
}

export function showGameOver(game, best, isNewBest) {
  show("over");
  $("final-score").textContent = String(game.score);
  const s = game.summary();
  $("final-stats").textContent = `${s.correct} of ${s.rounds} words found · best streak ${s.bestStreak}`;
  $("final-best").innerHTML = isNewBest
    ? `🏆 <b>New best score!</b> Previous best was ${best}.`
    : `Best score: <b>${Math.max(best, game.score)}</b>`;
}

export function showHowTo(open) {
  $("howto-overlay").hidden = !open;
}

export function setMuteLabel(muted) {
  $("btn-mute").textContent = muted ? "🔇 Sound off" : "🔊 Sound on";
}

export function disableHint(disabled) {
  $("btn-hint").disabled = disabled;
}

export function focusInput() {
  $("guess-input").focus();
}
