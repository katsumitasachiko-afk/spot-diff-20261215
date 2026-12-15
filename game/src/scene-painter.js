export const SCENE_WIDTH = 640;
export const SCENE_HEIGHT = 440;

const TAU = Math.PI * 2;

function changeFor(level, target, variant) {
  if (variant !== 1) return null;
  return level.differences.find((difference) => difference.target === target) ?? null;
}

function withAlpha(hex, alpha) {
  const value = hex.replace('#', '');
  const number = Number.parseInt(value, 16);
  const red = (number >> 16) & 255;
  const green = (number >> 8) & 255;
  const blue = number & 255;
  return `rgba(${red}, ${green}, ${blue}, ${alpha})`;
}

function roundedRect(ctx, x, y, width, height, radius, fill, stroke = null, lineWidth = 1) {
  ctx.beginPath();
  ctx.roundRect(x, y, width, height, radius);
  if (fill !== null) {
    ctx.fillStyle = fill;
    ctx.fill();
  }
  if (stroke !== null) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = lineWidth;
    ctx.stroke();
  }
}

function ellipse(ctx, x, y, radiusX, radiusY, fill, rotation = 0) {
  ctx.beginPath();
  ctx.ellipse(x, y, radiusX, radiusY, rotation, 0, TAU);
  ctx.fillStyle = fill;
  ctx.fill();
}

function line(ctx, x1, y1, x2, y2, colour, width = 1) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.strokeStyle = colour;
  ctx.lineWidth = width;
  ctx.stroke();
}

function drawGlasshouseFrame(ctx, level) {
  const frame = withAlpha('#173d38', 0.56);
  const paleFrame = withAlpha('#dce5ca', 0.2);

  ctx.save();
  ctx.strokeStyle = frame;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(0, 126);
  ctx.quadraticCurveTo(320, -36, 640, 126);
  ctx.stroke();

  ctx.lineWidth = 2;
  for (let x = 45; x <= 595; x += 55) {
    const roofY = 88 - Math.sin((x / 640) * Math.PI) * 74;
    line(ctx, x, Math.max(8, roofY), x, 306, frame, 2);
  }

  for (const radius of [0.78, 0.58, 0.38, 0.18]) {
    ctx.beginPath();
    ctx.moveTo(0, 126);
    ctx.quadraticCurveTo(320, -36 + (1 - radius) * 130, 640, 126);
    ctx.strokeStyle = paleFrame;
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }

  line(ctx, 0, 126, 640, 126, frame, 4);
  line(ctx, 0, 304, 640, 304, frame, 5);
  line(ctx, 0, 298, 640, 298, paleFrame, 1);

  const reflection = ctx.createLinearGradient(40, 0, 250, 300);
  reflection.addColorStop(0, 'rgba(255,255,255,0.12)');
  reflection.addColorStop(0.42, 'rgba(255,255,255,0.025)');
  reflection.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = reflection;
  ctx.beginPath();
  ctx.moveTo(25, 76);
  ctx.lineTo(112, 21);
  ctx.lineTo(245, 298);
  ctx.lineTo(150, 298);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  ctx.fillStyle = withAlpha(level.palette.accent, 0.45);
  ctx.fillRect(0, 302, 640, 4);
}

