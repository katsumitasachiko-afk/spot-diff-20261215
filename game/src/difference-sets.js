export const LEVELS = [
  {
    id: 'first-light',
    chapter: 'FIRST LIGHT',
    chapterNumber: 'I',
    scene: 'The Propagation House',
    duration: 95,
    hints: 3,
    palette: {
      skyTop: '#7fa8a1',
      skyBottom: '#efd1a4',
      hillFar: '#8da98c',
      hillNear: '#557c68',
      sun: '#ffd897',
      beam: 'rgba(255, 224, 164, 0.20)',
      floor: '#9b8064',
      floorShade: '#6f6254',
      accent: '#e9b765'
    },
    differences: [
      { id: 'orchid-colour', target: 'orchidColour', type: 'colour', value: '#d85f72', x: 420, y: 246, radius: 18, hint: 'The orchid’s colour has shifted.' },
      { id: 'left-pot-gone', target: 'leftPotMissing', type: 'missing', x: 72, y: 318, radius: 19, hint: 'One small pot is absent from the shelf.' },
      { id: 'watering-colour', target: 'wateringColour', type: 'colour', value: '#4e9db1', x: 555, y: 323, radius: 22, hint: 'The watering can is a different blue.' },
      { id: 'mist-sign', target: 'mistSign', type: 'text', value: 'MIST 78%', x: 296, y: 116, radius: 25, hint: 'The humidity sign reads differently.' },
      { id: 'floor-inlay', target: 'floorPattern', type: 'pattern', value: 'stripe', x: 426, y: 385, radius: 19, hint: 'A floor tile carries a different inlay.' },
      { id: 'bird-turns', target: 'birdStatue', type: 'turn', value: -1, x: 174, y: 214, radius: 15, hint: 'The little bird faces the other way.' },
      { id: 'pot-slide', target: 'benchPotMoved', type: 'move', value: { x: -43, y: 0 }, x: 360, y: 268, radius: 18, hint: 'A clay pot moved along the bench.' }
    ]
  },
  {
    id: 'high-canopy',
    chapter: 'HIGH CANOPY',
    chapterNumber: 'II',
    scene: 'The Fern Gallery',
    duration: 120,
    hints: 3,
    palette: {
      skyTop: '#79aaa2',
      skyBottom: '#dbe3bb',
      hillFar: '#789b82',
      hillNear: '#426c5c',
      sun: '#f8e6a7',
      beam: 'rgba(244, 240, 184, 0.19)',
      floor: '#9b8168',
      floorShade: '#6b6256',
      accent: '#91d4a8'
    },
    differences: [
      { id: 'fern-hue', target: 'fernColour', type: 'colour', value: '#4e835b', x: 93, y: 79, radius: 24, hint: 'The hanging fern is a slightly different green.' },
      { id: 'jar-hue', target: 'jarColour', type: 'colour', value: '#4e9891', x: 103, y: 235, radius: 16, hint: 'A shelf jar changed colour.' },
      { id: 'hairline-crack', target: 'glassCrack', type: 'added', x: 272, y: 195, radius: 21, hint: 'A hairline crack crosses the glass.' },
      { id: 'thermostat', target: 'thermostat', type: 'text', value: '24°', x: 423, y: 181, radius: 16, hint: 'The wall thermometer changed its reading.' },
      { id: 'orchid-count', target: 'orchidCount', type: 'count', value: 4, x: 421, y: 244, radius: 24, hint: 'The orchid has one extra bloom.' },
      { id: 'spray-shift', target: 'mistBottleMoved', type: 'move', value: { x: 21, y: 0 }, x: 474, y: 282, radius: 16, hint: 'The mist bottle moved to the right.' },
      { id: 'palm-frond', target: 'palmLeafMissing', type: 'missing', x: 312, y: 317, radius: 31, hint: 'One frond is missing from the large palm.' },
      { id: 'basket-drop', target: 'hangingBasketShift', type: 'move', value: { x: 0, y: 13 }, x: 521, y: 75, radius: 24, hint: 'The hanging basket sits lower.' },
      { id: 'valve-turn', target: 'valveWheel', type: 'turn', value: 0.8, x: 607, y: 263, radius: 17, hint: 'The copper valve wheel has turned.' }
    ]
  },
  {
    id: 'late-gold',
    chapter: 'LATE GOLD',
    chapterNumber: 'III',
    scene: 'The Curator’s Bench',
    duration: 150,
    hints: 2,
    palette: {
      skyTop: '#71958e',
      skyBottom: '#e8b982',
      hillFar: '#81977a',
      hillNear: '#4d6d59',
      sun: '#ffd07f',
      beam: 'rgba(255, 197, 116, 0.24)',
      floor: '#94745e',
      floorShade: '#67594e',
      accent: '#f0b663'
    },
    differences: [
      { id: 'fern-leaf-count', target: 'fernLeafCount', type: 'count', value: 8, x: 101, y: 82, radius: 24, hint: 'The hanging fern has one fewer leaf.' },
      { id: 'pattern-flip', target: 'wateringPattern', type: 'pattern', value: 'cross', x: 558, y: 322, radius: 20, hint: 'The watering can’s painted mark has flipped.' },
      { id: 'book-hue', target: 'bookColour', type: 'colour', value: '#b55f57', x: 50, y: 278, radius: 17, hint: 'One seed book changed colour.' },
      { id: 'window-bird', target: 'windowBird', type: 'added', x: 194, y: 67, radius: 13, hint: 'A tiny bird now sits on the high wire.' },
      { id: 'tiny-pot-slide', target: 'tinyPotMoved', type: 'move', value: { x: -13, y: 0 }, x: 132, y: 326, radius: 14, hint: 'A tiny pot slid along the lower shelf.' },
      { id: 'seed-word', target: 'seedPacketText', type: 'text', value: 'MINT', x: 87, y: 214, radius: 19, hint: 'The seed packet names another herb.' },
      { id: 'clock-hand', target: 'clockHand', type: 'turn', value: 1.1, x: 160, y: 133, radius: 14, hint: 'The small wall clock moved its hand.' },
      { id: 'stem-tilt', target: 'stemTilt', type: 'turn', value: 0.25, x: 444, y: 241, radius: 14, hint: 'A slim stem leans differently.' },
      { id: 'dew-drop', target: 'dewDrop', type: 'added', x: 405, y: 204, radius: 13, hint: 'A bright dew drop clings to the pane.' },
      { id: 'handle-flip', target: 'wateringHandle', type: 'turn', value: -1, x: 567, y: 310, radius: 17, hint: 'The watering can handle faces the other way.' },
      { id: 'orchid-tint', target: 'orchidTint', type: 'colour', value: '#c96a7e', x: 422, y: 241, radius: 14, hint: 'The orchid’s final tint is almost the same.' }
    ]
  }
];

/** The level record at an index, clamped to the available chapters. */
export function levelAt(index) {
  return LEVELS[Math.max(0, Math.min(LEVELS.length - 1, index))];
}

/** The authored difference record with an id. */
export function differenceById(level, id) {
  return level.differences.find((difference) => difference.id === id) ?? null;
}
