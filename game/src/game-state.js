import { LEVELS, levelAt } from './difference-sets.js';

export const GAME_STATUS = Object.freeze({
  PLAYING: 'playing',
  PAUSED: 'paused',
  LEVEL_COMPLETE: 'level-complete',
  GAME_COMPLETE: 'game-complete',
  TIME_OUT: 'time-out'
});

export class GameState {
  constructor() {
    this.levelIndex = 0;
    this.score = 0;
    this.levelStartScore = 0;
    this.streak = 0;
    this.bestStreak = 0;
    this.found = new Set();
    this.hintsLeft = LEVELS[0].hints;
    this.timeRemaining = LEVELS[0].duration;
    this.totalTime = LEVELS[0].duration;
    this.status = GAME_STATUS.PLAYING;
    this.frozen = false;
    this.shotMode = null;
    this.crosshair = { x: 320, y: 220 };
    this.activeHintId = null;
    this.feedback = { message: 'Find the quiet changes.', tone: 'neutral' };
    this.overlayReady = true;
    this.totalFinds = 0;
  }

  get level() {
    return levelAt(this.levelIndex);
  }

  get differences() {
    return this.level.differences;
  }

  get remaining() {
    return this.differences.length - this.found.size;
  }

  get progress() {
    return this.differences.length === 0 ? 0 : this.found.size / this.differences.length;
  }

  get timeRatio() {
    return Math.max(0, Math.min(1, this.timeRemaining / this.totalTime));
  }

  get isInteractive() {
    return this.status === GAME_STATUS.PLAYING && !this.frozen;
  }

  /** Begin a chapter, optionally preserving the score accumulated in earlier chapters. */
  startLevel(index, { preserveScore = true } = {}) {
    this.levelIndex = Math.max(0, Math.min(LEVELS.length - 1, index));
    if (!preserveScore) this.score = 0;
    this.levelStartScore = this.score;
    this.streak = 0;
    this.found.clear();
    this.timeRemaining = this.level.duration;
    this.totalTime = this.level.duration;
    this.hintsLeft = this.level.hints;
    this.status = GAME_STATUS.PLAYING;
    this.activeHintId = null;
    this.crosshair = { x: 320, y: 220 };
    this.feedback = { message: 'Find the quiet changes.', tone: 'neutral' };
    this.overlayReady = true;
  }

  /** Restart only the current chapter, returning its score to its opening value. */
  restartLevel() {
    const frozen = this.frozen;
    const shotMode = this.shotMode;
    const openingScore = this.levelStartScore;
    this.startLevel(this.levelIndex, { preserveScore: true });
    this.score = openingScore;
    this.frozen = frozen;
    this.shotMode = shotMode;
    this.feedback = { message: 'The chapter is reset. Look again.', tone: 'neutral' };
  }

  /** Move directly to a numbered chapter during normal play. */
  selectLevel(index) {
    if (this.frozen) return false;
    this.startLevel(index, { preserveScore: true });
    return true;
  }

  /** The unfound difference nearest a scene click, if the click is fair enough. */
  differenceAt(x, y) {
    let nearest = null;
    let nearestDistance = Infinity;
    for (const difference of this.differences) {
      if (this.found.has(difference.id)) continue;
      const distance = Math.hypot(difference.x - x, difference.y - y);
      const tolerance = Math.max(23, difference.radius * 0.92);
      if (distance <= tolerance && distance < nearestDistance) {
        nearest = difference;
        nearestDistance = distance;
      }
    }
    return nearest;
  }

  /** Record a fair find and award time- and streak-sensitive points. */
  registerFind(difference) {
    if (!this.isInteractive || this.found.has(difference.id)) return null;
    this.found.add(difference.id);
    this.totalFinds += 1;
    this.streak += 1;
    this.bestStreak = Math.max(this.bestStreak, this.streak);
    const timeBonus = Math.round(this.timeRemaining * 1.5);
    const streakBonus = Math.max(0, this.streak - 1) * 35;
    const points = 120 + (this.levelIndex + 1) * 30 + timeBonus + streakBonus;
    this.score += points;
    this.activeHintId = null;
    this.feedback = { message: `${difference.hint}  +${points}`, tone: 'good' };

    if (this.remaining === 0) {
      this.status = this.levelIndex === LEVELS.length - 1 ? GAME_STATUS.GAME_COMPLETE : GAME_STATUS.LEVEL_COMPLETE;
      this.overlayReady = false;
    }
    return { points, complete: this.remaining === 0 };
  }