function drawOutside(ctx, level) {
  const sky = ctx.createLinearGradient(0, 0, 0, 305);
  sky.addColorStop(0, level.palette.skyTop);
  sky.addColorStop(0.68, level.palette.skyBottom);
  sky.addColorStop(1, '#d7d8b3');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 640, 306);

  ctx.save();
  ctx.shadowColor = withAlpha(level.palette.sun, 0.72);
  ctx.shadowBlur = 26;
  ellipse(ctx, 474, 78, 31, 31, level.palette.sun);
  ctx.restore();

  ctx.fillStyle = level.palette.hillFar;
  ctx.beginPath();
  ctx.moveTo(0, 206);
  ctx.quadraticCurveTo(88, 143, 173, 191);
  ctx.quadraticCurveTo(273, 110, 382, 185);
  ctx.quadraticCurveTo(505, 130, 640, 190);
  ctx.lineTo(640, 306);
  ctx.lineTo(0, 306);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = level.palette.hillNear;
  ctx.beginPath();
  ctx.moveTo(0, 245);
  ctx.quadraticCurveTo(115, 195, 229, 244);
  ctx.quadraticCurveTo(355, 175, 468, 236);
  ctx.quadraticCurveTo(554, 196, 640, 230);
  ctx.lineTo(640, 306);
  ctx.lineTo(0, 306);
  ctx.closePath();
  ctx.fill();

  const tree = (x, y, scale) => {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);
    ellipse(ctx, 0, 0, 27, 47, withAlpha('#355f50', 0.55));
    ellipse(ctx, -14, 10, 20, 30, withAlpha('#426f59', 0.58));
    ellipse(ctx, 16, 8, 22, 34, withAlpha('#4b775e', 0.52));
    ctx.restore();
  };
  tree(58, 219, 1.1);
  tree(124, 228, 0.75);
  tree(571, 218, 1.05);
  tree(617, 235, 0.68);

  const beam = ctx.createLinearGradient(420, 60, 280, 305);
  beam.addColorStop(0, level.palette.beam);
  beam.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = beam;
  ctx.beginPath();
  ctx.moveTo(454, 54);
  ctx.lineTo(495, 54);
  ctx.lineTo(350, 305);
  ctx.lineTo(182, 305);
  ctx.closePath();
  ctx.fill();
}

function drawFloor(ctx, level) {
  const floor = ctx.createLinearGradient(0, 300, 0, 440);
  floor.addColorStop(0, level.palette.floorShade);
  floor.addColorStop(0.2, level.palette.floor);
  floor.addColorStop(1, '#66594f');
  ctx.fillStyle = floor;
  ctx.fillRect(0, 302, 640, 138);

  ctx.save();
  ctx.strokeStyle = 'rgba(41, 48, 43, 0.34)';
  ctx.lineWidth = 1.5;
  for (let x = -240; x <= 840; x += 72) {
    ctx.beginPath();
    ctx.moveTo(320 + (x - 320) * 0.25, 302);
    ctx.lineTo(x, 440);
    ctx.stroke();
  }
  for (const y of [315, 333, 359, 394, 437]) {
    line(ctx, 0, y, 640, y, 'rgba(41, 48, 43, 0.27)', 1.3);
  }
  ctx.restore();

  const patternChange = changeFor(level, 'floorPattern', 1);
  const pattern = patternChange?.value ?? 'dot';
  roundedRect(ctx, 404, 366, 44, 36, 3, 'rgba(221, 190, 137, 0.28)', 'rgba(57, 65, 55, 0.25)', 1);
  if (pattern === 'stripe') {
    for (let offset = 7; offset < 38; offset += 8) {
      line(ctx, 409, 368 + offset, 443, 360 + offset, 'rgba(70, 71, 55, 0.72)', 2);
    }
  } else {
    ellipse(ctx, 426, 384, 5, 5, 'rgba(70, 71, 55, 0.72)');
    ellipse(ctx, 426, 384, 2, 2, 'rgba(236, 211, 161, 0.7)');
  }
}

function drawShelves(ctx) {
  ctx.fillStyle = '#5a4739';
  roundedRect(ctx, 20, 178, 178, 8, 2, '#6a5140');
  roundedRect(ctx, 20, 248, 178, 8, 2, '#6a5140');
  roundedRect(ctx, 20, 320, 178, 9, 2, '#6a5140');
  line(ctx, 28, 180, 28, 405, '#46392f', 7);
  line(ctx, 190, 180, 190, 405, '#46392f', 7);

  ctx.fillStyle = '#4e4137';
  roundedRect(ctx, 470, 282, 160, 10, 2, '#68503d');
  line(ctx, 481, 290, 481, 405, '#45392f', 7);
  line(ctx, 619, 290, 619, 405, '#45392f', 7);
  roundedRect(ctx, 208, 270, 253, 9, 2, '#68503d');
  line(ctx, 219, 279, 219, 374, '#45392f', 7);
  line(ctx, 449, 279, 449, 374, '#45392f', 7);
}

