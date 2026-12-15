const REGION_DURATION = 4.2;

function quadrantFor(difference) {
  const left = difference.x < 320;
  const top = difference.y < 220;
  return {
    x: left ? 12 : 320,
    y: top ? 12 : 220,
    width: left ? 308 : 308,
    height: top ? 198 : 208
  };
}

/** Track the lifetime of a hint pulse. */
export class HintPulse {
  constructor() {
    this.targetId = null;
    this.age = 0;
  }

  sync(targetId) {
    if (targetId === this.targetId) return;
    this.targetId = targetId;
    this.age = 0;
  }

  update(deltaSeconds) {
    if (this.targetId !== null) this.age += deltaSeconds;
  }

  get active() {
    return this.targetId !== null && this.age < REGION_DURATION;
  }

  reset() {
    this.targetId = null;
    this.age = 0;
  }
}

/** Draw a broad quadrant breath and a precise ring around the hinted detail. */
export function drawHint(ctx, difference, timeSeconds) {
  if (!difference) return;
  const region = quadrantFor(difference);
  const breath = 0.5 + Math.sin(timeSeconds * 4.8) * 0.5;

  ctx.save();
  ctx.beginPath();
  ctx.roundRect(region.x, region.y, region.width, region.height, 12);
  ctx.fillStyle = `rgba(233, 183, 97, ${0.035 + breath * 0.045})`;
  ctx.fill();
  ctx.strokeStyle = `rgba(240, 202, 123, ${0.22 + breath * 0.3})`;
  ctx.lineWidth = 1.5;
  ctx.setLineDash([7, 7]);
  ctx.stroke();
  ctx.setLineDash([]);

  const ring = Math.max(19, difference.radius + 6) + breath * 4;
  ctx.beginPath();
  ctx.arc(difference.x, difference.y, ring, 0, Math.PI * 2);
  ctx.strokeStyle = `rgba(255, 218, 139, ${0.52 + breath * 0.42})`;
  ctx.lineWidth = 2.5;
  ctx.stroke();

  const labelX = region.x + 10;
  const labelY = region.y + 18;
  ctx.fillStyle = 'rgba(47, 64, 48, 0.78)';
  ctx.fillRect(labelX - 5, labelY - 11, 47, 16);
  ctx.fillStyle = '#f5d89a';
  ctx.font = 'bold 8px sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('HINT • LOOK', labelX, labelY);
  ctx.restore();
}
