import { AudioSynth } from './audio-synth.js';
import { differenceById } from './difference-sets.js';
import { GAME_STATUS, GameState } from './game-state.js';
import { HintPulse, drawHint } from './hint.js';
import { Hud } from './hud.js';
import { InputController } from './input.js';
import { drawCrosshair, drawFoundMarkers, ParticleBurst } from './markers.js';
import { paintScene } from './scene-painter.js';

const state = new GameState();
const shotMode = new URLSearchParams(window.location.search).get('shot');
if (shotMode !== null) state.applyShotMode(shotMode);

const canvases = [document.querySelector('#scene-a'), document.querySelector('#scene-b')];
const contexts = canvases.map((canvas) => canvas.getContext('2d'));
const audio = new AudioSynth();
const hintPulse = new HintPulse();
hintPulse.sync(state.activeHintId);
const particleBursts = [new ParticleBurst(), new ParticleBurst()];
const appShell = document.querySelector('#app-shell');
let keyboardCursorVisible = false;
let lastFrame = performance.now();

function shakePanels() {
  appShell.classList.remove('shake');
  void appShell.offsetWidth;
  appShell.classList.add('shake');
  window.setTimeout(() => appShell.classList.remove('shake'), 320);
}

function markDifference(x, y) {
  if (!state.isInteractive) return;
  state.crosshair = { x, y };
  const difference = state.differenceAt(x, y);
  if (difference === null) {
    state.registerWrong();
    audio.playWrong();
    shakePanels();
    return;
  }

  const result = state.registerFind(difference);
  if (result === null) return;
  for (const burst of particleBursts) burst.burst(difference.x, difference.y);
  hintPulse.reset();
  audio.playFind(state.streak);
  if (result.complete) {
    if (state.status === GAME_STATUS.GAME_COMPLETE) audio.playFinish();
    else audio.playChapter();
    window.setTimeout(() => {
      state.overlayReady = true;
    }, 650);
  }
}

function useHint() {
  if (!state.isInteractive) return;
  const difference = state.useHint();
  if (difference === null) return;
  hintPulse.sync(difference.id);
  audio.playHint();
}

function restartChapter() {
  if (state.frozen) return;
  state.restartLevel();
  hintPulse.reset();
  particleBursts.forEach((burst) => burst.burst(0, 0));
  particleBursts.forEach((burst) => { burst.particles = []; });
}

function togglePause() {
  if (state.frozen) return;
  state.togglePause();
}

function selectChapter(index) {
  if (state.frozen) return;
  state.selectLevel(index);
  hintPulse.reset();
  particleBursts.forEach((burst) => { burst.particles = []; });
}

function overlayAction() {
  if (state.status === GAME_STATUS.LEVEL_COMPLETE) {
    state.advanceLevel();
    hintPulse.reset();
    return;
  }
  if (state.status === GAME_STATUS.GAME_COMPLETE) {
    state.startLevel(0, { preserveScore: false });
    hintPulse.reset();
    particleBursts.forEach((burst) => { burst.particles = []; });
    return;
  }
  if (state.status === GAME_STATUS.TIME_OUT) {
    state.restartLevel();
    hintPulse.reset();
    return;
  }
  if (state.status === GAME_STATUS.PAUSED) state.togglePause();
}

const hud = new Hud(state, {
  hint: useHint,
  pause: togglePause,
  restart: restartChapter,
  overlay: overlayAction
});

const input = new InputController(canvases, {
  canvasClick: (_panelIndex, x, y) => {
    audio.unlock();
    markDifference(x, y);
  },
  command: (command) => {
    audio.unlock();
    if (command === 'left') {
      state.moveCrosshair(-22, 0);
      keyboardCursorVisible = true;
    } else if (command === 'right') {
      state.moveCrosshair(22, 0);
      keyboardCursorVisible = true;
    } else if (command === 'up') {
      state.moveCrosshair(0, -22);
      keyboardCursorVisible = true;
    } else if (command === 'down') {
      state.moveCrosshair(0, 22);
      keyboardCursorVisible = true;
    } else if (command === 'mark') {
      if (state.status === GAME_STATUS.PLAYING) {
        markDifference(state.crosshair.x, state.crosshair.y);
      } else {
        overlayAction();
      }
    } else if (command === 'hint') {
      useHint();
    } else if (command === 'restart') {
      restartChapter();
    } else if (command === 'pause') {
      togglePause();
    } else if (command === 'level-1') {
      selectChapter(0);
    } else if (command === 'level-2') {
      selectChapter(1);
    } else if (command === 'level-3') {
      selectChapter(2);
    }
  }
});

function drawPanel(index, elapsedSeconds) {
  const context = contexts[index];
  paintScene(context, state.level, index);
  drawFoundMarkers(context, state.differences, state.found, elapsedSeconds);
  particleBursts[index].draw(context);
  const hintedDifference = differenceById(state.level, hintPulse.targetId);
  if (hintPulse.active && hintedDifference !== null) {
    drawHint(context, hintedDifference, elapsedSeconds);
  }
  drawCrosshair(context, state.crosshair.x, state.crosshair.y, keyboardCursorVisible && state.isInteractive);
}

function render(elapsedSeconds) {
  drawPanel(0, elapsedSeconds);
  drawPanel(1, elapsedSeconds);
  hud.update(state);
}

function frame(now) {
  const deltaSeconds = Math.min(0.05, Math.max(0, (now - lastFrame) / 1000));
  lastFrame = now;
  state.tick(deltaSeconds);
  hintPulse.update(deltaSeconds);
  for (const burst of particleBursts) burst.update(deltaSeconds);
  render(now / 1000);
  requestAnimationFrame(frame);
}

render(performance.now() / 1000);
requestAnimationFrame(frame);
document.documentElement.dataset.gameReady = 'true';