function drawPot(ctx, x, baseY, scale, colour = '#b86f4f', rimColour = '#d08a62') {
  ctx.save();
  ctx.translate(x, baseY);
  ctx.scale(scale, scale);
  ctx.beginPath();
  ctx.moveTo(-19, -31);
  ctx.quadraticCurveTo(-15, -5, -10, 0);
  ctx.lineTo(10, 0);
  ctx.quadraticCurveTo(15, -5, 19, -31);
  ctx.closePath();
  ctx.fillStyle = colour;
  ctx.fill();
  ctx.strokeStyle = withAlpha('#3e3029', 0.34);
  ctx.lineWidth = 1.2;
  ctx.stroke();
  roundedRect(ctx, -22, -36, 44, 8, 2, rimColour);
  line(ctx, -12, -24, -9, -4, withAlpha('#efb080', 0.32), 2);
  ctx.restore();
}

function drawBook(ctx, x, baseY, colour, height = 34) {
  ctx.save();
  ctx.translate(x, baseY);
  ctx.fillStyle = colour;
  roundedRect(ctx, -8, -height, 16, height, 2, colour);
  roundedRect(ctx, -5, -height + 3, 10, 4, 1, 'rgba(255,255,255,0.35)');
  line(ctx, -7, -height + 11, 7, -height + 11, 'rgba(255,255,255,0.25)', 1);
  ctx.restore();
}

function drawJar(ctx, x, baseY, colour) {
  ctx.save();
  ctx.translate(x, baseY);
  roundedRect(ctx, -9, -24, 18, 24, 3, withAlpha(colour, 0.8), 'rgba(245,244,216,0.46)', 1);
  roundedRect(ctx, -11, -29, 22, 6, 2, '#8b6745');
  ctx.fillStyle = 'rgba(255,255,255,0.22)';
  ctx.fillRect(-5, -19, 3, 13);
  ctx.restore();
}

function drawSeedPacket(ctx, x, baseY, word) {
  ctx.save();
  ctx.translate(x, baseY);
  ctx.rotate(-0.08);
  roundedRect(ctx, -12, -29, 24, 29, 2, '#d8c99e', 'rgba(71,69,51,0.5)', 1);
  ellipse(ctx, 0, -18, 5, 5, '#6f8954');
  ctx.fillStyle = '#405642';
  ctx.font = 'bold 7px Georgia';
  ctx.textAlign = 'center';
  ctx.fillText(word, 0, -4);
  ctx.restore();
}

function drawBirdStatue(ctx, x, y, direction) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(direction, 1);
  ellipse(ctx, 0, 0, 10, 7, '#d8c99f');
  ellipse(ctx, 7, -4, 5, 5, '#e3d5aa');
  ctx.beginPath();
  ctx.moveTo(10, -4);
  ctx.lineTo(16, -2);
  ctx.lineTo(10, 0);
  ctx.closePath();
  ctx.fillStyle = '#c18b4c';
  ctx.fill();
  ellipse(ctx, 8, -5, 1.2, 1.2, '#263a34');
  ctx.beginPath();
  ctx.moveTo(-8, 0);
  ctx.lineTo(-15, -6);
  ctx.lineTo(-13, 2);
  ctx.closePath();
  ctx.fillStyle = '#d8c99f';
  ctx.fill();
  line(ctx, -2, 6, -4, 11, '#b49561', 2);
  line(ctx, 3, 6, 4, 11, '#b49561', 2);
  ctx.restore();
}

