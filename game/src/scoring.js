// Scoring rules for DOUBLE DUTY — pure functions, no DOM, no state.
// A round is won by typing the one word that fits both clues before the
// timer runs out. Score rewards speed, streaks, and playing without hints.

export const ROUND_SECONDS = 30; // one round's time limit
export const ROUNDS_PER_GAME = 10; // rounds in a full game
export const MAX_ATTEMPTS = 3; // wrong guesses allowed per round
export const BASE_POINTS = 100; // points for any correct answer
export const TIME_BONUS_PER_SECOND = 2; // bonus per second left on the clock
export const HINT_COST = 25; // points a hint (reveal a letter) costs
export const MAX_HINTS_PER_ROUND = 2;
export const FREE_REVEAL_AFTER_WRONG = 1; // letters revealed free after a wrong guess
export const MIN_ROUND_POINTS = 10; // a correct answer never scores below this

/** Streak multiplier: 3+ in a row pays 1.5x, 5+ pays 2x. */
export function streakMultiplier(streak) {
  if (streak >= 5) return 2;
  if (streak >= 3) return 1.5;
  return 1;
}

/**
 * Points for a correct answer.
 * @param {object} p
 * @param {number} p.secondsLeft - seconds left when answered (0..30)
 * @param {number} p.streak - current streak including this round (1-based)
 * @param {number} p.hintsUsed - hints bought this round
 */
export function roundScore({ secondsLeft, streak, hintsUsed }) {
  const raw = (BASE_POINTS + TIME_BONUS_PER_SECOND * Math.max(0, secondsLeft)) * streakMultiplier(streak);
  const net = Math.round(raw) - HINT_COST * hintsUsed;
  return Math.max(MIN_ROUND_POINTS, net);
}

/** Difficulty of a round number (1-based): 1-3 easy, 4-7 medium, 8-10 hard. */
export function difficultyForRound(roundNumber) {
  if (roundNumber <= 3) return 1;
  if (roundNumber <= 7) return 2;
  return 3;
}

/** Human name for a difficulty level. */
export function difficultyName(d) {
  return d === 1 ? "Easy" : d === 2 ? "Medium" : "Hard";
}
