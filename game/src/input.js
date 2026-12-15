const KEY_COMMANDS = new Map([
  ['ArrowLeft', 'left'],
  ['ArrowRight', 'right'],
  ['ArrowUp', 'up'],
  ['ArrowDown', 'down'],
  ['Enter', 'mark'],
  [' ', 'mark'],
  ['h', 'hint'],
  ['H', 'hint'],
  ['r', 'restart'],
  ['R', 'restart'],
  ['p', 'pause'],
  ['P', 'pause'],
  ['Escape', 'pause'],
  ['1', 'level-1'],
  ['2', 'level-2'],
  ['3', 'level-3']
]);

/** Connect pointer and keyboard controls to small named game commands. */
export class InputController {
  constructor(canvases, actions) {
    this.canvases = canvases;
    this.actions = actions;
    this.keydown = (event) => this.handleKeydown(event);
    this.pointerHandlers = canvases.map((canvas, index) => {
      const handler = (event) => this.handlePointer(event, index);
      canvas.addEventListener('pointerdown', handler);
      canvas.tabIndex = 0;
      return { canvas, handler };
    });
    document.addEventListener('keydown', this.keydown);
  }

  handlePointer(event, index) {
    event.preventDefault();
    const canvas = this.canvases[index];
    const bounds = canvas.getBoundingClientRect();
    const x = ((event.clientX - bounds.left) / bounds.width) * canvas.width;
    const y = ((event.clientY - bounds.top) / bounds.height) * canvas.height;
    canvas.focus({ preventScroll: true });
    this.actions.canvasClick(index, x, y);
  }

  handleKeydown(event) {
    const command = KEY_COMMANDS.get(event.key);
    if (command === undefined) return;
    const tagName = event.target?.tagName?.toLowerCase();
    if (tagName === 'input' || tagName === 'textarea' || tagName === 'select') return;
    event.preventDefault();
    this.actions.command(command);
  }

  destroy() {
    document.removeEventListener('keydown', this.keydown);
    for (const { canvas, handler } of this.pointerHandlers) {
      canvas.removeEventListener('pointerdown', handler);
    }
  }
}