function drawHangingFern(ctx, level, variant) {
  const colourChange = changeFor(level, 'fernColour', variant);
  const countChange = changeFor(level, 'fernLeafCount', variant);
  const leafColour = colourChange?.value ?? '#4f8159';
  const leafCount = countChange?.value ?? 9;

  line(ctx, 67, 0, 91, 37, 'rgba(46,54,43,0.72)', 2);
  line(ctx, 119, 0, 97, 37, 'rgba(46,54,43,0.72)', 2);
  ctx.fillStyle = '#7a4e38';
  ctx.beginPath();
  ctx.moveTo(75, 33);
  ctx.lineTo(115, 33);
  ctx.lineTo(108, 50);
  ctx.lineTo(82, 50);
  ctx.closePath();
  ctx.fill();
  line(ctx, 76, 38, 114, 38, '#bd7651', 3);

  for (let index = 0; index < leafCount; index += 1) {
    const spread = (index - (leafCount - 1) / 2) * 7.2;
    const length = 55 + (index % 3) * 9;
    ctx.save();
    ctx.translate(95 + spread * 0.34, 45);
    ctx.rotate(spread * 0.012);
    ctx.strokeStyle = leafColour;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(spread * 0.34, length * 0.55, spread * 0.55, length);
    ctx.stroke();
    for (let leaflet = 1; leaflet <= 5; leaflet += 1) {
      const t = leaflet / 6;
      const px = spread * 0.34 * (1 - (1 - t) * (1 - t));
      const py = length * t;
      const size = 5.5 * (1 - t * 0.4);
      ellipse(ctx, px - size * 0.55, py, size, 2.7, leafColour, -0.45);
      ellipse(ctx, px + size * 0.55, py, size, 2.7, leafColour, 0.45);
    }
    ctx.restore();
  }
}

function drawHangingBasket(ctx, level, variant) {
  const shift = changeFor(level, 'hangingBasketShift', variant);
  const y = 45 + (shift?.value?.y ?? 0);
  line(ctx, 487, 0, 508, y - 4, 'rgba(48,54,44,0.7)', 2);
  line(ctx, 553, 0, 532, y - 4, 'rgba(48,54,44,0.7)', 2);
  ctx.fillStyle = '#a86643';
  ctx.beginPath();
  ctx.moveTo(497, y - 5);
  ctx.lineTo(543, y - 5);
  ctx.lineTo(535, y + 18);
  ctx.lineTo(505, y + 18);
  ctx.closePath();
  ctx.fill();
  line(ctx, 499, y + 2, 541, y + 2, '#d28a59', 3);

  const greens = ['#527e57', '#6f9b5c', '#3f7053'];
  for (let index = 0; index < 7; index += 1) {
    const startX = 501 + index * 6;
    ctx.strokeStyle = greens[index % greens.length];
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(startX, y + 7);
    ctx.quadraticCurveTo(startX - 8 + index, y + 28, startX - 3 + index * 1.5, y + 49);
    ctx.stroke();
    ellipse(ctx, startX - 3 + index * 1.4, y + 45 + (index % 2) * 4, 4, 7, greens[index % greens.length], (index - 3) * 0.13);
  }
}

function drawSign(ctx, level, variant) {
  const change = changeFor(level, 'mistSign', variant);
  const text = change?.value ?? 'MIST 72%';
  line(ctx, 280, 0, 280, 88, 'rgba(40,48,41,0.7)', 1.5);
  line(ctx, 312, 0, 312, 88, 'rgba(40,48,41,0.7)', 1.5);
  roundedRect(ctx, 257, 88, 78, 46, 4, '#d7c69a', '#725a3d', 2);
  roundedRect(ctx, 263, 94, 66, 34, 2, '#eee2bc');
  ctx.fillStyle = '#3d5044';
  ctx.font = 'bold 10px Georgia';
  ctx.textAlign = 'center';
  ctx.fillText(text, 296, 116);
  ctx.font = '7px sans-serif';
  ctx.fillText('PROPAGATION', 296, 125);
}

function drawClock(ctx, level, variant) {
  const change = changeFor(level, 'clockHand', variant);
  const hand = change?.value ?? 0.55;
  ellipse(ctx, 160, 133, 17, 17, '#d3c397', 0);
  ellipse(ctx, 160, 133, 13, 13, '#f0e7c9');
  for (let index = 0; index < 12; index += 1) {
    const angle = (index / 12) * TAU;
    line(ctx, 160 + Math.cos(angle) * 10, 133 + Math.sin(angle) * 10, 160 + Math.cos(angle) * 12, 133 + Math.sin(angle) * 12, '#6a6a53', 1);
  }
  line(ctx, 160, 133, 160 + Math.cos(hand) * 8, 133 + Math.sin(hand) * 8, '#405348', 2);
  line(ctx, 160, 133, 160 + Math.cos(hand - 1.8) * 7, 133 + Math.sin(hand - 1.8) * 7, '#405348', 1.5);
  ellipse(ctx, 160, 133, 2, 2, '#8c5b3d');
}