  /** Penalise a click that did not land on a fair difference. */
  registerWrong() {
    if (!this.isInteractive) return null;
    this.timeRemaining = Math.max(0, this.timeRemaining - 5);
    this.score = Math.max(0, this.score - 30);
    this.streak = 0;
    this.feedback = { message: 'Not that detail — five seconds lost.', tone: 'bad' };
    if (this.timeRemaining === 0) this.status = GAME_STATUS.TIME_OUT;
    return { penaltySeconds: 5 };
  }

  /** Spend a hint and select a genuinely unfound detail. */
  useHint() {
    if (!this.isInteractive || this.hintsLeft <= 0) return null;
    const difference = this.differences.find((candidate) => !this.found.has(candidate.id));
    if (difference === null) return null;
    this.hintsLeft -= 1;
    this.timeRemaining = Math.max(0, this.timeRemaining - 8);
    this.score = Math.max(0, this.score - 100);
    this.streak = 0;
    this.activeHintId = difference.id;
    this.feedback = { message: 'A glint marks one quiet detail. Eight seconds lost.', tone: 'neutral' };
    if (this.timeRemaining === 0) this.status = GAME_STATUS.TIME_OUT;
    return difference;
  }

  /** Move the shared keyboard crosshair by a fixed number of scene pixels. */
  moveCrosshair(deltaX, deltaY) {
    this.crosshair.x = Math.max(8, Math.min(632, this.crosshair.x + deltaX));
    this.crosshair.y = Math.max(8, Math.min(432, this.crosshair.y + deltaY));
  }

  /** Toggle pause during normal play. */
  togglePause() {
    if (this.frozen) return false;
    if (this.status === GAME_STATUS.PLAYING) {
      this.status = GAME_STATUS.PAUSED;
      return true;
    }
    if (this.status === GAME_STATUS.PAUSED) {
      this.status = GAME_STATUS.PLAYING;
      return true;
    }
    return false;
  }

  /** Advance one chapter after its completion overlay. */
  advanceLevel() {
    if (this.levelIndex >= LEVELS.length - 1) {
      this.status = GAME_STATUS.GAME_COMPLETE;
      return false;
    }
    this.startLevel(this.levelIndex + 1, { preserveScore: true });
    return true;
  }

  /** Subtract elapsed wall time while the clock is live. */
  tick(deltaSeconds) {
    if (!this.isInteractive) return;
    this.timeRemaining = Math.max(0, this.timeRemaining - deltaSeconds);
    if (this.timeRemaining === 0) {
      this.status = GAME_STATUS.TIME_OUT;
      this.feedback = { message: 'The light has gone. Restart and look anew.', tone: 'bad' };
    }
  }

  /** Configure a deterministic, frozen presentation state for a screenshot. */
  applyShotMode(mode) {
    if (!['cover', 'hint', 'level3', 'win'].includes(mode)) return;
    this.shotMode = mode;
    this.frozen = true;

    if (mode === 'cover') {
      this.startLevel(1, { preserveScore: false });
      this.score = 3860;
      this.streak = 4;
      this.bestStreak = 4;
      this.timeRemaining = 73;
      for (const difference of this.differences.slice(0, 4)) this.found.add(difference.id);
      this.feedback = { message: 'Four changes found. Five quiet details remain.', tone: 'good' };
      return;
    }

    if (mode === 'hint') {
      this.startLevel(1, { preserveScore: false });
      this.score = 2210;
      this.streak = 2;
      this.timeRemaining = 84;
      for (const difference of this.differences.slice(0, 2)) this.found.add(difference.id);
      const hinted = this.differences[2];
      this.activeHintId = hinted.id;
      this.feedback = { message: hinted.hint, tone: 'neutral' };
      return;
    }

    if (mode === 'level3') {
      this.startLevel(2, { preserveScore: false });
      this.score = 6940;
      this.streak = 10;
      this.bestStreak = 10;
      this.timeRemaining = 108;
      for (const difference of this.differences.slice(0, 10)) this.found.add(difference.id);
      this.feedback = { message: 'Ten finds in the final glasshouse. One remains.', tone: 'good' };
      return;
    }

    this.startLevel(2, { preserveScore: false });
    this.score = 11840;
    this.streak = 11;
    this.bestStreak = 11;
    this.timeRemaining = 91;
    for (const difference of this.differences) this.found.add(difference.id);
    this.totalFinds = 27;
    this.status = GAME_STATUS.GAME_COMPLETE;
    this.feedback = { message: 'All three glasshouses are catalogued.', tone: 'good' };
  }
}
