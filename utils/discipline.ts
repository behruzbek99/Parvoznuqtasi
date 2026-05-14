/**
 * PARVOZ Discipline Score Logic
 * Current Score Range: 0 - 100
 */

export const SCORING_RULES = {
  POMODORO_COMPLETE: 2,
  SHORT_BREAK_COMPLETE: 0.5,
  LONG_BREAK_COMPLETE: 1,
  JOURNAL_COMPLETE: 3,
  SESSION_INTERRUPTED: -1,
  STREAK_BONUS: 0.5, // per day of streak
};

export function calculateDisciplineDelta(action: keyof typeof SCORING_RULES, currentStreak = 0) {
  let delta = SCORING_RULES[action];
  
  // Add streak bonus for positive actions
  if (delta > 0) {
    delta += currentStreak * SCORING_RULES.STREAK_BONUS;
  }
  
  return delta;
}

export function clampScore(score: number): number {
  return Math.min(100, Math.max(0, score));
}

export function getRank(score: number): string {
  if (score >= 90) return "MASTER";
  if (score >= 75) return "ELITE";
  if (score >= 50) return "DISCIPLINED";
  if (score >= 25) return "LEARNER";
  return "NOVICE";
}