function drawThermostat(ctx, level, variant) {
  const change = changeFor(level, 'thermostat', variant);
  const text = change?.value ?? '21°';
  roundedRect(ctx, 408, 158, 30, 47, 7, '#e7dfc2', '#675f48', 2);
  ctx.fillStyle = '#324b43';
  ctx.font = 'bold 13px Georgia';
  ctx.textAlign = 'center';
  ctx.fillText(text, 423, 180);
  ctx.fillStyle = '#8a846c';
  ctx.font = '6px sans-serif';
  ctx.fillText('AIR', 423, 193);
  line(ctx, 423, 135, 423, 158, '#665f49', 3);
}

function drawOrchid(ctx, level, variant) {
  const colourChange = changeFor(level, 'orchidColour', variant);
  const tintChange = changeFor(level, 'orchidTint', variant);
  const countChange = changeFor(level, 'orchidCount', variant);
  const stemChange = changeFor(level, 'stemTilt', variant);
  const bloomColour = colourChange?.value ?? tintChange?.value ?? '#e27b70';
  const bloomCount = countChange?.value ?? 3;

  drawPot(ctx, 420, 277, 0.68, '#8b5c49', '#a87359');
  ctx.strokeStyle = '#456f4f';
  ctx.lineWidth = 2;
  const blooms = [
    [405, 230], [427, 218], [438, 240], [411, 204]
  ];
  for (let index = 0; index < bloomCount; index += 1) {
    const [baseX, baseY] = blooms[index];
    const tilt = stemChange && index === 2 ? stemChange.value : 0;
    ctx.beginPath();
    ctx.moveTo(420, 259);
    ctx.quadraticCurveTo(417 + tilt * 20, 238, baseX + tilt * 12, baseY + 9);
    ctx.stroke();
    ellipse(ctx, baseX + tilt * 12, baseY, 7, 5, bloomColour, -0.35 + index * 0.14);
    ellipse(ctx, baseX + tilt * 12, baseY - 2, 4.5, 3.4, '#f1b58e', -0.2);
    ellipse(ctx, baseX + tilt * 12, baseY, 2, 2, '#d6ad4a');
  }
  ellipse(ctx, 409, 256, 12, 5, '#527c52', -0.4);
  ellipse(ctx, 433, 258, 14, 5, '#668f5d', 0.35);
}

function drawLargePalm(ctx, level, variant) {
  const missing = changeFor(level, 'palmLeafMissing', variant);
  const potColour = missing ? '#aa6c4f' : '#aa6c4f';
  drawPot(ctx, 312, 430, 1.55, potColour, '#c9875e');
  ellipse(ctx, 312, 382, 53, 10, '#3f5d45');

  const fronds = [
    [-1.8, 90], [-1.35, 108], [-0.95, 103], [-0.55, 96], [0.15, 100], [0.65, 92], [1.15, 82]
  ];
  for (let index = 0; index < fronds.length; index += 1) {
    if (missing && index === 5) continue;
    const [angle, length] = fronds[index];
    ctx.save();
    ctx.translate(312, 378);
    ctx.rotate(angle);
    ctx.strokeStyle = index % 2 === 0 ? '#315f49' : '#477757';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(length * 0.5, -14, length, 2);
    ctx.stroke();
    for (let leaflet = 1; leaflet <= 8; leaflet += 1) {
      const t = leaflet / 9;
      const x = length * t;
      const y = -12 * Math.sin(t * Math.PI) + 2 * t;
      const size = 12 * (1 - t * 0.62);
      ellipse(ctx, x, y - size * 0.28, size, 3.2, index % 2 === 0 ? '#386b50' : '#527f59', -0.32);
      ellipse(ctx, x, y + size * 0.25, size, 3.2, index % 2 === 0 ? '#2f6049' : '#4b7754', 0.28);
    }
    ctx.restore();
  }
}

