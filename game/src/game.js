// Game state for DOUBLE DUTY — the rules, the rounds, the streak.
// Pure logic: no DOM here, so it can be driven by the page (render.js) and
// by the screenshot demo states (main.js) alike. All words come from words.js.

import { WORDS, wordsOfDifficulty } from "./words.js";
import {
  ROUND_SECONDS,
  ROUNDS_PER_GAME,
  MAX_ATTEMPTS,
  MAX_HINTS_PER_ROUND,
  FREE_REVEAL_AFTER_WRONG,
  roundScore,
  difficultyForRound,
} from "./scoring.js";

/** Shuffle a copy of an array (Fisher-Yates). `random` is injectable for demos. */
export function shuffle(list, random = Math.random) {
  const out = [...list];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/** Pick one word per round: rounds 1-3 easy, 4-7 medium, 8-10 hard, no repeats. */
export function pickRoundWords(random = Math.random) {
  const picked = [];
  for (let round = 1; round <= ROUNDS_PER_GAME; round++) {
    const pool = shuffle(wordsOfDifficulty(difficultyForRound(round)), random);
    const word = pool.find((entry) => !picked.includes(entry));
    picked.push(word);
  }
  return picked;
}

export class Game {
  constructor(random = Math.random) {
    this.random = random;
    this.phase = "menu"; // menu | playing | roundEnd | over
    this.round = 0; // 1-based while playing
    this.roundWords = [];
    this.score = 0;
    this.streak = 0;
    this.bestStreak = 0;
    this.correctCount = 0;
    this.secondsLeft = ROUND_SECONDS;
    this.attemptsLeft = MAX_ATTEMPTS;
    this.hintsUsed = 0;
    this.revealed = new Set(); // letter indexes of the answer shown so far
    this.guesses = []; // wrong guesses this round, newest last
    this.lastResult = null; // { won, points, word, why } after a round ends
  }

  get word() {
    return this.roundWords[this.round - 1] ?? null;
  }

  get answer() {
    return this.word ? this.word.w : "";
  }

  start() {
    this.roundWords = pickRoundWords(this.random);
    this.round = 1;
    this.score = 0;
    this.streak = 0;
    this.bestStreak = 0;
    this.correctCount = 0;
    this.phase = "playing";
    this.beginRound();
  }

  beginRound() {
    this.secondsLeft = ROUND_SECONDS;
    this.attemptsLeft = MAX_ATTEMPTS;
    this.hintsUsed = 0;
    this.revealed = new Set();
    this.guesses = [];
    this.lastResult = null;
    this.phase = "playing";
  }

  /** One second of the round timer. Returns true when time just ran out. */
  tick() {
    if (this.phase !== "playing") return false;
    this.secondsLeft -= 1;
    if (this.secondsLeft <= 0) {
      this.secondsLeft = 0;
      this.endRound(false, 0);
      return true;
    }
    return false;
  }

  /** Reveal one unrevealed letter position (lowest unrevealed index first is boring; pick random). */
  revealLetter() {
    const hidden = [];
    for (let i = 0; i < this.answer.length; i++) {
      if (!this.revealed.has(i)) hidden.push(i);
    }
    if (hidden.length === 0) return false;
    const pick = hidden[Math.floor(this.random() * hidden.length)];
    this.revealed.add(pick);
    return true;
  }

  /** The answer as shown on screen: revealed letters, dots for the rest. */
  pattern() {
    return [...this.answer].map((ch, i) => (this.revealed.has(i) ? ch : "·")).join(" ");
  }

  /**
   * Submit a guess. Returns an object the renderer can show:
   * { status: "correct" | "wrong" | "ignored", points? }
   */
  submitGuess(rawGuess) {
    if (this.phase !== "playing") return { status: "ignored" };
    const guess = String(rawGuess).trim().toUpperCase();
    if (guess.length === 0) return { status: "ignored" };
    if (guess === this.answer) {
      const points = roundScore({
        secondsLeft: this.secondsLeft,
        streak: this.streak + 1,
        hintsUsed: this.hintsUsed,
      });
      this.score += points;
      this.streak += 1;
      this.bestStreak = Math.max(this.bestStreak, this.streak);
      this.correctCount += 1;
      this.endRound(true, points);
      return { status: "correct", points };
    }
    this.guesses.push(guess);
    this.attemptsLeft -= 1;
    // A wrong guess earns a free letter: the game helps you back.
    for (let n = 0; n < FREE_REVEAL_AFTER_WRONG; n++) this.revealLetter();
    if (this.attemptsLeft <= 0) {
      this.endRound(false, 0);
    }
    return { status: "wrong", attemptsLeft: this.attemptsLeft };
  }

  /** Buy a hint: reveal one letter for HINT_COST points. Returns false when none left. */
  useHint() {
    if (this.phase !== "playing") return false;
    if (this.hintsUsed >= MAX_HINTS_PER_ROUND) return false;
    if (!this.revealLetter()) return false;
    this.hintsUsed += 1;
    return true;
  }

  endRound(won, points) {
    this.lastResult = { won, points, word: this.word, why: this.word ? this.word.why : "" };
    if (!won) this.streak = 0;
    this.phase = "roundEnd";
  }

  /** Move on after a round ends: next round, or the final screen. */
  next() {
    if (this.phase !== "roundEnd") return;
    if (this.round >= ROUNDS_PER_GAME) {
      this.phase = "over";
      return;
    }
    this.round += 1;
    this.beginRound();
  }

  /** Best score helpers live in main.js (localStorage); this is the game's own summary. */
  summary() {
    return {
      score: this.score,
      correct: this.correctCount,
      rounds: ROUNDS_PER_GAME,
      bestStreak: this.bestStreak,
    };
  }
}

export { WORDS, ROUND_SECONDS, ROUNDS_PER_GAME, MAX_ATTEMPTS, MAX_HINTS_PER_ROUND };
