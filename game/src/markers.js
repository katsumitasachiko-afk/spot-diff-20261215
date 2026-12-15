function seededValue(seed) {
  const value = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return value - Math.floor(value);
}

/** A short deterministic particle burst used when a difference is found. */
export class ParticleBurst {
  constructor() {
    this.particles = [];
    this.age = 0;
  }

  burst(x, y, colour = '#d8efb9') {
    this.particles = [];
    for (let index = 0; index < 18; index += 1) {
      const angle = (index / 18) * Math.PI * 2 + seededValue(x + y + index) * 0.25;
      const speed = 32 + seededValue(index * 4.7 + x) * 64;
      this.particles.push({
        x,
        y,
        velocityX: Math.cos(angle) * speed,
        velocityY: Math.sin(angle) * speed,
        size: 1.5 + seededValue(index * 8.1 + y) * 2.4,
        life: 0.58 + seededValue(index * 2.3) * 0.34,
        colour
      });
    }
    this.age = 0;
  }

  update(deltaSeconds) {
    this.age += deltaSeconds;
    for (const particle of this.particles) {
      particle.x += particle.velocityX * deltaSeconds;
      particle.y += particle.velocityY * deltaSeconds;
      particle.velocityY += 26 * deltaSeconds;
      particle.velocityX *= 0.985;
      particle.life -= deltaSeconds;
    }
    this.particles = this.particles.filter((particle) => particle.life > 0);
  }

  draw(ctx) {
    for (const particle of this.particles) {
      ctx.globalAlpha = Math.max(0, Math.min(1, particle.life * 2));
      ctx.fillStyle = particle.colour;
      ctx.beginPath();
      ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }
}

/** Draw mirrored found markers for one panel. */
export function drawFoundMarkers(ctx, differences, found, timeSeconds) {
  for (const difference of differences) {
    if (!found.has(difference.id)) continue;
    const radius = Math.max(21, difference.radius + 8);
    const pulse = 1 + Math.sin(timeSeconds * 4.4 + difference.x) * 0.045;

    ctx.save();
    ctx.translate(difference.x, difference.y);
    ctx.scale(pulse, pulse);

    ctx.shadowColor = 'rgba(181, 239, 164, 0.78)';
    ctx.shadowBlur = 13;
    ctx.beginPath();
    ctx.arc(0, 0, radius, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(205, 245, 185, 0.96)';
    ctx.lineWidth = 3.2;
    ctx.stroke();

    ctx.shadowBlur = 0;
    ctx.beginPath();
    ctx.arc(0, 0, radius - 5, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(29, 87, 63, 0.18)';
    ctx.fill();

    ctx.strokeStyle = '#e7f8d9';
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(-7, 0);
    ctx.lineTo(-2, 5.5);
    ctx.lineTo(8, -6);
    ctx.stroke();

    ctx.fillStyle = '#e9bd68';
    ctx.beginPath();
    ctx.arc(radius - 1, -radius + 1, 3.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

/** Draw the shared keyboard crosshair in both views. */
export function drawCrosshair(ctx, x, y, visible) {
  if (!visible) return;
  ctx.save();
  ctx.translate(x, y);
  ctx.strokeStyle = 'rgba(255, 238, 194, 0.84)';
  ctx.lineWidth = 1.5;
  ctx.shadowColor = 'rgba(10, 27, 24, 0.8)';
  ctx.shadowBlur = 3;
  ctx.beginPath();
  ctx.arc(0, 0, 12, 0, Math.PI * 2);
  ctx.stroke();
  for (let index = 0; index < 4; index += 1) {
    const angle = (index / 4) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(Math.cos(angle) * 15, Math.sin(angle) * 15);
    ctx.lineTo(Math.cos(angle) * 21, Math.sin(angle) * 21);
    ctx.stroke();
  }
  ctx.restore();
}