function drawWateringCan(ctx, level, variant) {
  const colourChange = changeFor(level, 'wateringColour', variant);
  const patternChange = changeFor(level, 'wateringPattern', variant);
  const handleChange = changeFor(level, 'wateringHandle', variant);
  const colour = colourChange?.value ?? '#d7a746';
  const handleDirection = handleChange?.value ?? 1;
  const pattern = patternChange?.value ?? 'dot';

  ctx.save();
  ctx.translate(555, 320);
  ctx.scale(handleDirection, 1);
  ctx.strokeStyle = colour;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(18, -23);
  ctx.quadraticCurveTo(43, -35, 40, -3);
  ctx.stroke();
  ctx.restore();

  roundedRect(ctx, 533, 294, 42, 33, 7, colour, withAlpha('#5b4a31', 0.48), 1.5);
  ctx.beginPath();
  ctx.moveTo(574, 300);
  ctx.lineTo(597, 290);
  ctx.lineTo(602, 296);
  ctx.lineTo(576, 310);
  ctx.closePath();
  ctx.fillStyle = colour;
  ctx.fill();
  ellipse(ctx, 547, 294, 12, 4, withAlpha('#f0d493', 0.58));

  ctx.save();
  ctx.beginPath();
  ctx.rect(538, 300, 31, 21);
  ctx.clip();
  if (pattern === 'cross') {
    line(ctx, 542, 303, 566, 319, '#f3e6b7', 2);
    line(ctx, 566, 303, 542, 319, '#f3e6b7', 2);
  } else {
    ellipse(ctx, 553, 310, 3, 3, '#f3e6b7');
  }
  ctx.restore();
}

function drawMistBottle(ctx, level, variant) {
  const change = changeFor(level, 'mistBottleMoved', variant);
  const x = 474 + (change?.value?.x ?? 0);
  roundedRect(ctx, x - 8, 259, 16, 24, 4, '#87a69a', 'rgba(236,242,217,0.48)', 1);
  roundedRect(ctx, x - 5, 250, 10, 11, 2, '#c2b98d');
  line(ctx, x - 3, 246, x + 3, 246, '#d9cf9e', 2);
  ctx.fillStyle = 'rgba(239,247,222,0.7)';
  ctx.fillRect(x - 4, 265, 3, 10);
}

function drawValve(ctx, level, variant) {
  const change = changeFor(level, 'valveWheel', variant);
  const rotation = change?.value ?? -0.8;
  line(ctx, 607, 260, 607, 313, '#9b7042', 5);
  line(ctx, 592, 278, 622, 278, '#9b7042', 4);
  ctx.save();
  ctx.translate(607, 260);
  ctx.rotate(rotation);
  ctx.strokeStyle = '#bd8950';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(0, 0, 10, 0, TAU);
  ctx.stroke();
  for (let index = 0; index < 4; index += 1) {
    const angle = (index / 4) * TAU;
    line(ctx, 0, 0, Math.cos(angle) * 9, Math.sin(angle) * 9, '#d09b5d', 2);
  }
  ellipse(ctx, 0, 0, 2.5, 2.5, '#6d5138');
  ctx.restore();
}

