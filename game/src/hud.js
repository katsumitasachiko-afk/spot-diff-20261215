import { GAME_STATUS } from './game-state.js';

function formatTime(seconds) {
  const whole = Math.max(0, Math.ceil(seconds));
  const minutes = Math.floor(whole / 60);
  const remainder = whole % 60;
  return `${String(minutes).padStart(2, '0')}:${String(remainder).padStart(2, '0')}`;
}

/** Own the visible status readouts, progress pips, buttons, and overlays. */
export class Hud {
  constructor(state, actions) {
    this.state = state;
    this.actions = actions;
    this.pipKey = '';
    this.overlayKind = '';
    this.elements = {
      remaining: document.querySelector('#remaining-count'),
      chapterName: document.querySelector('#chapter-name'),
      chapterStep: document.querySelector('#chapter-step'),
      sceneTitle: document.querySelector('#scene-title'),
      score: document.querySelector('#score-value'),
      streak: document.querySelector('#streak-value'),
      timer: document.querySelector('#timer-value'),
      timerFill: document.querySelector('#timer-fill'),
      timerTrack: document.querySelector('.timer-track'),
      pips: document.querySelector('#progress-pips'),
      hintButton: document.querySelector('#hint-button'),
      hintCount: document.querySelector('#hint-count'),
      pauseButton: document.querySelector('#pause-button'),
      restartButton: document.querySelector('#restart-button'),
      feedback: document.querySelector('#feedback-strip'),
      panelA: document.querySelector('#panel-status-a'),
      panelB: document.querySelector('#panel-status-b'),
      overlay: document.querySelector('#game-overlay'),
      overlayEyebrow: document.querySelector('#overlay-eyebrow'),
      overlayTitle: document.querySelector('#overlay-title'),
      overlayCopy: document.querySelector('#overlay-copy'),
      overlayStats: document.querySelector('#overlay-stats'),
      overlayButton: document.querySelector('#overlay-button')
    };

    this.elements.hintButton.addEventListener('click', () => this.actions.hint());
    this.elements.pauseButton.addEventListener('click', () => this.actions.pause());
    this.elements.restartButton.addEventListener('click', () => this.actions.restart());
    this.elements.overlayButton.addEventListener('click', () => this.actions.overlay());
  }

  updatePips(level, found) {
    const key = `${level.id}:${level.differences.length}`;
    if (key !== this.pipKey) {
      this.pipKey = key;
      this.elements.pips.replaceChildren();
      for (const difference of level.differences) {
        const pip = document.createElement('span');
        pip.className = 'progress-pip';
        pip.title = difference.hint;
        this.elements.pips.append(pip);
      }
    }
    [...this.elements.pips.children].forEach((pip, index) => {
      pip.classList.toggle('found', found.has(level.differences[index].id));
    });
  }

  overlayContent(kind, state) {
    if (kind === GAME_STATUS.LEVEL_COMPLETE) {
      return {
        eyebrow: 'CHAPTER COMPLETE',
        title: 'THE HOUSE GLOWS',
        copy: 'Every living detail is accounted for. The next glasshouse holds quieter changes.',
        button: 'ENTER THE NEXT HOUSE',
        stats: [
          ['FINDS', state.level.differences.length],
          ['SCORE', state.score],
          ['STREAK', `×${state.streak}`]
        ]
      };
    }
    if (kind === GAME_STATUS.GAME_COMPLETE) {
      return {
        eyebrow: 'ALL THREE CHAPTERS COMPLETE',
        title: 'GLASSHOUSE MASTERED',
        copy: 'From first light to late gold, every subtle change has been found and recorded.',
        button: 'BEGIN AGAIN',
        stats: [
          ['TOTAL FINDS', 27],
          ['SCORE', state.score],
          ['BEST STREAK', state.bestStreak]
        ]
      };
    }
    if (kind === GAME_STATUS.TIME_OUT) {
      return {
        eyebrow: 'THE LIGHT FADED',
        title: 'A NEW MORNING',
        copy: 'The house can wait. Restart this chapter and search with fresh eyes.',
        button: 'RESTART CHAPTER',
        stats: [
          ['FOUND', state.found.size],
          ['SCORE', state.score]
        ]
      };
    }
    return {
      eyebrow: 'THE GLASSHOUSE WAITS',
      title: 'PAUSED',
      copy: 'The clock and the hunt are still. Resume when you are ready.',
      button: 'RESUME',
      stats: [
        ['REMAINING', state.remaining],
        ['TIME', formatTime(state.timeRemaining)]
      ]
    };
  }

  updateOverlay(state) {
    const kind = state.status === GAME_STATUS.PLAYING || state.overlayReady === false ? '' : state.status;
    if (kind === this.overlayKind) return;
    this.overlayKind = kind;
    if (kind === '') {
      this.elements.overlay.hidden = true;
      return;
    }
    const content = this.overlayContent(kind, state);
    this.elements.overlayEyebrow.textContent = content.eyebrow;
    this.elements.overlayTitle.textContent = content.title;
    this.elements.overlayCopy.textContent = content.copy;
    this.elements.overlayButton.textContent = content.button;
    this.elements.overlayStats.replaceChildren();
    for (const [label, value] of content.stats) {
      const stat = document.createElement('div');
      stat.className = 'overlay-stat';
      const strong = document.createElement('strong');
      strong.textContent = String(value);
      const caption = document.createElement('span');
      caption.textContent = label;
      stat.append(strong, caption);
      this.elements.overlayStats.append(stat);
    }
    this.elements.overlay.hidden = false;
  }

  update(state) {
    const level = state.level;
    this.elements.remaining.textContent = String(state.remaining);
    this.elements.chapterName.textContent = level.chapter;
    this.elements.chapterStep.textContent = `CHAPTER ${level.chapterNumber} OF III`;
    this.elements.sceneTitle.textContent = level.scene;
    this.elements.score.textContent = String(state.score).padStart(4, '0');
    this.elements.streak.textContent = `×${state.streak}`;
    this.elements.timer.textContent = formatTime(state.timeRemaining);
    this.elements.timerFill.style.transform = `scaleX(${state.timeRatio})`;
    this.elements.timerFill.classList.toggle('danger', state.timeRatio < 0.22);
    this.elements.timerTrack.setAttribute('aria-valuenow', String(Math.round(state.timeRatio * 100)));
    this.elements.hintCount.textContent = `${state.hintsLeft} LEFT`;
    this.elements.hintButton.disabled = !state.isInteractive || state.hintsLeft <= 0;
    this.elements.pauseButton.disabled = state.frozen;
    this.elements.restartButton.disabled = state.frozen;
    this.elements.feedback.textContent = state.feedback.message;
    this.elements.feedback.className = `feedback-strip ${state.feedback.tone}`;
    this.elements.panelA.textContent = state.found.size === 0 ? 'STUDY' : `${state.found.size} FOUND`;
    this.elements.panelB.textContent = state.found.size === 0 ? 'STUDY' : `${state.found.size} FOUND`;
    this.updatePips(level, state.found);
    this.updateOverlay(state);
  }
}