function drawShelfObjects(ctx, level, variant) {
  const missingPot = changeFor(level, 'leftPotMissing', variant);
  const jarChange = changeFor(level, 'jarColour', variant);
  const bookChange = changeFor(level, 'bookColour', variant);
  const packetChange = changeFor(level, 'seedPacketText', variant);
  const birdChange = changeFor(level, 'birdStatue', variant);
  const tinyMove = changeFor(level, 'tinyPotMoved', variant);
  const benchMove = changeFor(level, 'benchPotMoved', variant);

  drawBook(ctx, 38, 179, '#547667', 34);
  drawBook(ctx, 53, 179, bookChange?.value ?? '#8c6c51', 38);
  drawBook(ctx, 67, 179, '#b99a68', 31);
  drawBirdStatue(ctx, 174, 207, birdChange?.value ?? 1);

  drawSeedPacket(ctx, 87, 215, packetChange?.value ?? 'FERN');
  drawJar(ctx, 103, 249, jarChange?.value ?? '#b67b46');

  if (!missingPot) drawPot(ctx, 72, 320, 0.63, '#ad6e50', '#c88861');
  drawPot(ctx, 132 + (tinyMove?.value?.x ?? 0), 321, 0.43, '#8f8f67', '#aaa77c');

  drawPot(ctx, 360 + (benchMove?.value?.x ?? 0), 271, 0.55, '#b46e4e', '#ce8a5d');
}

function drawGlassDetails(ctx, level, variant) {
  const crack = changeFor(level, 'glassCrack', variant);
  const dew = changeFor(level, 'dewDrop', variant);
  const bird = changeFor(level, 'windowBird', variant);

  if (crack) {
    ctx.strokeStyle = 'rgba(247,252,232,0.74)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(272, 180);
    ctx.lineTo(267, 189);
    ctx.lineTo(275, 196);
    ctx.lineTo(269, 206);
    ctx.lineTo(276, 214);
    ctx.moveTo(267, 189);
    ctx.lineTo(259, 195);
    ctx.moveTo(275, 196);
    ctx.lineTo(284, 202);
    ctx.stroke();
  }

  if (dew) {
    ellipse(ctx, 405, 204, 4, 6, 'rgba(236,255,246,0.72)');
    ellipse(ctx, 403.5, 201.5, 1.3, 2, 'rgba(255,255,255,0.92)');
  }

  line(ctx, 120, 65, 269, 65, 'rgba(38,55,49,0.64)', 1.4);
  if (bird) {
    ellipse(ctx, 194, 60, 5, 3.5, '#506c60');
    ellipse(ctx, 198, 57, 2.8, 2.8, '#506c60');
    line(ctx, 200, 57, 203, 58, '#bd8e4c', 1);
  }
}

function drawDustAndDetails(ctx, level) {
  const dust = [
    [104, 94, 1.1], [151, 145, 0.8], [244, 87, 1.2], [315, 154, 0.8],
    [390, 103, 1], [502, 121, 0.8], [562, 177, 1.1], [445, 209, 0.7],
    [135, 256, 0.9], [533, 238, 0.8], [272, 330, 0.7]
  ];
  ctx.save();
  for (const [x, y, size] of dust) {
    ellipse(ctx, x, y, size, size, 'rgba(255,245,202,0.36)');
  }
  ctx.restore();

  roundedRect(ctx, 229, 394, 72, 24, 3, 'rgba(52,54,47,0.68)', 'rgba(230,215,173,0.45)', 1);
  ctx.fillStyle = 'rgba(235,220,177,0.72)';
  ctx.font = '7px Georgia';
  ctx.textAlign = 'center';
  ctx.fillText('EAST HOUSE • 07', 265, 409);
}

/** Paint one complete glasshouse view into a canvas context. */
export function paintScene(ctx, level, variant = 0) {
  ctx.clearRect(0, 0, SCENE_WIDTH, SCENE_HEIGHT);
  ctx.save();
  drawOutside(ctx, level);
  drawGlasshouseFrame(ctx, level);
  drawFloor(ctx, level);
  drawShelves(ctx);
  drawHangingFern(ctx, level, variant);
  drawHangingBasket(ctx, level, variant);
  drawSign(ctx, level, variant);
  drawClock(ctx, level, variant);
  drawThermostat(ctx, level, variant);
  drawShelfObjects(ctx, level, variant);
  drawOrchid(ctx, level, variant);
  drawLargePalm(ctx, level, variant);
  drawWateringCan(ctx, level, variant);
  drawMistBottle(ctx, level, variant);
  drawValve(ctx, level, variant);
  drawGlassDetails(ctx, level, variant);
  drawDustAndDetails(ctx, level);
  ctx.restore();
}
