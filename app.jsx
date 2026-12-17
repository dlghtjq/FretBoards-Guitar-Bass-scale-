
const { useState, useEffect, useMemo, useRef, useCallback } = React;

/**
 * ========================================================================
 * 1. 디자인 토큰 (Warm Paper Light / Matte Graphite Dark + Wood Finishes)
 * ========================================================================
 */
const UI_THEMES = {
  light: {
    id: 'light',
    label: '라이트',
    bg: '#F4F1EB',
    surface: '#FFFFFF',
    surfaceAlt: '#FAF8F4',
    inset: '#ECE8E0',
    hover: '#E6E1D7',
    border: '#DFD9CE',
    borderStrong: '#C8C0B2',
    text: '#1E1B18',
    textSub: '#57514A',
    textMuted: '#6E675F',
    accent: '#BA4B2B',
    accentSoft: 'rgba(186, 75, 43, 0.11)',
    accentBorder: 'rgba(186, 75, 43, 0.38)',
    accentText: '#FFFFFF',
    play: '#2E6B56',
    playSoft: 'rgba(46, 107, 86, 0.12)',
    playBorder: 'rgba(46, 107, 86, 0.42)',
    activePillBg: '#1E1B18',
    activePillText: '#FAF8F4',
    goldSoft: 'rgba(184, 130, 32, 0.13)',
    goldBorder: 'rgba(184, 130, 32, 0.42)',
    goldText: '#8C5F0F',
    danger: '#A63A3A',
    tabBg: '#F1EDE5',
    shadow: '0 1px 2px rgba(30, 27, 24, 0.04)'
  },
  dark: {
    id: 'dark',
    label: '다크',
    bg: '#161514',
    surface: '#1F1E1C',
    surfaceAlt: '#1B1A18',
    inset: '#141312',
    hover: '#2B2926',
    border: '#322F2B',
    borderStrong: '#47433D',
    text: '#ECE8E1',
    textSub: '#ABA49B',
    textMuted: '#968F86',
    accent: '#D46A45',
    accentSoft: 'rgba(212, 106, 69, 0.16)',
    accentBorder: 'rgba(212, 106, 69, 0.45)',
    accentText: '#FFFFFF',
    play: '#4A967A',
    playSoft: 'rgba(74, 150, 122, 0.18)',
    playBorder: 'rgba(74, 150, 122, 0.48)',
    activePillBg: '#ECE8E1',
    activePillText: '#161514',
    goldSoft: 'rgba(214, 160, 62, 0.16)',
    goldBorder: 'rgba(214, 160, 62, 0.45)',
    goldText: '#E7BE73',
    danger: '#C95A5A',
    tabBg: '#151413',
    shadow: '0 1px 3px rgba(0, 0, 0, 0.35)'
  }
};

const WOOD_THEMES = {
  rosewood: {
    id: 'rosewood',
    label: '로즈우드',
    swatch: '#3D2B22',
    boardBg:
      'repeating-linear-gradient(90deg, rgba(255,228,200,0.022) 0px, rgba(255,228,200,0.022) 2px, transparent 2px, transparent 18px), linear-gradient(180deg, #2B1E18 0%, #3A2A22 50%, #271B16 100%)',
    boardEdge: '#241914',
    nutBg: 'linear-gradient(90deg, #C7BEB0 0%, #F4EFE6 50%, #B8AEA0 100%)',
    wireBg: 'linear-gradient(90deg, #47413D 0%, #DFDBD4 48%, #9A938C 75%, #3C3632 100%)',
    inlayBg: 'rgba(241, 235, 224, 0.24)',
    inlayBorder: 'rgba(241, 235, 224, 0.32)',
    doubleInlayBg: 'rgba(235, 212, 168, 0.32)',
    doubleInlayBorder: 'rgba(235, 212, 168, 0.45)',
    woundString: 'repeating-linear-gradient(90deg, #B59C7E 0px, #DFCEB4 2px, #8E7558 4px)',
    plainString: 'linear-gradient(180deg, #F3F0EA 0%, #A39D94 100%)',
    rootStroke: '#FFFFFF',
    boxWash: 'rgba(255, 248, 232, 0.10)',
    boxLine: '#E8D8BC',
    openGhostBg: 'rgba(244, 239, 230, 0.45)',
    openGhostText: '#2A1E18',
    stripBg: '#211814',
    stripBorder: '#3B2C24',
    stripText: '#C5B8AA',
    stripAccent: '#F1E8DA'
  },
  maple: {
    id: 'maple',
    label: '메이플',
    swatch: '#E5D3B3',
    boardBg:
      'repeating-linear-gradient(90deg, rgba(130,90,45,0.04) 0px, rgba(130,90,45,0.04) 2px, transparent 2px, transparent 20px), linear-gradient(180deg, #E8D7B8 0%, #F0E2C6 50%, #E1CEAD 100%)',
    boardEdge: '#C7B28E',
    nutBg: 'linear-gradient(90deg, #D5CCB9 0%, #FAF7F0 50%, #C2B8A6 100%)',
    wireBg: 'linear-gradient(90deg, #8A8176 0%, #E8E4DC 45%, #A69D91 75%, #756D63 100%)',
    inlayBg: 'rgba(34, 28, 22, 0.22)',
    inlayBorder: 'rgba(34, 28, 22, 0.30)',
    doubleInlayBg: 'rgba(34, 28, 22, 0.30)',
    doubleInlayBorder: 'rgba(34, 28, 22, 0.42)',
    woundString: 'repeating-linear-gradient(90deg, #8C7355 0px, #BAA07F 2px, #6E5840 4px)',
    plainString: 'linear-gradient(180deg, #8C867E 0%, #57524C 100%)',
    rootStroke: '#1E1B18',
    boxWash: 'rgba(186, 75, 43, 0.08)',
    boxLine: '#BA4B2B',
    openGhostBg: 'rgba(30, 27, 24, 0.16)',
    openGhostText: '#1E1B18',
    stripBg: '#DFCEB0',
    stripBorder: '#C7B28E',
    stripText: '#5C4D3B',
    stripAccent: '#1E1B18'
  }
};

// 8가지 차분한 안료 계열 오버레이 레이어 색상 팔레트
const LAYER_THEMES = [
  { name: '테라코타', bg: '#C24D2E', border: '#EFA996', text: '#FFFFFF', soft: 'rgba(194, 77, 46, 0.14)' },
  { name: '슬레이트틸', bg: '#2B6E7F', border: '#9CCCD8', text: '#FFFFFF', soft: 'rgba(43, 110, 127, 0.14)' },
  { name: '세이지', bg: '#3B7454', border: '#A4CEB6', text: '#FFFFFF', soft: 'rgba(59, 116, 84, 0.14)' },
  { name: '브라스', bg: '#D49E3B', border: '#F0D59E', text: '#1E1B18', soft: 'rgba(212, 158, 59, 0.18)' },
  { name: '플럼', bg: '#7A4C72', border: '#D1AECB', text: '#FFFFFF', soft: 'rgba(122, 76, 114, 0.14)' },
  { name: '코발트', bg: '#3E5B8F', border: '#A9BCE0', text: '#FFFFFF', soft: 'rgba(62, 91, 143, 0.14)' },
  { name: '시나몬', bg: '#9B5A38', border: '#DEB69F', text: '#FFFFFF', soft: 'rgba(155, 90, 56, 0.14)' },
  { name: '차콜', bg: '#4E5156', border: '#BEC2C8', text: '#FFFFFF', soft: 'rgba(78, 81, 86, 0.16)' }
];

function getLayerTheme(layer, fallbackIdx = 0) {
  const idx = typeof layer?.colorIndex === 'number'
    ? layer.colorIndex
    : (typeof layer?.themeIndex === 'number' ? layer.themeIndex : fallbackIdx);
  return LAYER_THEMES[((idx % LAYER_THEMES.length) + LAYER_THEMES.length) % LAYER_THEMES.length];
}

/**
 * ========================================================================
 * 2. 음악 이론 · 스케일 · 악기 · 튜닝 · 테크닉 상수 정의
 * ========================================================================
 */
const SHARP_NOTES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
const FLAT_NOTES  = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B'];
const INTERVAL_NAMES = ['R', 'b2', '2', 'b3', '3', '4', 'b5', '5', 'b6', '6', 'b7', '7'];

const SINGLE_DOT_FRETS = [3, 5, 7, 9, 15, 17, 19, 21];
const DOUBLE_DOT_FRETS = [12, 24];
// 인레이 세로 위치(%): 줄 위가 아니라 줄과 줄 사이에 오도록 줄 수별로 지정
const INLAY_POSITIONS = {
  4: { single: 50, double: [25, 75] },
  5: { single: 40, double: [20, 80] },
  6: { single: 50, double: [33.33, 66.67] }
};

const BEAT_SUBDIVISIONS = [
  { id: '4bit',    label: '4분',  fullLabel: '4비트',  notesPerBeat: 1 },
  { id: '8bit',    label: '8분',  fullLabel: '8비트',  notesPerBeat: 2 },
  { id: 'triplet', label: '3연',  fullLabel: '3연음',  notesPerBeat: 3 },
  { id: '16bit',   label: '16분', fullLabel: '16비트', notesPerBeat: 4 }
];

const BLOCK_DIRECTIONS = [
  { id: 'up',     label: '↑ 상행', shortLabel: '↑' },
  { id: 'down',   label: '↓ 하행', shortLabel: '↓' },
  { id: 'updown', label: '↑↓ 왕복', shortLabel: '↑↓' }
];

const SCALES = [
  { id: 'minor-penta', name: '마이너 펜타토닉', short: '마이너 펜타', en: 'Minor Pentatonic', intervals: [0, 3, 5, 7, 10] },
  { id: 'major-penta', name: '메이저 펜타토닉', short: '메이저 펜타', en: 'Major Pentatonic', intervals: [0, 2, 4, 7, 9] },
  { id: 'blues',       name: '블루스 스케일',   short: '블루스',      en: 'Blues Scale',      intervals: [0, 3, 5, 6, 7, 10] },
  { id: 'major',       name: '메이저 (이오니안)', short: '메이저',    en: 'Major / Ionian',   intervals: [0, 2, 4, 5, 7, 9, 11] },
  { id: 'minor',       name: '내추럴 마이너',   short: '마이너',      en: 'Aeolian',          intervals: [0, 2, 3, 5, 7, 8, 10] },
  { id: 'dorian',      name: '도리안 모드',     short: '도리안',      en: 'Dorian',           intervals: [0, 2, 3, 5, 7, 9, 10] },
  { id: 'phrygian',    name: '프리지안 모드',   short: '프리지안',    en: 'Phrygian',         intervals: [0, 1, 3, 5, 7, 8, 10] },
  { id: 'lydian',      name: '리디안 모드',     short: '리디안',      en: 'Lydian',           intervals: [0, 2, 4, 6, 7, 9, 11] },
  { id: 'mixolydian',  name: '믹솔리디안 모드', short: '믹솔리디안',  en: 'Mixolydian',       intervals: [0, 2, 4, 5, 7, 9, 10] },
  { id: 'locrian',     name: '로크리안 모드',   short: '로크리안',    en: 'Locrian',          intervals: [0, 1, 3, 5, 6, 8, 10] },
  { id: 'harm-minor',  name: '하모닉 마이너',   short: '하모닉 마이너', en: 'Harmonic Minor', intervals: [0, 2, 3, 5, 7, 8, 11] },
  { id: 'mel-minor',   name: '멜로딕 마이너',   short: '멜로딕 마이너', en: 'Melodic Minor',  intervals: [0, 2, 3, 5, 7, 9, 11] },
  { id: 'phryg-dom',   name: '프리지안 도미넌트', short: '프리지안 돔', en: 'Phrygian Dominant', intervals: [0, 1, 4, 5, 7, 8, 10] },
  { id: 'whole-tone',  name: '홀톤 스케일',     short: '홀톤',        en: 'Whole Tone',       intervals: [0, 2, 4, 6, 8, 10] },
  { id: 'dim-hw',      name: '디미니쉬드 (반-온)', short: '디미니쉬드', en: 'Half-Whole Dim',  intervals: [0, 1, 3, 4, 6, 7, 9, 10] },
  { id: 'insen',       name: '인센 스케일',     short: '인센',        en: 'In Sen',           intervals: [0, 1, 5, 7, 10] }
];

const INSTRUMENTS = {
  guitar: {
    id: 'guitar',
    label: '6현 기타',
    shortLabel: '6현',
    isBass: false,
    defaultPreset: 'g-std',
    defaultMidi: [64, 59, 55, 50, 45, 40],
    minMidi: 31,
    maxMidi: 76
  },
  bass4: {
    id: 'bass4',
    label: '4현 베이스',
    shortLabel: '4현B',
    isBass: true,
    defaultPreset: 'b4-std',
    defaultMidi: [43, 38, 33, 28],
    minMidi: 21,
    maxMidi: 55
  },
  bass5: {
    id: 'bass5',
    label: '5현 베이스',
    shortLabel: '5현B',
    isBass: true,
    defaultPreset: 'b5-std',
    defaultMidi: [43, 38, 33, 28, 23],
    minMidi: 19,
    maxMidi: 55
  }
};

const TUNING_PRESETS = {
  guitar: [
    { id: 'g-std',    name: 'Standard (E A D G B E)',       midi: [64, 59, 55, 50, 45, 40] },
    { id: 'g-dropd',  name: 'Drop D (D A D G B E)',         midi: [64, 59, 55, 50, 45, 38] },
    { id: 'g-eb',     name: 'Half-Step Down (Eb Ab Db Gb Bb Eb)', midi: [63, 58, 54, 49, 44, 39] },
    { id: 'g-dstd',   name: 'D Standard (D G C F A D)',     midi: [62, 57, 53, 48, 43, 38] },
    { id: 'g-dropc',  name: 'Drop C (C G C F A D)',         midi: [62, 57, 53, 48, 43, 36] },
    { id: 'g-cstd',   name: 'C Standard (C F Bb Eb G C)',   midi: [60, 55, 51, 46, 41, 36] },
    { id: 'g-dropb',  name: 'Drop B (B F# B E G# C#)',      midi: [61, 56, 52, 47, 42, 35] },
    { id: 'g-openg',  name: 'Open G (D G D G B D)',         midi: [62, 59, 55, 50, 43, 38] },
    { id: 'g-opend',  name: 'Open D (D A D F# A D)',        midi: [62, 57, 54, 50, 45, 38] },
    { id: 'g-opene',  name: 'Open E (E B E G# B E)',        midi: [64, 59, 56, 52, 47, 40] },
    { id: 'g-dadgad', name: 'DADGAD (D A D G A D)',         midi: [62, 57, 55, 50, 45, 38] }
  ],
  bass4: [
    { id: 'b4-std',   name: 'Standard (E A D G)',           midi: [43, 38, 33, 28] },
    { id: 'b4-dropd', name: 'Drop D (D A D G)',             midi: [43, 38, 33, 26] },
    { id: 'b4-eb',    name: 'Half-Step Down (Eb Ab Db Gb)', midi: [42, 37, 32, 27] },
    { id: 'b4-dstd',  name: 'D Standard (D G C F)',         midi: [41, 36, 31, 26] },
    { id: 'b4-dropc', name: 'Drop C (C G C F)',             midi: [41, 36, 31, 24] },
    { id: 'b4-bead',  name: 'BEAD Low-B (B E A D)',         midi: [38, 33, 28, 23] }
  ],
  bass5: [
    { id: 'b5-std',   name: 'Standard 5현 (B E A D G)',     midi: [43, 38, 33, 28, 23] },
    { id: 'b5-dropa', name: 'Drop A 5현 (A E A D G)',       midi: [43, 38, 33, 28, 21] },
    { id: 'b5-eb',    name: 'Half-Step Down 5현 (Bb Eb Ab Db Gb)', midi: [42, 37, 32, 27, 22] },
    { id: 'b5-highc', name: 'High C 5현 (E A D G C)',       midi: [48, 43, 38, 33, 28] }
  ]
};

const OVERLAY_RECIPES = [
  {
    name: 'A 마이너 펜타 + 도리안',
    desc: '2·6도 컬러톤 확장',
    layers: [
      { root: 9, scaleId: 'minor-penta' },
      { root: 9, scaleId: 'dorian' }
    ]
  },
  {
    name: 'A 마이너 펜타 + 블루스',
    desc: 'b5 블루노트 포인트',
    layers: [
      { root: 9, scaleId: 'minor-penta' },
      { root: 9, scaleId: 'blues' }
    ]
  },
  {
    name: 'C 메이저 + A 내추럴 마이너',
    desc: '나란한조 공통음',
    layers: [
      { root: 0, scaleId: 'major' },
      { root: 9, scaleId: 'minor' }
    ]
  },
  {
    name: 'E 프리지안 + 프리지안 돔',
    desc: '장3도 색채 변화',
    layers: [
      { root: 4, scaleId: 'phrygian' },
      { root: 4, scaleId: 'phryg-dom' }
    ]
  }
];

const TUTORIALS = [
  {
    id: 'alt-picking',
    title: '얼터네이트 피킹 (Alternate Picking)',
    target: 'all',
    level: '입문',
    bpm: 90,
    summary: '다운(↓)과 업(↑) 피킹을 규칙적으로 교차해 속도와 리듬 정확도를 동시에 끌어올리는 핵심 기본기입니다.',
    tips: [
      '팔꿈치가 아닌 손목의 가벼운 회전으로 피크 끝 2~3mm만 현에 닿게 유지하세요.',
      '메트로놈 클릭 1박당 2음(8분음표) → 4음(16분음표) 순으로 천천히 올립니다.',
      '줄 이동 시 피크가 현 사이에 걸리지 않도록 피크 각도를 약 15도 살짝 기울이세요.'
    ],
    tab: 'e|----------------5-6-7-8-|\nB|--------5-6-7-8---------|\nG|5-6-7-8-----------------|',
    demoNotes: [60, 61, 62, 63, 64, 65, 66, 67, 69, 70, 71, 72],
    practice: { root: 9, scaleId: 'minor', boxStart: 5, boxEnd: 8 }
  },
  {
    id: 'legato',
    title: '해머온 & 풀오프 레가토 (Hammer-on / Pull-off)',
    target: 'all',
    level: '입문~중급',
    bpm: 88,
    summary: '피킹 횟수를 줄이고 왼손 손가락의 타격(H)과 튕김(P)으로 부드럽고 유려한 프레이즈를 만드는 주법입니다.',
    tips: [
      '해머온은 프렛 와이어 바로 옆을 수직으로 정확하게 내려찍어야 음량이 유지됩니다.',
      '풀오프는 손가락을 단순히 떼지 말고 아래쪽 현 방향으로 살짝 뜯어내듯 당기세요.',
      '피킹한 첫 음과 레가토 음의 볼륨 차이가 나지 않게 일정하게 연습하세요.'
    ],
    tab: 'e|5h7h8p7p5---5h8p5-------|\nB|----------8-------8p5---|',
    demoNotes: [69, 71, 72, 71, 69, 67, 69, 72, 69, 67, 64],
    practice: { root: 9, scaleId: 'minor-penta', boxStart: 5, boxEnd: 8 }
  },
  {
    id: 'bending',
    title: '온음 밴딩 & 비브라토 (Bending & Vibrato)',
    target: 'guitar',
    level: '중급',
    bpm: 76,
    summary: '현을 밀어 올려 목표 피치(반음/온음)에 정확히 도달한 뒤 안정적인 비브라토로 보컬 같은 표현력을 만듭니다.',
    tips: [
      '약지로 밴딩할 때 검지·중지를 같은 줄 뒤에 붙여 세 손가락 힘으로 함께 밀어 올리세요.',
      '먼저 목표 프렛(2프렛 위)을 쳐서 정확한 음정을 귀로 확인한 뒤 밴딩으로 맞추세요.',
      '비브라토는 손가락 힘이 아니라 손목 지렛대 움직임으로 일정한 파형을 만듭니다.'
    ],
    tab: 'B|8b10~~--10r8-5----------|\nG|---------------7b9~~----|',
    demoNotes: [67, 69, 69, 67, 64, 62, 64, 64],
    practice: { root: 9, scaleId: 'blues', boxStart: 5, boxEnd: 8 }
  },
  {
    id: 'slide',
    title: '슬라이드 & 포지션 이동 (Slide)',
    target: 'all',
    level: '입문',
    bpm: 95,
    summary: '프렛 사이를 미끄러지듯 연결하여 펜타토닉 박스 간 경계를 자연스럽게 넘나드는 연결 테크닉입니다.',
    tips: [
      '출발 프렛을 누른 압력을 유지하되, 이동 순간 살짝 힘을 빼 마찰을 줄이세요.',
      '시선은 손가락이 아니라 반드시 "도착할 목표 프렛"을 미리 바라봐야 정확합니다.',
      '5프렛 박스와 7~10프렛 박스를 슬라이드로 오가며 가로 방향 지판 감각을 익히세요.'
    ],
    tab: 'G|5/7--7/9--9\\7--7\\5------|\nD|-------------------7----|',
    demoNotes: [60, 62, 62, 64, 64, 62, 62, 60, 57],
    practice: { root: 9, scaleId: 'minor-penta', boxStart: 5, boxEnd: 10 }
  },
  {
    id: 'palm-mute',
    title: '팜 뮤트 & 타이트 리프 (Palm Mute)',
    target: 'all',
    level: '입문',
    bpm: 112,
    summary: '오른손 손날을 브릿지 새들 바로 위에 살짝 얹어 묵직하고 퍼커시브한 어택을 만드는 록·메탈 필수 주법입니다.',
    tips: [
      '손날이 너무 앞쪽(넥 방향)으로 가면 음정이 죽고, 너무 뒤로 가면 뮤트가 풀립니다.',
      '개방현 팜 뮤트(PM)와 노멀 피킹 액센트를 번갈아 쳐서 다이내믹 대비를 키우세요.',
      '베이스에서는 오른손 손바닥 뮤트 + 엄지 피킹으로 빈티지 모타운 톤을 낼 수 있습니다.'
    ],
    tab: 'E|0-0-0-3-0-0-5-0-0-6-5-3-|\nPM . . .   . .   . .      ',
    demoNotes: [40, 40, 40, 43, 40, 40, 45, 40, 40, 46, 45, 43],
    practice: { root: 4, scaleId: 'minor-penta', boxStart: 1, boxEnd: 6 }
  },
  {
    id: 'bass-slap',
    title: '베이스 슬랩 & 플럭 (Thumb Slap & Pluck)',
    target: 'bass',
    level: '중급',
    bpm: 96,
    summary: '엄지 관절로 저음현을 타격(Thumb)하고 검지/중지로 고음현을 끌어올려 튕겨(Pluck) 펑키한 그루브를 만듭니다.',
    tips: [
      '엄지는 지판 끝(20~24프렛 근처)을 문손잡이 돌리듯 손목 회전으로 치고 즉시 튕겨 나오세요.',
      '플럭은 검지 끝 마디를 줄 아래 살짝 걸어 위로 끌어올리듯 튕기되, 과도하게 세게 당기지 마세요.',
      'E 개방현(T)과 옥타브 E(D현 2프렛, P)를 고스트 노트(X)와 섞어 연습하세요.'
    ],
    tab: 'D|----2P------2P--------2P|\nE|0T----0T-0T----3T-5T----|',
    demoNotes: [28, 40, 28, 28, 40, 31, 33, 40],
    practice: { root: 4, scaleId: 'dorian', boxStart: 1, boxEnd: 9 }
  },
  {
    id: 'tapping',
    title: '투핸드 태핑 (Two-Hand Tapping)',
    target: 'all',
    level: '중급~고급',
    bpm: 105,
    summary: '오른손 손가락까지 지판에 참여시켜 넓은 음정의 아르페지오와 고속 3연음 프레이즈를 연주합니다.',
    tips: [
      '오른손 중지(피크를 잡은 상태) 또는 검지로 프렛을 강하게 찍은 뒤 아래로 풀오프하세요.',
      '패턴: 오른손 탭(T) → 왼손 풀오프(P) → 왼손 해머온(H)의 3음 사이클을 균일하게 유지합니다.',
      '연주하지 않는 줄의 잡음은 오른손 손바닥과 왼손 검지 끝으로 동시에 뮤트하세요.'
    ],
    tab: 'e|12t5h8-12t5h8-15t5h8-12t5h8|',
    demoNotes: [76, 69, 72, 76, 69, 72, 79, 69, 72, 76, 69, 72],
    practice: { root: 9, scaleId: 'minor-penta', boxStart: 5, boxEnd: 15 }
  },
  {
    id: 'raking',
    title: '베이스 레이킹 (Raking)',
    target: 'bass',
    level: '중급',
    bpm: 84,
    summary: '고음현에서 저음현으로 내려갈 때 같은 손가락으로 줄을 연달아 긁어 내리듯 연주해, 손가락 교대 없이 빠르고 매끄럽게 줄을 넘어가는 오른손 주법입니다.',
    tips: [
      'G현을 친 손가락이 레스트 스트로크로 D현에 멈추면, 그 손가락을 그대로 이어서 D현을 연주합니다.',
      '레이킹 구간에서는 검지·중지 교대 순서를 억지로 지키지 말고 같은 손가락의 연속 이동을 허용하세요.',
      '줄을 넘어갈 때 앞서 친 줄이 겹쳐 울리지 않도록 왼손 손가락을 살짝 띄워 뮤트하세요.'
    ],
    tab: 'G|5-------5-------|\nD|--7-------7-----|\nA|----7-------7---|\nE|------5-------5-|',
    demoNotes: [48, 45, 40, 33, 48, 45, 40, 33],
    practice: { root: 9, scaleId: 'minor', boxStart: 5, boxEnd: 8 }
  }
];

const INTERVAL_REFERENCE = [
  { semitone: 0,  symbol: 'R',      ko: '완전1도 (근음)',     role: '중심음',   mood: '스케일의 출발점이자 기준이 되는 으뜸음입니다.' },
  { semitone: 1,  symbol: 'b2',     ko: '단2도',             role: '어두움',   mood: '프리지안·스패니시 특유의 팽팽하고 이국적인 긴장감.' },
  { semitone: 2,  symbol: '2',      ko: '장2도',             role: '연결음',   mood: '자연스럽고 세련된 경과음. 안정적으로 멜로디를 잇습니다.' },
  { semitone: 3,  symbol: 'b3',     ko: '단3도',             role: '마이너',   mood: '어둡고 쓸쓸한 마이너(단조) 성격을 결정짓는 핵심음.' },
  { semitone: 4,  symbol: '3',      ko: '장3도',             role: '메이저',   mood: '밝고 희망찬 메이저(장조) 성격을 결정짓는 핵심음.' },
  { semitone: 5,  symbol: '4',      ko: '완전4도',           role: '보조안정', mood: '열린 울림을 주며 3도나 5도로 자연스럽게 움직입니다.' },
  { semitone: 6,  symbol: 'b5/#4',  ko: '감5도 · 증4도',     role: '긴장/블루', mood: '트라이톤. 블루스 블루노트(b5)나 몽환적인 리디안(#4)에 쓰입니다.' },
  { semitone: 7,  symbol: '5',      ko: '완전5도',           role: '기둥음',   mood: '루트를 가장 단단하게 받쳐주는 파워코드 핵심 구성음.' },
  { semitone: 8,  symbol: 'b6/#5',  ko: '단6도 · 증5도',     role: '애절함',   mood: '드라마틱하고 비장한 마이너·하모닉 마이너 색채.' },
  { semitone: 9,  symbol: '6',      ko: '장6도',             role: '세련됨',   mood: '도리안 특유의 블루지하면서 펑키하고 밝은 마이너 색채.' },
  { semitone: 10, symbol: 'b7',     ko: '단7도',             role: '그루브',   mood: '록·블루스·도미넌트 7th의 추진력 있는 핵심음.' },
  { semitone: 11, symbol: '7',      ko: '장7도',             role: '이끌음',   mood: '반음 위 루트로 강하게 해결되려는 클래식·재즈적 긴장감.' }
];

const SCALE_THEORY_META = {
  'minor-penta': {
    category: 'penta',
    categoryLabel: '펜타토닉·블루스',
    steps: '온+반 - 온 - 온 - 온+반 - 온',
    stepNumbers: '3-2-2-3-2',
    charSemitones: [3, 10],
    charLabel: 'b3, b7',
    chordFit: 'm7, 파워코드, 블루스 전반',
    desc: '마이너에서 불안정한 2도와 b6도를 빼고 만든 5음계. 록·블루스 기타 솔로의 절대 기본입니다.'
  },
  'major-penta': {
    category: 'penta',
    categoryLabel: '펜타토닉·블루스',
    steps: '온 - 온 - 온+반 - 온 - 온+반',
    stepNumbers: '2-2-3-2-3',
    charSemitones: [4, 9],
    charLabel: '3, 6',
    chordFit: 'Maj, Maj7, 컨트리·팝 발라드',
    desc: '메이저에서 4도와 7도를 덜어내 밝고 깔끔한 울림을 내는 5음계. 어떤 박자에 쳐도 잘 어우러집니다.'
  },
  blues: {
    category: 'penta',
    categoryLabel: '펜타토닉·블루스',
    steps: '온+반 - 온 - 반 - 반 - 온+반 - 온',
    stepNumbers: '3-2-1-1-3-2',
    charSemitones: [6],
    charLabel: 'b5 (블루노트)',
    chordFit: '7th, m7, 12마디 블루스·하드록',
    desc: '마이너 펜타토닉의 4도와 5도 사이에 b5(블루노트) 1음을 추가해 특유의 끈적한 긴장감을 만듭니다.'
  },
  major: {
    category: 'diatonic',
    categoryLabel: '메이저·마이너',
    steps: '온 - 온 - 반 - 온 - 온 - 온 - 반',
    stepNumbers: '2-2-1-2-2-2-1',
    charSemitones: [4, 11],
    charLabel: '3, 7',
    chordFit: 'Maj, Maj7, 팝·클래식·재즈',
    desc: '도-레-미-파-솔-라-시로 알려진 서양 음악의 기준 7음계. 모든 모드와 도수 개념의 출발점입니다.'
  },
  minor: {
    category: 'diatonic',
    categoryLabel: '메이저·마이너',
    steps: '온 - 반 - 온 - 온 - 반 - 온 - 온',
    stepNumbers: '2-1-2-2-1-2-2',
    charSemitones: [3, 8, 10],
    charLabel: 'b3, b6, b7',
    chordFit: 'm, m7, 록 발라드·메탈',
    desc: '메이저의 6번째 음(라)에서 시작하는 자연 단음계(에올리안). 서정적이고 묵직한 마이너의 기준입니다.'
  },
  dorian: {
    category: 'mode',
    categoryLabel: '교회 모드',
    steps: '온 - 반 - 온 - 온 - 온 - 반 - 온',
    stepNumbers: '2-1-2-2-2-1-2',
    charSemitones: [9],
    charLabel: '6 (장6도)',
    chordFit: 'm7, ii-V-I, 펑크·퓨전·재즈',
    desc: '내추럴 마이너에서 b6도를 6도(장6도)로 반음 올린 모드. 어둡지 않고 세련된 그루브가 특징입니다.'
  },
  phrygian: {
    category: 'mode',
    categoryLabel: '교회 모드',
    steps: '반 - 온 - 온 - 온 - 반 - 온 - 온',
    stepNumbers: '1-2-2-2-1-2-2',
    charSemitones: [1],
    charLabel: 'b2 (단2도)',
    chordFit: 'm, m7, 헤비메탈·플라멩코',
    desc: '내추럴 마이너에서 2도를 b2도로 반음 내린 모드. 루트와 반음 차이나는 b2가 강렬한 어둠을 만듭니다.'
  },
  lydian: {
    category: 'mode',
    categoryLabel: '교회 모드',
    steps: '온 - 온 - 온 - 반 - 온 - 온 - 반',
    stepNumbers: '2-2-2-1-2-2-1',
    charSemitones: [6],
    charLabel: '#4 (증4도)',
    degreeOverride: { 6: '#4' },
    chordFit: 'Maj7(#11), 영화음악·퓨전',
    desc: '메이저에서 4도를 #4도로 반음 올린 모드. 떠 있는 듯 신비롭고 몽환적인 밝은 느낌을 줍니다.'
  },
  mixolydian: {
    category: 'mode',
    categoryLabel: '교회 모드',
    steps: '온 - 온 - 반 - 온 - 온 - 반 - 온',
    stepNumbers: '2-2-1-2-2-1-2',
    charSemitones: [10],
    charLabel: 'b7 (단7도)',
    chordFit: '7th (도미넌트), 블루스 록·펑크',
    desc: '메이저에서 7도를 b7도로 반음 내린 모드. 경쾌하면서 살짝 거친 록앤롤/블루스 뉘앙스를 냅니다.'
  },
  locrian: {
    category: 'mode',
    categoryLabel: '교회 모드',
    steps: '반 - 온 - 온 - 반 - 온 - 온 - 온',
    stepNumbers: '1-2-2-1-2-2-2',
    charSemitones: [1, 6],
    charLabel: 'b2, b5',
    chordFit: 'm7b5 (하프 디미니쉬드), 익스트림 메탈',
    desc: '완전5도 대신 b5도를 가져 가장 불안정하고 어두운 긴장감을 만드는 모드. 경과적 솔로에 쓰입니다.'
  },
  'harm-minor': {
    category: 'diatonic',
    categoryLabel: '메이저·마이너',
    steps: '온 - 반 - 온 - 온 - 반 - 온+반 - 반',
    stepNumbers: '2-1-2-2-1-3-1',
    charSemitones: [8, 11],
    charLabel: 'b6↔7 (증2도)',
    chordFit: 'm(Maj7), V7→im, 네오클래시컬 메탈',
    desc: '내추럴 마이너의 b7도를 장7도(이끌음)로 올린 스케일. b6과 7 사이의 3반음 간격이 극적인 색채를 만듭니다.'
  },
  'mel-minor': {
    category: 'diatonic',
    categoryLabel: '메이저·마이너',
    steps: '온 - 반 - 온 - 온 - 온 - 온 - 반',
    stepNumbers: '2-1-2-2-2-2-1',
    charSemitones: [3, 9, 11],
    charLabel: 'b3, 6, 7',
    chordFit: 'm(Maj7), 재즈 마이너 솔로',
    desc: '하모닉 마이너의 증2도 간격을 부드럽게 잇기 위해 b6도를 6도로 올린 재즈 핵심 스케일입니다.'
  },
  'phryg-dom': {
    category: 'exotic',
    categoryLabel: '특수·이국적',
    steps: '반 - 온+반 - 반 - 온 - 반 - 온 - 온',
    stepNumbers: '1-3-1-2-1-2-2',
    charSemitones: [1, 4],
    charLabel: 'b2↔3 (증2도)',
    chordFit: '7(b9), 하모닉 마이너 5번 모드, 플라멩코',
    desc: '프리지안의 b3도를 장3도(3)로 올린 스케일. 중동·스패니시·네오클래시컬 메탈 사운드의 핵심입니다.'
  },
  'whole-tone': {
    category: 'exotic',
    categoryLabel: '특수·이국적',
    steps: '온 - 온 - 온 - 온 - 온 - 온',
    stepNumbers: '2-2-2-2-2-2',
    charSemitones: [6, 8],
    charLabel: '#4, #5 (전부 온음)',
    degreeOverride: { 6: '#4', 8: '#5' },
    chordFit: '7(#5), Aug(증화음), 인상주의·재즈',
    desc: '모든 음 간격이 온음(2프렛)으로 균일한 대칭 6음계. 중심감이 흐려지며 몽환적이고 부유하는 느낌을 줍니다.'
  },
  'dim-hw': {
    category: 'exotic',
    categoryLabel: '특수·이국적',
    steps: '반 - 온 - 반 - 온 - 반 - 온 - 반 - 온',
    stepNumbers: '1-2-1-2-1-2-1-2',
    charSemitones: [1, 3, 4, 6],
    charLabel: '반음·온음 교대 (8음)',
    chordFit: '7(b9, #9, #11), 재즈 얼터드·메탈',
    desc: '반음(1F)과 온음(2F)이 끝까지 교차하는 8음 대칭 스케일. 같은 모양을 3프렛마다 옮겨 쓸 수 있습니다.'
  },
  insen: {
    category: 'exotic',
    categoryLabel: '특수·이국적',
    steps: '반 - 2온 - 온 - 온+반 - 온',
    stepNumbers: '1-4-2-3-2',
    charSemitones: [1, 5],
    charLabel: 'b2, 4, 5, b7',
    chordFit: 'sus4, m7(b9), 앰비언트·동양풍 록',
    desc: '일본 전통 음계에서 유래한 5음계. 루트와 b2의 긴장감 뒤에 완전4·5도가 열려 신비로운 여운을 남깁니다.'
  }
};

const SCALE_COMPARISON_GROUPS = [
  {
    title: '마이너 계열 도수 비교 (내추럴 마이너 기준 차이점 강조)',
    baseId: 'minor',
    ids: ['minor', 'dorian', 'phrygian', 'harm-minor', 'mel-minor'],
    degrees: [
      { iv: 0, label: '1' },
      { iv: 1, label: 'b2' },
      { iv: 2, label: '2' },
      { iv: 3, label: 'b3' },
      { iv: 5, label: '4' },
      { iv: 7, label: '5' },
      { iv: 8, label: 'b6' },
      { iv: 9, label: '6' },
      { iv: 10, label: 'b7' },
      { iv: 11, label: '7' }
    ]
  },
  {
    title: '메이저 계열 도수 비교 (메이저 기준 차이점 강조)',
    baseId: 'major',
    ids: ['major', 'lydian', 'mixolydian', 'phryg-dom'],
    degrees: [
      { iv: 0, label: '1' },
      { iv: 1, label: 'b2' },
      { iv: 2, label: '2' },
      { iv: 4, label: '3' },
      { iv: 5, label: '4' },
      { iv: 6, label: '#4' },
      { iv: 7, label: '5' },
      { iv: 8, label: 'b6' },
      { iv: 9, label: '6' },
      { iv: 10, label: 'b7' },
      { iv: 11, label: '7' }
    ]
  }
];

const GLOSSARY_TERMS = [
  { cat: 'fretboard', catLabel: '지판·튜닝', term: '프렛 (Fret)', desc: '지판에 박힌 금속 막대와 그 사이의 칸입니다. 1프렛 이동할 때마다 음높이가 정확히 반음(1 Semitone)씩 높아지거나 낮아집니다.' },
  { cat: 'fretboard', catLabel: '지판·튜닝', term: '너트 (Nut)', desc: '헤드스톡과 1번 프렛 사이의 아이보리색 부품으로, 개방현 진동이 시작되는 기준선입니다. 본 앱은 0프렛 칸 대신 너트(N) 위에 개방현 마커를 표시합니다.' },
  { cat: 'fretboard', catLabel: '지판·튜닝', term: '개방현 (Open String)', desc: '왼손으로 어떤 프렛도 누르지 않고 줄을 그대로 튕겨 내는 기본 음입니다. 튜닝 프리셋에 따라 각 줄의 개방현 음높이가 달라집니다.' },
  { cat: 'fretboard', catLabel: '지판·튜닝', term: '튜닝 / 드롭 튜닝', desc: '각 줄 개방현의 음정 조합입니다. Drop D처럼 가장 굵은 줄을 한 온음(2프렛) 낮추면 검지 하나로 파워코드를 연주할 수 있습니다.' },
  { cat: 'theory',    catLabel: '음정·스케일', term: '루트음 (Root · R)', desc: '스케일이나 코드의 기준이 되는 으뜸음(근음)입니다. 지판에서는 굵은 테두리의 둥근 사각형으로 강조됩니다.' },
  { cat: 'theory',    catLabel: '음정·스케일', term: '도수 (Interval)', desc: '루트음(R)으로부터 각 음이 몇 반음 떨어져 있는지 숫자로 표기한 값(b3, 4, 5, b7 등)입니다. 키가 바뀌어도 스케일의 도수 모양은 동일합니다.' },
  { cat: 'theory',    catLabel: '음정·스케일', term: '반음 / 온음 (Half / Whole Step)', desc: '지판 1프렛 간격이 반음(1), 2프렛 간격이 온음(2)입니다. 반음 12개가 모이면 한 옥타브(12F)가 됩니다.' },
  { cat: 'theory',    catLabel: '음정·스케일', term: '이명동음 (♯/♭ · Enharmonic)', desc: 'F#과 Gb처럼 실제 소리와 지판 위치는 같지만 표기 이름만 다른 음입니다. 자연음(C·D·E·F·G·A·B)에는 임시표가 없어 ♯/♭ 버튼을 눌러도 이름이 같습니다.' },
  { cat: 'theory',    catLabel: '음정·스케일', term: '오버레이 & 공통음', desc: '여러 스케일을 한 지판에 겹쳐 표시하는 기능입니다. 겹치는 음(공통음 · Target Notes)은 두 색상 분할 마커로 강조되어 연결점으로 쓰입니다.' },
  { cat: 'theory',    catLabel: '음정·스케일', term: '차이음 (고유 색채음)', desc: '두 스케일을 오버레이했을 때 한쪽 스케일에만 들어 있는 음입니다. 예: A 마이너 펜타토닉 대비 A 도리안의 고유 색채음은 B(2도)와 F#(6도)입니다.' },
  { cat: 'theory',    catLabel: '음정·스케일', term: '블루노트 (Blue Note)', desc: '마이너 펜타토닉에 추가되는 감5도(b5) 음으로, 블루스·록 특유의 애절하고 긴장감 있는 색채를 만듭니다.' },
  { cat: 'practice',  catLabel: '리듬·주법', term: '포지션 박스 (5포지션 / CAGED)', desc: '24프렛 전체를 한 손이 닿는 3~5프렛 범위 블럭(예: A 마이너 펜타 Box 1 = 5–8F)으로 나눠 외우는 표준 연습 단위입니다.' },
  { cat: 'practice',  catLabel: '리듬·주법', term: '3NPS (Three Notes Per String)', desc: '각 줄마다 스케일 음을 3개씩 배치하는 확장형 운지 포맷입니다. 얼터네이트 피킹과 스피드(속주) 연습에 최적화되어 있습니다.' },
  { cat: 'practice',  catLabel: '리듬·주법', term: 'BPM & 비트 분할', desc: 'BPM은 1분당 박자 수입니다. 비트 분할(4분·8분·3연·16분)은 메트로놈 1박 안에 1음·2음·3음·4음을 균등하게 배치해 반복 재생합니다.' },
  { cat: 'practice',  catLabel: '리듬·주법', term: '솔로(S) 모드', desc: '여러 개의 오버레이 레이어가 켜져 있을 때 특정 스케일 하나만 단독으로 지판에 띄워 확인하는 토글 버튼입니다.' },
  { cat: 'practice',  catLabel: '리듬·주법', term: '얼터네이트 피킹 / 레가토', desc: '다운(↓)·업(↑)을 규칙적으로 교차하는 주법이 얼터네이트 피킹, 해머온(H)·풀오프(P)로 피킹 없이 이어 치는 주법이 레가토입니다.' }
];

/**
 * ========================================================================
 * 3. 음악 이론 유틸리티 & Web Audio API 신스 엔진
 * ========================================================================
 */
function getNoteName(pc, useFlats) {
  const norm = ((pc % 12) + 12) % 12;
  return useFlats ? FLAT_NOTES[norm] : SHARP_NOTES[norm];
}

function getMidiNoteLabel(midi, useFlats) {
  const pc = ((midi % 12) + 12) % 12;
  const octave = Math.floor(midi / 12) - 1;
  return `${getNoteName(pc, useFlats)}${octave}`;
}

function formatTuningPresetLabel(preset, useFlats) {
  if (!preset || !preset.midi) return preset?.name || '';
  const lowToHigh = [...preset.midi]
    .reverse()
    .map((m) => getNoteName(m, useFlats))
    .join(' ');
  return preset.name.replace(/\([^)]*\)/, `(${lowToHigh})`);
}

function getScaleIntervalDisplay(scaleId, semitone) {
  const meta = SCALE_THEORY_META[scaleId];
  if (meta?.degreeOverride && meta.degreeOverride[semitone]) {
    return meta.degreeOverride[semitone];
  }
  return INTERVAL_NAMES[semitone] || '';
}

function getScaleById(id) {
  return SCALES.find((s) => s.id === id) || SCALES[0];
}

function midiToFreq(midi) {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

function normalizeBoxRange(start, end) {
  let s = start;
  let e = end;
  while (s < 1) {
    s += 12;
    e += 12;
  }
  while (e > 24 && s - 12 >= 1) {
    s -= 12;
    e -= 12;
  }
  return {
    start: Math.max(1, Math.min(24, s)),
    end: Math.max(1, Math.min(24, e))
  };
}

function computeStandardPositionBoxes(primaryLayer, stringMidi, formatMode) {
  if (!primaryLayer || !stringMidi || stringMidi.length === 0) return [];
  const scale = getScaleById(primaryLayer.scaleId);
  const lowestOpenMidi = stringMidi[stringMidi.length - 1];
  const lowPc = ((lowestOpenMidi % 12) + 12) % 12;
  const rootFret = (((primaryLayer.root - lowPc) % 12) + 12) % 12;
  const isMajorFamily = scale.intervals.includes(4) && !scale.intervals.includes(3);

  if (formatMode === 'three-nps') {
    const rawOffsets = isMajorFamily
      ? [
          { id: '3nps-1', name: 'Pos 1', offsets: [0, 4] },
          { id: '3nps-2', name: 'Pos 2', offsets: [2, 6] },
          { id: '3nps-3', name: 'Pos 3', offsets: [4, 8] },
          { id: '3nps-4', name: 'Pos 4', offsets: [5, 9] },
          { id: '3nps-5', name: 'Pos 5', offsets: [7, 11] },
          { id: '3nps-6', name: 'Pos 6', offsets: [9, 13] },
          { id: '3nps-7', name: 'Pos 7', offsets: [11, 15] }
        ]
      : [
          { id: '3nps-1', name: 'Pos 1', offsets: [0, 4] },
          { id: '3nps-2', name: 'Pos 2', offsets: [2, 6] },
          { id: '3nps-3', name: 'Pos 3', offsets: [3, 7] },
          { id: '3nps-4', name: 'Pos 4', offsets: [5, 9] },
          { id: '3nps-5', name: 'Pos 5', offsets: [7, 11] },
          { id: '3nps-6', name: 'Pos 6', offsets: [8, 12] },
          { id: '3nps-7', name: 'Pos 7', offsets: [10, 14] }
        ];

    return expandBoxesAcrossNeck(rawOffsets, rootFret);
  }

  const boxDefs = isMajorFamily
    ? [
        { id: 'box-1', name: 'Box 1', offsets: [-1, 2] },
        { id: 'box-2', name: 'Box 2', offsets: [1, 5] },
        { id: 'box-3', name: 'Box 3', offsets: [4, 7] },
        { id: 'box-4', name: 'Box 4', offsets: [6, 9] },
        { id: 'box-5', name: 'Box 5', offsets: [-3, 0] }
      ]
    : [
        { id: 'box-1', name: 'Box 1', offsets: [0, 3] },
        { id: 'box-2', name: 'Box 2', offsets: [2, 5] },
        { id: 'box-3', name: 'Box 3', offsets: [4, 8] },
        { id: 'box-4', name: 'Box 4', offsets: [7, 10] },
        { id: 'box-5', name: 'Box 5', offsets: [9, 12] }
      ];

  return expandBoxesAcrossNeck(boxDefs, rootFret);
}

// 같은 박스 모양은 12프렛마다 반복되므로, 1~24프렛(개방현 포함) 안에 온전히 들어가는 모든 옥타브 위치를 만든다.
// 시작이 0프렛(개방현)이면 start=1 + includesOpen 으로 저장 (블럭 재생·강조에서 개방현이 함께 포함됨).
function expandBoxesAcrossNeck(defs, rootFret) {
  const out = [];
  defs.forEach((item) => {
    for (let oct = -2; oct <= 2; oct++) {
      const s = rootFret + item.offsets[0] + oct * 12;
      const e = rootFret + item.offsets[1] + oct * 12;
      if (s < 0 || e > 24 || e < 1) continue;
      out.push({
        id: `${item.id}@${s}`,
        name: item.name,
        start: Math.max(1, s),
        end: e,
        includesOpen: s === 0
      });
    }
  });
  out.sort((a, b) => a.start - b.start || a.end - b.end);
  // 같은 범위가 겹치면 하나만 남김
  return out.filter((b, i) => i === 0 || !(b.start === out[i - 1].start && b.end === out[i - 1].end));
}

function detectIsMobileDevice() {
  if (typeof window === 'undefined') return false;
  const ua = navigator.userAgent || '';
  const isPhoneUa = /Android|webOS|iPhone|iPod|BlackBerry|IEMobile|Opera Mini|Mobile/i.test(ua);
  const isUadMobile = Boolean(navigator.userAgentData && navigator.userAgentData.mobile);
  const isCoarseSmall = Boolean(
    window.matchMedia && window.matchMedia('(pointer: coarse)').matches && window.innerWidth < 1024
  );
  return ((isPhoneUa || isUadMobile) && window.innerWidth < 1024) || isCoarseSmall || window.innerWidth < 768;
}

// 지판 기본 배치: 휴대폰·태블릿처럼 24프렛이 한 화면에 다 들어가지 않는 폭에서는 2단(12+12)
function getPreferredBoardLayout() {
  if (typeof window === 'undefined') return 'scroll';
  return detectIsMobileDevice() || window.innerWidth < 1200 ? 'split' : 'scroll';
}

// 순수 Web Audio API 사운드 엔진 (외부 음원 URL 없음)
class StudioAudioEngine {
  constructor() {
    this.ctx = null;
  }

  ensureContext() {
    try {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return null;
        this.ctx = new AudioCtx();
      }
      if (this.ctx.state === 'suspended') {
        this.ctx.resume()?.catch?.(() => {});
      }
      return this.ctx;
    } catch {
      return null;
    }
  }

  playNote(midi, { duration = 0.9, isBass = false, muted = false } = {}) {
    if (muted) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    try {
      const now = ctx.currentTime;
      const freq = midiToFreq(midi);

      const osc1 = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      osc1.type = isBass ? 'triangle' : 'sawtooth';
      osc2.type = isBass ? 'sine' : 'triangle';
      osc1.frequency.setValueAtTime(freq, now);
      osc2.frequency.setValueAtTime(isBass ? freq * 0.5 : freq * 2, now);

      filter.type = 'lowpass';
      filter.Q.setValueAtTime(isBass ? 2.1 : 1.25, now);
      filter.frequency.setValueAtTime(isBass ? Math.min(1250, freq * 5.8) : Math.min(3400, freq * 6.5), now);
      filter.frequency.exponentialRampToValueAtTime(
        isBass ? Math.max(140, freq * 1.35) : Math.max(300, freq * 1.5),
        now + duration * 0.78
      );

      const peak = isBass ? 0.34 : 0.2;
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(peak, now + 0.011);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + duration);

      const subGain = ctx.createGain();
      subGain.gain.setValueAtTime(isBass ? 0.45 : 0.2, now);

      osc1.connect(filter);
      osc2.connect(subGain);
      subGain.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      osc1.start(now);
      osc2.start(now);
      osc1.stop(now + duration + 0.05);
      osc2.stop(now + duration + 0.05);
    } catch {
      // 오디오 컨텍스트 제한 시 무시
    }
  }

  playClick(isAccent, muted = false) {
    if (muted) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    try {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(isAccent ? 1240 : 840, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(isAccent ? 0.24 : 0.14, now + 0.004);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.05);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.06);
    } catch {
      // 클릭 재생 실패 시 무시
    }
  }
}

const audioEngine = new StudioAudioEngine();

/**
 * ========================================================================
 * 4. 인라인 SVG 아이콘 컴포넌트
 * ========================================================================
 */
function Icon({ name, className = 'w-4 h-4' }) {
  const props = {
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.8,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    className
  };

  switch (name) {
    case 'neckMark':
      return (
        <svg {...props} strokeWidth={1.6}>
          <rect x="3" y="6" width="18" height="12" rx="2" />
          <line x1="7.5" y1="6" x2="7.5" y2="18" />
          <line x1="12" y1="6" x2="12" y2="18" />
          <line x1="16.5" y1="6" x2="16.5" y2="18" />
          <line x1="3" y1="10" x2="21" y2="10" />
          <line x1="3" y1="14" x2="21" y2="14" />
          <circle cx="9.75" cy="10" r="1.4" fill="currentColor" stroke="none" />
          <circle cx="14.25" cy="14" r="1.4" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'play':
      return (
        <svg {...props} fill="currentColor" stroke="none">
          <polygon points="7 4.5 19.5 12 7 19.5 7 4.5" />
        </svg>
      );
    case 'stop':
      return (
        <svg {...props} fill="currentColor" stroke="none">
          <rect x="6.5" y="6.5" width="11" height="11" rx="1.8" />
        </svg>
      );
    case 'volume':
      return (
        <svg {...props}>
          <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
          <path d="M15.5 8.5a5 5 0 0 1 0 7" />
          <path d="M19 5a9.5 9.5 0 0 1 0 14" />
        </svg>
      );
    case 'mute':
      return (
        <svg {...props}>
          <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
          <line x1="22" y1="9" x2="16" y2="15" />
          <line x1="16" y1="9" x2="22" y2="15" />
        </svg>
      );
    case 'sun':
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="4" />
          <line x1="12" y1="2.5" x2="12" y2="4.5" />
          <line x1="12" y1="19.5" x2="12" y2="21.5" />
          <line x1="4.9" y1="4.9" x2="6.3" y2="6.3" />
          <line x1="17.7" y1="17.7" x2="19.1" y2="19.1" />
          <line x1="2.5" y1="12" x2="4.5" y2="12" />
          <line x1="19.5" y1="12" x2="21.5" y2="12" />
          <line x1="4.9" y1="19.1" x2="6.3" y2="17.7" />
          <line x1="17.7" y1="6.3" x2="19.1" y2="4.9" />
        </svg>
      );
    case 'moon':
      return (
        <svg {...props}>
          <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />
        </svg>
      );
    case 'eye':
      return (
        <svg {...props}>
          <path d="M2 12s3.5-6.5 10-6.5S22 12 22 12s-3.5 6.5-10 6.5S2 12 2 12Z" />
          <circle cx="12" cy="12" r="2.7" />
        </svg>
      );
    case 'eyeOff':
      return (
        <svg {...props}>
          <path d="M9.9 4.2A10.9 10.9 0 0 1 12 4c6.5 0 10 8 10 8a17.5 17.5 0 0 1-3.3 4.3" />
          <path d="M6.6 6.6A17.6 17.6 0 0 0 2 12s3.5 8 10 8a10.4 10.4 0 0 0 5.4-1.6" />
          <line x1="2" y1="2" x2="22" y2="22" />
        </svg>
      );
    case 'trash':
      return (
        <svg {...props}>
          <polyline points="3 6 5 6 21 6" />
          <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
          <path d="M10 11v6" />
          <path d="M14 11v6" />
        </svg>
      );
    case 'plus':
      return (
        <svg {...props}>
          <line x1="12" y1="5" x2="12" y2="19" />
          <line x1="5" y1="12" x2="19" y2="12" />
        </svg>
      );
    case 'crosshair':
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="8" />
          <line x1="22" y1="12" x2="18.5" y2="12" />
          <line x1="5.5" y1="12" x2="2" y2="12" />
          <line x1="12" y1="5.5" x2="12" y2="2" />
          <line x1="12" y1="22" x2="12" y2="18.5" />
        </svg>
      );
    case 'check':
      return (
        <svg {...props}>
          <polyline points="20 6 9 17 4 12" />
        </svg>
      );
    case 'x':
      return (
        <svg {...props}>
          <line x1="18" y1="6" x2="6" y2="18" />
          <line x1="6" y1="6" x2="18" y2="18" />
        </svg>
      );
    case 'chevronDown':
      return (
        <svg {...props}>
          <polyline points="6 9 12 15 18 9" />
        </svg>
      );
    case 'chevronLeft':
      return (
        <svg {...props}>
          <polyline points="15 18 9 12 15 6" />
        </svg>
      );
    case 'chevronRight':
      return (
        <svg {...props}>
          <polyline points="9 18 15 12 9 6" />
        </svg>
      );
    case 'layers':
      return (
        <svg {...props}>
          <polygon points="12 2.5 2.5 7.5 12 12.5 21.5 7.5 12 2.5" />
          <polyline points="2.5 12.5 12 17.5 21.5 12.5" />
          <polyline points="2.5 17.5 12 22 21.5 17.5" />
        </svg>
      );
    case 'sliders':
      return (
        <svg {...props}>
          <line x1="4" y1="21" x2="4" y2="14" />
          <line x1="4" y1="10" x2="4" y2="3" />
          <line x1="12" y1="21" x2="12" y2="12" />
          <line x1="12" y1="8" x2="12" y2="3" />
          <line x1="20" y1="21" x2="20" y2="16" />
          <line x1="20" y1="12" x2="20" y2="3" />
          <line x1="2" y1="14" x2="6" y2="14" />
          <line x1="10" y1="8" x2="14" y2="8" />
          <line x1="18" y1="16" x2="22" y2="16" />
        </svg>
      );
    case 'book':
      return (
        <svg {...props}>
          <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
          <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z" />
        </svg>
      );
    case 'chart':
      return (
        <svg {...props}>
          <line x1="18" y1="20" x2="18" y2="10" />
          <line x1="12" y1="20" x2="12" y2="4" />
          <line x1="6" y1="20" x2="6" y2="14" />
        </svg>
      );
    case 'repeat':
      return (
        <svg {...props}>
          <polyline points="17 2 21 6 17 10" />
          <path d="M3 11V9a4 4 0 0 1 4-4h14" />
          <polyline points="7 22 3 18 7 14" />
          <path d="M21 13v2a4 4 0 0 1-4 4H3" />
        </svg>
      );
    default:
      return null;
  }
}

/**
 * ========================================================================
 * 5. 에러 바운더리
 * ========================================================================
 */
class WorkspaceErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, message: error?.message || '알 수 없는 오류가 발생했습니다.' };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#F4F1EB] text-[#1E1B18] flex items-center justify-center p-6">
          <div className="max-w-md w-full bg-white border border-[#DFD9CE] rounded-xl p-6 text-center space-y-4">
            <h2 className="text-base font-bold text-[#A63A3A]">화면을 불러오는 중 문제가 발생했습니다</h2>
            <p className="text-xs text-[#57514A]">{this.state.message}</p>
            <button
              type="button"
              onClick={() => this.setState({ hasError: false, message: '' })}
              className="px-4 py-2 rounded-lg bg-[#1E1B18] text-white text-xs font-semibold cursor-pointer"
            >
              다시 시도
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

/**
 * ========================================================================
 * 6. 플랫 섹션 드롭다운 컴포넌트
 * ========================================================================
 */
function CleanSectionDropdown({ value, items, onChange, theme, showArrows = true, compact = false }) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const handleOutside = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) setOpen(false);
    };
    const handleKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('touchstart', handleOutside);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('touchstart', handleOutside);
      document.removeEventListener('keydown', handleKey);
    };
  }, [open]);

  if (!items || items.length === 0) return null;
  const currentIdx = Math.max(0, items.findIndex((it) => it.id === value));
  const currentItem = items[currentIdx] || items[0];
  const canPrev = currentIdx > 0;
  const canNext = currentIdx < items.length - 1;

  return (
    <div ref={wrapRef} className={`relative flex items-center gap-1.5 ${open ? 'z-30' : 'z-10'}`}>
      <div className="relative flex-1 min-w-0">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-haspopup="listbox"
          aria-expanded={open}
          style={{
            backgroundColor: theme.surface,
            borderColor: open ? theme.borderStrong : theme.border,
            color: theme.text
          }}
          className={`w-full flex items-center justify-between gap-2 border rounded-lg text-left cursor-pointer transition ${
            compact ? 'px-2.5 py-1.5 min-h-[34px]' : 'px-3 py-2 min-h-[38px]'
          }`}
        >
          <div className="flex items-center gap-2 min-w-0">
            <span className={`font-semibold truncate ${compact ? 'text-xs' : 'text-[13px]'}`}>
              {currentItem.label}
            </span>
            {currentItem.badge && (
              <span
                style={{ color: theme.textMuted, backgroundColor: theme.inset }}
                className="hidden sm:inline-block font-mono text-[11px] px-1.5 py-0.5 rounded shrink-0"
              >
                {currentItem.badge}
              </span>
            )}
          </div>
          <Icon
            name="chevronDown"
            className={`w-4 h-4 shrink-0 transition-transform ${open ? 'rotate-180' : ''}`}
          />
        </button>

        {open && (
          <div
            role="listbox"
            style={{
              backgroundColor: theme.surface,
              borderColor: theme.borderStrong,
              boxShadow: '0 8px 24px rgba(0,0,0,0.12)'
            }}
            className="absolute left-0 right-0 mt-1 border rounded-lg p-1 max-h-[56vh] overflow-y-auto min-w-[230px]"
          >
            {items.map((item) => {
              const selected = item.id === currentItem.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="option"
                  aria-selected={selected}
                  onClick={() => {
                    onChange(item.id);
                    setOpen(false);
                  }}
                  style={{
                    backgroundColor: selected ? theme.inset : 'transparent',
                    color: theme.text
                  }}
                  className="w-full text-left px-2.5 py-2 rounded-md cursor-pointer transition flex items-start justify-between gap-2 hover:opacity-90"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className={`text-xs ${selected ? 'font-bold' : 'font-medium'}`}>{item.label}</span>
                      {item.badge && (
                        <span style={{ color: theme.textMuted }} className="font-mono text-[11px]">
                          {item.badge}
                        </span>
                      )}
                    </div>
                    {item.desc && (
                      <p style={{ color: theme.textMuted }} className="text-[11.5px] leading-snug mt-0.5">
                        {item.desc}
                      </p>
                    )}
                  </div>
                  {selected && (
                    <span style={{ color: theme.accent }} className="shrink-0 mt-0.5">
                      <Icon name="check" className="w-3.5 h-3.5" />
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {showArrows && items.length > 1 && (
        <div className="inline-flex items-center gap-1 shrink-0">
          <button
            type="button"
            disabled={!canPrev}
            onClick={() => canPrev && onChange(items[currentIdx - 1].id)}
            style={{
              backgroundColor: theme.surface,
              borderColor: theme.border,
              color: theme.text
            }}
            className={`border rounded-lg flex items-center justify-center disabled:opacity-30 cursor-pointer transition ${
              compact ? 'w-8 h-[34px]' : 'w-8 h-[38px]'
            }`}
            title="이전"
          >
            <Icon name="chevronLeft" className="w-4 h-4" />
          </button>
          <button
            type="button"
            disabled={!canNext}
            onClick={() => canNext && onChange(items[currentIdx + 1].id)}
            style={{
              backgroundColor: theme.surface,
              borderColor: theme.border,
              color: theme.text
            }}
            className={`border rounded-lg flex items-center justify-center disabled:opacity-30 cursor-pointer transition ${
              compact ? 'w-8 h-[34px]' : 'w-8 h-[38px]'
            }`}
            title="다음"
          >
            <Icon name="chevronRight" className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
}

/**
 * ========================================================================
 * 7. 지판(Fretboard) 컴포넌트 — 로즈우드 / 메이플 마감 지원
 *    - 1~24프렛 전용 (0번 프렛 열 없음 · 개방현 마커를 본 너트 위에 배치)
 * ========================================================================
 */
function FretboardView({
  instrument,
  stringMidi,
  useFlats,
  labelMode,
  overlayFilter,
  highlightRoot,
  leftHanded,
  positionBox,
  boardLayout,
  woodFinish,
  theme,
  visibleLayers,
  layerMaps,
  lastClickedNote,
  playingBlockNote,
  pulsedFret,
  scrollContainerRef,
  onSelectNote,
  onChangeStringMidi,
  onScrollUpdate
}) {
  const isBass = INSTRUMENTS[instrument].isBass;
  const wood = WOOD_THEMES[woodFinish] || WOOD_THEMES.rosewood;
  // 화면 낭독기용 음 설명 (예: "3번 줄 5프렛 C · R")
  const describeNote = (sIdx, fret, midi, matched) => {
    const pos = fret === 0 ? '개방현' : `${fret}프렛`;
    const degrees = matched && matched.length ? [...new Set(matched.map((m) => m.info.intervalLabel))].join('/') : '';
    return `${sIdx + 1}번 줄 ${pos} ${getMidiNoteLabel(midi, useFlats)}${degrees ? ` · ${degrees}` : ''}`;
  };
  const boxMin = Math.min(positionBox.start, positionBox.end);
  const boxMax = Math.max(positionBox.start, positionBox.end);

  const evaluateNote = useCallback(
    (pc) => {
      const matched = [];
      visibleLayers.forEach((layer, idx) => {
        const map = layerMaps.get(layer.id);
        if (map && map.has(pc)) {
          matched.push({
            layer,
            theme: getLayerTheme(layer, idx),
            info: map.get(pc)
          });
        }
      });

      let shouldShow = false;
      if (matched.length > 0) {
        if (overlayFilter === 'all') shouldShow = true;
        else if (overlayFilter === 'common') shouldShow = visibleLayers.length >= 2 ? matched.length >= 2 : true;
        else if (overlayFilter === 'unique') shouldShow = matched.length === 1;
      }
      return { matched, shouldShow };
    },
    [visibleLayers, layerMaps, overlayFilter]
  );

  const computeBadgeAppearance = (matched, pc, compact, isBlockPlaying) => {
    const isShared = matched.length >= 2;
    const isAnyRoot = matched.some((m) => m.info.isRoot);
    const emphasizeRoot = highlightRoot && isAnyRoot;
    const primary = matched[0];
    const noteName = getNoteName(pc, useFlats);

    let label = '';
    if (labelMode === 'notes') label = noteName;
    else if (labelMode === 'intervals') {
      label = [...new Set(matched.map((m) => m.info.intervalLabel))].join('/');
    }

    const style = {
      color: isBlockPlaying ? '#FFFFFF' : (isShared ? '#FFFFFF' : primary.theme.text),
      zIndex: isBlockPlaying ? 30 : 20,
      boxShadow: isBlockPlaying
        ? `0 0 0 2.5px ${wood.id === 'maple' ? '#1E1B18' : '#FFFFFF'}, 0 2px 8px rgba(0,0,0,0.4)`
        : '0 1px 2px rgba(0,0,0,0.32)'
    };

    if (isBlockPlaying) {
      style.backgroundColor = theme.play;
      style.border = `2px solid ${wood.id === 'maple' ? '#1E1B18' : '#FFFFFF'}`;
    } else if (!isShared) {
      style.backgroundColor = primary.theme.bg;
      style.border = emphasizeRoot
        ? `2.5px solid ${wood.rootStroke}`
        : `1px solid rgba(0,0,0,0.18)`;
    } else {
      const colors = matched.map((m) => m.theme.bg);
      style.background =
        colors.length === 2
          ? `linear-gradient(135deg, ${colors[0]} 49%, ${colors[1]} 51%)`
          : `conic-gradient(${colors.join(', ')})`;
      style.border = emphasizeRoot
        ? `2.5px solid ${wood.rootStroke}`
        : `1.5px solid #F7E8C4`;
    }

    const shapeClass = emphasizeRoot ? 'rounded-[6px]' : 'rounded-full';
    let sizeClass = '';
    if (labelMode === 'dots') {
      sizeClass = compact ? 'w-3 h-3' : 'w-4 h-4';
    } else if (compact) {
      sizeClass = label.length >= 3 ? 'px-0.5 h-[19px] min-w-[19px] text-[7.5px]' : 'w-[19px] h-[19px] text-[8.5px]';
    } else {
      sizeClass = label.length >= 3 ? 'px-1 h-[25px] min-w-[25px] text-[9px]' : 'w-[25px] h-[25px] text-[10.5px]';
    }

    return { label, style, shapeClass, sizeClass };
  };

  const buildTuningOptions = () => {
    const cfg = INSTRUMENTS[instrument];
    const opts = [];
    for (let m = cfg.maxMidi; m >= cfg.minMidi; m--) {
      opts.push(
        <option
          key={m}
          value={m}
          style={{ backgroundColor: theme.surface, color: theme.text }}
        >
          {getMidiNoteLabel(m, useFlats)}
        </option>
      );
    }
    return opts;
  };

  const renderHorizontalSegment = (startFret, endFret, includeHeadstock, compactMode) => {
    const frets = [];
    for (let f = startFret; f <= endFret; f++) frets.push(f);
    if (leftHanded) frets.reverse();

    const headWidth = compactMode ? 48 : 74;
    const nutSpacerW = compactMode ? 18 : 24;
    const rowHeight = compactMode ? (isBass ? 34 : 29) : (isBass ? 44 : 38);
    const isScroll = boardLayout === 'scroll';

    const renderHeadstockCell = (sIdx) => (
      <div
        className={`flex items-center justify-center px-1 shrink-0 ${isScroll ? 'sticky' : ''}`}
        style={{
          width: `${headWidth}px`,
          minWidth: `${headWidth}px`,
          backgroundColor: wood.stripBg,
          borderRight: leftHanded ? 'none' : `1px solid ${wood.stripBorder}`,
          borderLeft: leftHanded ? `1px solid ${wood.stripBorder}` : 'none',
          zIndex: 30,
          ...(isScroll ? (leftHanded ? { right: 0 } : { left: 0 }) : {})
        }}
      >
        <div className="flex items-center gap-1 w-full justify-center">
          {!compactMode && (
            <span style={{ color: wood.stripText }} className="text-[11px] font-mono w-2.5 text-right opacity-70">
              {sIdx + 1}
            </span>
          )}
          <select
            value={stringMidi[sIdx]}
            onChange={(e) => onChangeStringMidi(sIdx, Number(e.target.value))}
            title={`${sIdx + 1}번줄 튜닝`}
            style={{
              color: wood.stripAccent,
              backgroundColor: 'transparent',
              borderColor: wood.stripBorder
            }}
            className={`border rounded text-center font-mono font-bold focus:outline-none cursor-pointer ${
              compactMode ? 'w-10 py-0.5 text-[10px]' : 'w-12 py-0.5 text-[11.5px]'
            }`}
          >
            {buildTuningOptions()}
          </select>
        </div>
      </div>
    );

    const renderNutCell = (sIdx) => {
      const openMidi = stringMidi[sIdx];
      const openPc = ((openMidi % 12) + 12) % 12;
      const { matched, shouldShow } = evaluateNote(openPc);
      const isSelected = lastClickedNote && lastClickedNote.stringIdx === sIdx && lastClickedNote.fret === 0;
      const isBlockPlaying = playingBlockNote && playingBlockNote.stringIdx === sIdx && playingBlockNote.fret === 0;
      const isSamePcSibling = lastClickedNote && !isSelected && lastClickedNote.pc === openPc;
      const isDimmed = positionBox.enabled && boxMin > 1 && !isBlockPlaying;

      return (
        <div
          className="relative flex items-center justify-center shrink-0"
          style={{
            width: `${nutSpacerW}px`,
            minWidth: `${nutSpacerW}px`,
            zIndex: isBlockPlaying ? 32 : 25
          }}
        >
          <div
            className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 pointer-events-none"
            style={{
              width: compactMode ? '6px' : '8px',
              background: wood.nutBg,
              boxShadow: '1px 0 4px rgba(0,0,0,0.35)',
              zIndex: 14
            }}
          />

          {shouldShow ? (
            (() => {
              const badge = computeBadgeAppearance(matched, openPc, compactMode, isBlockPlaying);
              return (
                <button
                  type="button"
                  data-fret-btn="0"
                  data-str-idx={sIdx}
                  title={`${sIdx + 1}번줄 개방현 (${getMidiNoteLabel(openMidi, useFlats)})`}
                  aria-label={describeNote(sIdx, 0, openMidi, matched)}
                  aria-pressed={Boolean(isSelected)}
                  onClick={() => onSelectNote(sIdx, 0, openMidi, true)}
                  style={{
                    ...badge.style,
                    zIndex: isBlockPlaying ? 33 : 26,
                    outline: isSelected
                      ? `2px solid ${theme.accent}`
                      : isSamePcSibling
                      ? `1.5px dashed ${wood.rootStroke}`
                      : 'none',
                    outlineOffset: isSelected ? '2px' : '1px'
                  }}
                  className={`fb-hit relative ${badge.shapeClass} ${badge.sizeClass} ${isDimmed ? 'opacity-30' : ''} ${
                    isBlockPlaying ? 'scale-[1.15]' : isSelected ? 'scale-105' : ''
                  } font-mono font-bold flex items-center justify-center cursor-pointer transition-transform active:scale-95 leading-none`}
                >
                  {labelMode === 'dots' ? '' : badge.label}
                </button>
              );
            })()
          ) : (
            <button
              type="button"
              data-fret-btn="0"
              data-str-idx={sIdx}
              title={`${sIdx + 1}번줄 개방현 (${getMidiNoteLabel(openMidi, useFlats)})`}
              aria-label={describeNote(sIdx, 0, openMidi, null)}
              aria-pressed={Boolean(isSelected)}
              onClick={() => onSelectNote(sIdx, 0, openMidi, true)}
              style={{
                zIndex: 26,
                backgroundColor: isSelected ? theme.accent : wood.openGhostBg,
                color: isSelected ? '#FFFFFF' : wood.openGhostText
              }}
              className={`fb-hit relative rounded-full font-mono font-bold flex items-center justify-center cursor-pointer transition ${
                compactMode ? 'w-3.5 h-3.5 text-[7.5px]' : 'w-4 h-4 text-[8.5px]'
              } ${isSelected ? 'opacity-100' : 'opacity-50 hover:opacity-100'}`}
            >
              O
            </button>
          )}
        </div>
      );
    };

    const renderNumberRow = (isTop) => (
      <div
        className="flex items-center"
        style={{
          backgroundColor: wood.stripBg,
          borderBottom: isTop ? `1px solid ${wood.stripBorder}` : 'none',
          borderTop: isTop ? 'none' : `1px solid ${wood.stripBorder}`
        }}
      >
        {includeHeadstock && !leftHanded && (
          <>
            <div
              className={`text-center font-mono text-[10.5px] font-semibold py-1.5 shrink-0 ${
                isScroll ? 'sticky left-0' : ''
              }`}
              style={{
                width: `${headWidth}px`,
                minWidth: `${headWidth}px`,
                backgroundColor: wood.stripBg,
                borderRight: `1px solid ${wood.stripBorder}`,
                color: wood.stripText,
                zIndex: 31
              }}
            >
              {isTop ? (compactMode ? '튜닝' : '개방현') : ''}
            </div>
            <div
              className="text-center font-mono text-[8.5px] font-bold py-1.5 shrink-0"
              style={{
                width: `${nutSpacerW}px`,
                minWidth: `${nutSpacerW}px`,
                color: wood.stripAccent
              }}
            >
              {isTop ? 'N' : ''}
            </div>
          </>
        )}

        {!includeHeadstock && (
          <div
            className="text-center font-mono text-[9px] font-semibold py-1.5 shrink-0"
            style={{
              width: `${headWidth + nutSpacerW}px`,
              minWidth: `${headWidth + nutSpacerW}px`,
              borderRight: `1px solid ${wood.stripBorder}`,
              color: wood.stripText
            }}
          >
            {isTop ? `${startFret}–${endFret}F` : ''}
          </div>
        )}

        <div className="flex flex-1 min-w-0">
          {frets.map((fret) => {
            const isSingle = SINGLE_DOT_FRETS.includes(fret);
            const isDouble = DOUBLE_DOT_FRETS.includes(fret);
            const inBox = positionBox.enabled && fret >= boxMin && fret <= boxMax;
            const isPulsed = pulsedFret === fret;
            return (
              <div
                key={fret}
                data-fret-header={fret}
                style={{
                  color: isPulsed || inBox ? wood.stripAccent : (isDouble ? wood.stripAccent : wood.stripText),
                  backgroundColor: isPulsed ? 'rgba(186, 75, 43, 0.25)' : (inBox ? wood.boxWash : 'transparent'),
                  borderBottom: isTop && inBox ? `2px solid ${wood.boxLine}` : 'none',
                  borderTop: !isTop && inBox ? `2px solid ${wood.boxLine}` : 'none',
                  fontWeight: inBox || isDouble || isSingle ? 700 : 500
                }}
                className={`flex-1 min-w-0 text-center font-mono tabular-nums py-1.5 transition-colors ${
                  compactMode ? 'text-[10px]' : 'text-[12px]'
                }`}
              >
                {fret}
              </div>
            );
          })}
        </div>

        {includeHeadstock && leftHanded && (
          <>
            <div
              className="text-center font-mono text-[8.5px] font-bold py-1.5 shrink-0"
              style={{
                width: `${nutSpacerW}px`,
                minWidth: `${nutSpacerW}px`,
                color: wood.stripAccent
              }}
            >
              {isTop ? 'N' : ''}
            </div>
            <div
              className={`text-center font-mono text-[10.5px] font-semibold py-1.5 shrink-0 ${
                isScroll ? 'sticky right-0' : ''
              }`}
              style={{
                width: `${headWidth}px`,
                minWidth: `${headWidth}px`,
                backgroundColor: wood.stripBg,
                borderLeft: `1px solid ${wood.stripBorder}`,
                color: wood.stripText,
                zIndex: 31
              }}
            >
              {isTop ? '튜닝' : '왼손'}
            </div>
          </>
        )}
      </div>
    );

    return (
      <div
        className="w-full"
        style={!includeHeadstock ? { borderTop: `2px solid ${wood.boardEdge}` } : undefined}
      >
        {renderNumberRow(true)}

        <div className="relative" style={{ isolation: 'isolate', background: wood.boardBg }}>
          <div className="absolute inset-0 flex pointer-events-none" style={{ zIndex: 3 }}>
            {!leftHanded && (
              <div style={{ width: `${headWidth + nutSpacerW}px`, minWidth: `${headWidth + nutSpacerW}px` }} />
            )}
            <div className="flex flex-1 min-w-0">
              {frets.map((fret) => {
                const inlay = INLAY_POSITIONS[stringMidi.length] || INLAY_POSITIONS[6];
                const isSingle = SINGLE_DOT_FRETS.includes(fret);
                const isDouble = DOUBLE_DOT_FRETS.includes(fret);
                const inBox = positionBox.enabled && fret >= boxMin && fret <= boxMax;
                const isPulsed = pulsedFret === fret;
                return (
                  <div
                    key={fret}
                    className="flex-1 min-w-0 relative"
                    style={{
                      backgroundColor: isPulsed ? 'rgba(186, 75, 43, 0.16)' : (inBox ? wood.boxWash : 'transparent')
                    }}
                  >
                    {isSingle && (
                      <div
                        className="w-2.5 h-2.5 rounded-full absolute left-1/2 -translate-x-1/2 -translate-y-1/2"
                        style={{ top: `${inlay.single}%`, backgroundColor: wood.inlayBg, border: `1px solid ${wood.inlayBorder}` }}
                      />
                    )}
                    {isDouble && (
                      <>
                        <div
                          className="w-2.5 h-2.5 rounded-full absolute left-1/2 -translate-x-1/2 -translate-y-1/2"
                          style={{ top: `${inlay.double[0]}%`, backgroundColor: wood.doubleInlayBg, border: `1px solid ${wood.doubleInlayBorder}` }}
                        />
                        <div
                          className="w-2.5 h-2.5 rounded-full absolute left-1/2 -translate-x-1/2 -translate-y-1/2"
                          style={{ top: `${inlay.double[1]}%`, backgroundColor: wood.doubleInlayBg, border: `1px solid ${wood.doubleInlayBorder}` }}
                        />
                      </>
                    )}
                  </div>
                );
              })}
            </div>
            {leftHanded && includeHeadstock && (
              <div style={{ width: `${headWidth + nutSpacerW}px`, minWidth: `${headWidth + nutSpacerW}px` }} />
            )}
          </div>

          {stringMidi.map((openMidi, sIdx) => {
            const thickness = isBass ? 2.1 + sIdx * 0.52 : 1.05 + sIdx * 0.34;
            const isWound = isBass || sIdx >= 2;

            return (
              <div key={sIdx} className="flex items-stretch relative" style={{ height: `${rowHeight}px` }}>
                {includeHeadstock && !leftHanded && (
                  <>
                    {renderHeadstockCell(sIdx)}
                    {renderNutCell(sIdx)}
                  </>
                )}

                {!includeHeadstock && (
                  <div
                    className="flex items-center justify-center font-mono text-[10.5px] font-semibold shrink-0"
                    style={{
                      width: `${headWidth + nutSpacerW}px`,
                      minWidth: `${headWidth + nutSpacerW}px`,
                      backgroundColor: wood.stripBg,
                      borderRight: `1px solid ${wood.stripBorder}`,
                      color: wood.stripText,
                      zIndex: 24
                    }}
                  >
                    {sIdx + 1} · {getMidiNoteLabel(openMidi, useFlats)}
                  </div>
                )}

                <div className="relative flex flex-1 min-w-0">
                  <div
                    className="w-full absolute left-0 top-1/2 -translate-y-1/2 pointer-events-none"
                    style={{
                      height: `${thickness.toFixed(2)}px`,
                      zIndex: 8,
                      background: isWound ? wood.woundString : wood.plainString,
                      boxShadow: '0 1px 2px rgba(0,0,0,0.45)'
                    }}
                  />

                  {frets.map((fret) => {
                    const midi = openMidi + fret;
                    const pc = ((midi % 12) + 12) % 12;
                    const { matched, shouldShow } = evaluateNote(pc);
                    const inBox = positionBox.enabled && fret >= boxMin && fret <= boxMax;
                    const isBlockPlaying = playingBlockNote && playingBlockNote.stringIdx === sIdx && playingBlockNote.fret === fret;
                    const isDimmed = positionBox.enabled && !inBox && !isBlockPlaying;
                    const isSelected = lastClickedNote && lastClickedNote.stringIdx === sIdx && lastClickedNote.fret === fret;
                    const isSamePcSibling = lastClickedNote && !isSelected && lastClickedNote.pc === pc;

                    return (
                      <div
                        key={fret}
                        className="flex-1 min-w-0 relative flex items-center justify-center"
                        title={`${sIdx + 1}번줄 ${fret}프렛 (${getMidiNoteLabel(midi, useFlats)})`}
                      >
                        <div
                          className={`absolute top-0 bottom-0 w-[2px] pointer-events-none ${
                            leftHanded ? 'left-0' : 'right-0'
                          }`}
                          style={{ background: wood.wireBg, zIndex: 10 }}
                        />

                        {shouldShow ? (
                          (() => {
                            const badge = computeBadgeAppearance(matched, pc, compactMode, isBlockPlaying);
                            return (
                              <button
                                type="button"
                                data-fret-btn={fret}
                                data-str-idx={sIdx}
                                aria-label={describeNote(sIdx, fret, midi, matched)}
                                aria-pressed={Boolean(isSelected)}
                                onClick={() => onSelectNote(sIdx, fret, midi, false)}
                                style={{
                                  ...badge.style,
                                  outline: isSelected
                                    ? `2px solid ${theme.accent}`
                                    : isSamePcSibling
                                    ? `1.5px dashed ${wood.rootStroke}`
                                    : 'none',
                                  outlineOffset: isSelected ? '2px' : '1px'
                                }}
                                className={`fb-hit relative ${badge.shapeClass} ${badge.sizeClass} ${isDimmed ? 'opacity-25' : ''} ${
                                  isBlockPlaying ? 'scale-[1.15]' : isSelected ? 'scale-105' : ''
                                } font-mono font-bold flex items-center justify-center cursor-pointer transition-transform active:scale-95 leading-none`}
                              >
                                {labelMode === 'dots' ? '' : badge.label}
                              </button>
                            );
                          })()
                        ) : (
                          <button
                            type="button"
                            data-fret-btn={fret}
                            data-str-idx={sIdx}
                            aria-label={describeNote(sIdx, fret, midi, null)}
                            aria-pressed={Boolean(isSelected)}
                            onClick={() => onSelectNote(sIdx, fret, midi, false)}
                            style={{
                              zIndex: 18,
                              backgroundColor: isSelected ? theme.accent : (wood.id === 'maple' ? 'rgba(30,27,24,0.75)' : 'rgba(244,239,230,0.92)'),
                              color: isSelected ? '#FFFFFF' : (wood.id === 'maple' ? '#FAF8F4' : '#1E1B18')
                            }}
                            className={`fb-hit relative rounded-full font-mono font-bold flex items-center justify-center cursor-pointer transition ${
                              compactMode ? 'w-4 h-4 text-[7.5px]' : 'w-6 h-6 text-[9.5px]'
                            } ${isSelected ? 'opacity-100' : 'opacity-0 hover:opacity-85'}`}
                          >
                            {getNoteName(pc, useFlats)}
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>

                {includeHeadstock && leftHanded && (
                  <>
                    {renderNutCell(sIdx)}
                    {renderHeadstockCell(sIdx)}
                  </>
                )}
              </div>
            );
          })}
        </div>

        {renderNumberRow(false)}
      </div>
    );
  };

  if (boardLayout === 'split') {
    return (
      <div
        className="w-full rounded-lg overflow-hidden select-none"
        style={{ border: `1px solid ${wood.boardEdge}` }}
      >
        {renderHorizontalSegment(1, 12, true, true)}
        {renderHorizontalSegment(13, 24, false, true)}
      </div>
    );
  }

  return (
    <div
      ref={scrollContainerRef}
      onScroll={onScrollUpdate}
      className="w-full overflow-x-auto rounded-lg select-none"
      style={{ border: `1px solid ${wood.boardEdge}` }}
    >
      <div style={{ minWidth: '1220px' }}>{renderHorizontalSegment(1, 24, true, false)}</div>
    </div>
  );
}

/**
 * ========================================================================
 * 8. 테크닉 튜토리얼 페이지
 * ========================================================================
 */
function TechniqueTutorialPage({
  theme,
  bpm,
  playingTutorialId,
  completedIds,
  onToggleComplete,
  onPlayDemo,
  onPracticeOnBoard
}) {
  const [filter, setFilter] = useState('all');
  const [selectedId, setSelectedId] = useState(TUTORIALS[0].id);

  const filtered = useMemo(() => {
    return TUTORIALS.filter((t) => {
      if (filter === 'all') return true;
      if (filter === 'guitar') return t.target === 'guitar' || t.target === 'all';
      if (filter === 'bass') return t.target === 'bass' || t.target === 'all';
      return true;
    });
  }, [filter]);

  useEffect(() => {
    if (selectedId === 'all') return;
    if (!filtered.some((t) => t.id === selectedId) && filtered.length > 0) {
      setSelectedId(filtered[0].id);
    }
  }, [filtered, selectedId]);

  const dropdownItems = useMemo(() => {
    const list = filtered.map((t, i) => ({
      id: t.id,
      label: `${i + 1}. ${t.title.split(' (')[0]}`,
      badge: completedIds.includes(t.id) ? '완료' : `${t.level} · ${t.bpm}`,
      desc: t.summary
    }));
    list.push({
      id: 'all',
      label: `전체 목록 보기 (${filtered.length}개)`,
      badge: 'ALL',
      desc: '필터된 모든 테크닉을 한 번에 확인'
    });
    return list;
  }, [filtered, completedIds]);

  const visibleTutorials = selectedId === 'all' ? filtered : filtered.filter((t) => t.id === selectedId);
  const activeIdx = selectedId === 'all' ? -1 : filtered.findIndex((t) => t.id === selectedId);

  return (
    <div className="space-y-4">
      <div
        style={{ backgroundColor: theme.surface, borderColor: theme.border }}
        className="border rounded-xl p-4 space-y-3"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <h2 style={{ color: theme.text }} className="text-base font-bold tracking-tight">
              테크닉 연습 가이드
            </h2>
            <p style={{ color: theme.textSub }} className="text-xs mt-0.5">
              기본기 패턴을 듣고 지판에 바로 적용해 연습해 보세요. 현재 템포 <strong className="font-mono">{bpm} BPM</strong> · 완료 <strong className="font-mono">{completedIds.length}/{TUTORIALS.length}</strong>
            </p>
          </div>
          <div
            style={{ backgroundColor: theme.inset }}
            className="inline-flex rounded-lg p-0.5 self-start sm:self-auto"
          >
            {[
              { id: 'all', label: '전체' },
              { id: 'guitar', label: '기타' },
              { id: 'bass', label: '베이스' }
            ].map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilter(f.id)}
                style={{
                  backgroundColor: filter === f.id ? theme.surface : 'transparent',
                  color: filter === f.id ? theme.text : theme.textMuted
                }}
                className="px-3 py-1 rounded-md text-xs font-semibold cursor-pointer transition"
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <CleanSectionDropdown
          value={selectedId}
          items={dropdownItems}
          onChange={setSelectedId}
          theme={theme}
        />
      </div>

      <div className={selectedId === 'all' ? 'grid grid-cols-1 md:grid-cols-2 gap-4' : 'max-w-3xl mx-auto'}>
        {visibleTutorials.map((tut) => {
          const isDone = completedIds.includes(tut.id);
          const isPlaying = playingTutorialId === tut.id;
          return (
            <article
              key={tut.id}
              style={{
                backgroundColor: theme.surface,
                borderColor: isDone ? theme.playBorder : theme.border
              }}
              className="border rounded-xl p-5 flex flex-col gap-3.5"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1">
                  <div style={{ color: theme.textMuted }} className="flex flex-wrap items-center gap-2 text-[12px] font-medium">
                    <span>{tut.target === 'bass' ? '베이스' : tut.target === 'guitar' ? '기타' : '기타 · 베이스'}</span>
                    <span>·</span>
                    <span>{tut.level}</span>
                    <span>·</span>
                    <span className="font-mono">권장 {tut.bpm} BPM</span>
                  </div>
                  <h3 style={{ color: theme.text }} className="text-[15px] font-bold tracking-tight">
                    {tut.title}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => onToggleComplete(tut.id)}
                  style={{
                    backgroundColor: isDone ? theme.play : theme.inset,
                    color: isDone ? '#FFFFFF' : theme.textSub
                  }}
                  className="shrink-0 px-2.5 py-1 rounded-md text-[12px] font-semibold flex items-center gap-1 cursor-pointer transition"
                >
                  <Icon name="check" className="w-3.5 h-3.5" />
                  <span>{isDone ? '완료' : '체크'}</span>
                </button>
              </div>

              <p style={{ color: theme.textSub }} className="text-[13px] leading-relaxed">
                {tut.summary}
              </p>

              <pre
                style={{
                  backgroundColor: theme.tabBg,
                  borderColor: theme.border,
                  color: theme.text
                }}
                className="border rounded-lg px-3.5 py-2.5 text-[12px] font-mono overflow-x-auto leading-relaxed"
              >
                {tut.tab}
              </pre>

              <ul style={{ color: theme.textSub }} className="space-y-1.5 text-xs list-disc pl-4 leading-relaxed">
                {tut.tips.map((tip, i) => (
                  <li key={i}>{tip}</li>
                ))}
              </ul>

              <div
                style={{ borderColor: theme.border }}
                className="flex flex-wrap items-center gap-2 mt-auto pt-3 border-t"
              >
                <button
                  type="button"
                  onClick={() => onPlayDemo(tut)}
                  style={{
                    backgroundColor: isPlaying ? theme.danger : theme.play,
                    color: '#FFFFFF'
                  }}
                  className="flex-1 py-2 px-3 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer transition"
                >
                  <Icon name={isPlaying ? 'stop' : 'play'} className="w-3.5 h-3.5" />
                  <span>{isPlaying ? '정지' : `패턴 듣기 (${bpm} BPM)`}</span>
                </button>
                <button
                  type="button"
                  onClick={() => onPracticeOnBoard(tut)}
                  style={{
                    backgroundColor: theme.inset,
                    color: theme.text
                  }}
                  className="flex-1 py-2 px-3 rounded-lg text-xs font-semibold cursor-pointer transition hover:opacity-85"
                >
                  지판에서 연습 →
                </button>
              </div>
            </article>
          );
        })}
      </div>

      {selectedId !== 'all' && activeIdx >= 0 && (
        <div className="max-w-3xl mx-auto flex items-center justify-between pt-1">
          <button
            type="button"
            disabled={activeIdx <= 0}
            onClick={() => activeIdx > 0 && setSelectedId(filtered[activeIdx - 1].id)}
            style={{ backgroundColor: theme.surface, borderColor: theme.border, color: theme.text }}
            className="px-3 py-1.5 rounded-lg border text-xs font-medium disabled:opacity-30 flex items-center gap-1 cursor-pointer"
          >
            <Icon name="chevronLeft" className="w-3.5 h-3.5" />
            <span>이전</span>
          </button>
          <span style={{ color: theme.textMuted }} className="text-[12px] font-mono">
            {activeIdx + 1} / {filtered.length}
          </span>
          <button
            type="button"
            disabled={activeIdx >= filtered.length - 1}
            onClick={() => activeIdx < filtered.length - 1 && setSelectedId(filtered[activeIdx + 1].id)}
            style={{ backgroundColor: theme.surface, borderColor: theme.border, color: theme.text }}
            className="px-3 py-1.5 rounded-lg border text-xs font-medium disabled:opacity-30 flex items-center gap-1 cursor-pointer"
          >
            <span>다음</span>
            <Icon name="chevronRight" className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </div>
  );
}

/**
 * ========================================================================
 * 9. 스케일 도수 이론 페이지
 * ========================================================================
 */
function ScaleTheoryPage({
  theme,
  useFlats,
  bpm,
  section = 'scales',
  onChangeSection,
  playingTheoryScaleId,
  onToggleAccidentals,
  onPlayTheoryScale,
  onApplyScaleToBoard
}) {
  const [theoryRoot, setTheoryRoot] = useState(9);
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [selectedScaleId, setSelectedScaleId] = useState('minor-penta');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredScales = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return SCALES.filter((sc) => {
      const meta = SCALE_THEORY_META[sc.id];
      if (categoryFilter !== 'all' && meta?.category !== categoryFilter) return false;
      if (!q) return true;
      const degText = sc.intervals.map((iv) => getScaleIntervalDisplay(sc.id, iv)).join(' ').toLowerCase();
      return (
        sc.name.toLowerCase().includes(q) ||
        sc.en.toLowerCase().includes(q) ||
        degText.includes(q) ||
        (meta?.desc || '').toLowerCase().includes(q)
      );
    });
  }, [categoryFilter, searchQuery]);

  useEffect(() => {
    if (selectedScaleId === 'all') return;
    if (!filteredScales.some((sc) => sc.id === selectedScaleId) && filteredScales.length > 0) {
      setSelectedScaleId(filteredScales[0].id);
    }
  }, [filteredScales, selectedScaleId]);

  const rootName = getNoteName(theoryRoot, useFlats);

  const THEORY_ITEMS = [
    { id: 'overview', label: '1. 핵심 원리 & ♯/♭ 표기 안내', badge: '기초', desc: '이명동음 전환 원리' },
    { id: 'intervals', label: '2. 12반음 도수표', badge: '12음', desc: `기준 키 ${rootName} 기준 +0F ~ +11F` },
    { id: 'scales', label: '3. 스케일별 도수 구성 사전', badge: `${SCALES.length}개`, desc: '공식 · 간격 · 특징음 · 코드' },
    { id: 'compare', label: '4. 계열별 도수 비교표', badge: '비교', desc: '마이너/메이저 모드 차이 한눈에 보기' },
    { id: 'all', label: '전체 보기', badge: 'ALL', desc: '모든 이론 섹션 펼치기' }
  ];

  const scaleDropdownItems = useMemo(() => {
    const items = filteredScales.map((sc) => {
      const meta = SCALE_THEORY_META[sc.id] || {};
      const formula = sc.intervals.map((iv) => getScaleIntervalDisplay(sc.id, iv)).join(' ');
      return {
        id: sc.id,
        label: `${rootName} ${sc.name}`,
        badge: `${sc.intervals.length}음`,
        desc: `${meta.categoryLabel || ''} · ${formula}`
      };
    });
    if (filteredScales.length > 1) {
      items.push({ id: 'all', label: `전체 목록 보기 (${filteredScales.length}개)`, badge: 'ALL' });
    }
    return items;
  }, [filteredScales, rootName]);

  const showSection = (id) => section === 'all' || section === id;
  const displayedScales = selectedScaleId === 'all'
    ? filteredScales
    : filteredScales.filter((sc) => sc.id === selectedScaleId);
  const activeScaleIdx = selectedScaleId === 'all' ? -1 : filteredScales.findIndex((sc) => sc.id === selectedScaleId);

  return (
    <div className="space-y-4">
      <section
        style={{ backgroundColor: theme.surface, borderColor: theme.border }}
        className="border rounded-xl p-4 space-y-3"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <h2 style={{ color: theme.text }} className="text-base font-bold tracking-tight">
              스케일 &amp; 도수(Interval) 이론
            </h2>
            <p style={{ color: theme.textSub }} className="text-xs mt-0.5">
              기준 키를 바꾸며 도수 공식과 모드별 색채 차이를 비교해 보세요.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <div
              style={{ backgroundColor: theme.inset }}
              className="flex items-center gap-1.5 rounded-lg px-2.5 py-1"
            >
              <span style={{ color: theme.textMuted }} className="text-[12px] font-medium">기준 키</span>
              <select
                value={theoryRoot}
                onChange={(e) => setTheoryRoot(Number(e.target.value))}
                style={{ color: theme.text, backgroundColor: 'transparent' }}
                className="font-mono text-xs font-bold cursor-pointer focus:outline-none"
              >
                {Array.from({ length: 12 }, (_, pc) => (
                  <option key={pc} value={pc} style={{ backgroundColor: theme.surface, color: theme.text }}>
                    {getNoteName(pc, useFlats)}
                  </option>
                ))}
              </select>
            </div>
            <button
              type="button"
              onClick={onToggleAccidentals}
              style={{
                backgroundColor: useFlats ? theme.goldSoft : theme.inset,
                borderColor: useFlats ? theme.goldBorder : theme.border,
                color: useFlats ? theme.goldText : theme.text
              }}
              className="px-2.5 py-1.5 rounded-lg border text-xs font-mono font-semibold cursor-pointer"
            >
              {useFlats ? '♭ 플랫' : '♯ 샵'}
            </button>
          </div>
        </div>

        <CleanSectionDropdown
          value={section}
          items={THEORY_ITEMS}
          onChange={onChangeSection}
          theme={theme}
        />
      </section>

      {showSection('overview') && (
        <section
          style={{ backgroundColor: theme.surface, borderColor: theme.border }}
          className="border rounded-xl p-5 space-y-3"
        >
          <h3 style={{ color: theme.text }} className="text-sm font-bold">1. 핵심 원리 &amp; ♯/♭ 표기 안내</h3>
          <p style={{ color: theme.textSub }} className="text-[13px] leading-relaxed">
            모든 스케일은 기준 루트음(<strong style={{ color: theme.text }} className="font-mono">{rootName}</strong>)으로부터 반음(1프렛) 단위로 몇 칸 떨어져 있는지를 뜻하는 <strong style={{ color: theme.text }}>도수(Interval)</strong> 조합입니다. 키가 달라져도 지판 위 패턴과 도수 공식은 변하지 않습니다.
          </p>
          <div
            style={{ backgroundColor: theme.tabBg, borderColor: theme.border }}
            className="border rounded-lg p-3.5 space-y-2 text-xs"
          >
            <p style={{ color: theme.textSub }} className="leading-relaxed">
              <strong style={{ color: theme.text }}>참고:</strong> 자연음(C·D·E·F·G·A·B)에는 임시표가 없어 ♯/♭ 전환 시 이름이 바뀌지 않습니다. 아래 5개 이명동음만 전환됩니다.
            </p>
            <div className="flex flex-wrap gap-2 font-mono text-xs">
              {[1, 3, 6, 8, 10].map((pc) => (
                <span
                  key={pc}
                  style={{ backgroundColor: theme.surface, borderColor: theme.border }}
                  className="px-2.5 py-1 rounded border"
                >
                  <span style={{ color: !useFlats ? theme.accent : theme.textMuted, fontWeight: !useFlats ? 700 : 400 }}>
                    {SHARP_NOTES[pc]}
                  </span>
                  <span style={{ color: theme.textMuted }} className="mx-1">/</span>
                  <span style={{ color: useFlats ? theme.accent : theme.textMuted, fontWeight: useFlats ? 700 : 400 }}>
                    {FLAT_NOTES[pc]}
                  </span>
                </span>
              ))}
            </div>
          </div>
        </section>
      )}

      {showSection('intervals') && (
        <section
          style={{ backgroundColor: theme.surface, borderColor: theme.border }}
          className="border rounded-xl p-5 space-y-3"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 style={{ color: theme.text }} className="text-sm font-bold">
              2. 12반음 도수표 <span style={{ color: theme.accent }} className="font-mono">({rootName} 기준)</span>
            </h3>
            <span style={{ color: theme.textMuted }} className="text-[12px]">1프렛 = 반음(+1F) · 12프렛 = 옥타브</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-2.5">
            {INTERVAL_REFERENCE.map((item) => {
              const pc = (theoryRoot + item.semitone) % 12;
              const isRoot = item.semitone === 0;
              return (
                <div
                  key={item.semitone}
                  style={{
                    backgroundColor: isRoot ? theme.accentSoft : theme.surfaceAlt,
                    borderColor: isRoot ? theme.accentBorder : theme.border
                  }}
                  className="border rounded-lg p-3 space-y-1"
                >
                  <div className="flex items-center justify-between font-mono text-[12px]">
                    <span style={{ color: isRoot ? theme.accent : theme.text }} className="font-bold">
                      {item.symbol}
                    </span>
                    <span style={{ color: theme.textMuted }}>+{item.semitone}F</span>
                  </div>
                  <div className="flex items-baseline justify-between">
                    <span style={{ color: theme.text }} className="font-mono text-sm font-bold">
                      {getNoteName(pc, useFlats)}
                    </span>
                    <span style={{ color: theme.textMuted }} className="text-[11px]">{item.role}</span>
                  </div>
                  <div style={{ color: theme.text }} className="text-[12px] font-semibold">{item.ko}</div>
                  <p style={{ color: theme.textSub }} className="text-[11.5px] leading-snug">{item.mood}</p>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {showSection('scales') && (
        <section
          style={{ backgroundColor: theme.surface, borderColor: theme.border }}
          className="border rounded-xl p-5 space-y-3.5"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <h3 style={{ color: theme.text }} className="text-sm font-bold">
              3. 스케일별 도수 구성 사전 <span style={{ color: theme.textMuted }} className="font-mono text-xs font-normal">({filteredScales.length}/{SCALES.length})</span>
            </h3>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="스케일·도수 검색 (예: 도리안, b5)"
              style={{
                backgroundColor: theme.inset,
                borderColor: theme.border,
                color: theme.text
              }}
              className="w-full sm:w-56 border rounded-lg px-3 py-1.5 text-xs focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-12 gap-2">
            <div className="sm:col-span-4">
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                style={{ backgroundColor: theme.surface, borderColor: theme.border, color: theme.text }}
                className="w-full h-[38px] border rounded-lg px-2.5 text-xs font-medium cursor-pointer focus:outline-none"
              >
                <option value="all">카테고리: 전체</option>
                <option value="penta">펜타토닉 · 블루스</option>
                <option value="diatonic">메이저 · 마이너</option>
                <option value="mode">교회 모드 (7모드)</option>
                <option value="exotic">특수 · 이국적</option>
              </select>
            </div>
            <div className="sm:col-span-8">
              <CleanSectionDropdown
                value={selectedScaleId}
                items={scaleDropdownItems}
                onChange={setSelectedScaleId}
                theme={theme}
              />
            </div>
          </div>

          {filteredScales.length === 0 ? (
            <p style={{ color: theme.textMuted }} className="text-xs text-center py-8">검색 결과가 없습니다.</p>
          ) : (
            <div className={selectedScaleId === 'all' ? 'grid grid-cols-1 md:grid-cols-2 gap-3' : 'max-w-3xl mx-auto'}>
              {displayedScales.map((sc) => {
                const meta = SCALE_THEORY_META[sc.id] || {};
                const playKey = `${theoryRoot}:${sc.id}`;
                const isPlaying = playingTheoryScaleId === playKey;
                const charSet = new Set(meta.charSemitones || []);
                const intervalSet = new Set(sc.intervals);

                return (
                  <article
                    key={sc.id}
                    style={{ backgroundColor: theme.surfaceAlt, borderColor: theme.border }}
                    className="border rounded-xl p-4 flex flex-col gap-3"
                  >
                    <div>
                      <div style={{ color: theme.textMuted }} className="text-[12px] font-medium mb-0.5">
                        {meta.categoryLabel} · {sc.intervals.length}음계
                      </div>
                      <h4 style={{ color: theme.text }} className="text-[15px] font-bold">
                        {rootName} {sc.name}
                        <span style={{ color: theme.textMuted }} className="text-xs font-normal ml-1.5">{sc.en}</span>
                      </h4>
                    </div>

                    <div className="grid grid-cols-6 sm:grid-cols-12 gap-1">
                      {Array.from({ length: 12 }, (_, iv) => {
                        const active = intervalSet.has(iv);
                        const isRoot = iv === 0;
                        const isChar = charSet.has(iv);
                        return (
                          <div
                            key={iv}
                            style={{
                              backgroundColor: !active
                                ? 'transparent'
                                : isRoot
                                ? theme.accent
                                : isChar
                                ? theme.goldSoft
                                : theme.inset,
                              borderColor: !active
                                ? theme.border
                                : isRoot
                                ? theme.accent
                                : isChar
                                ? theme.goldBorder
                                : theme.borderStrong,
                              color: !active
                                ? theme.textMuted
                                : isRoot
                                ? '#FFFFFF'
                                : isChar
                                ? theme.goldText
                                : theme.text,
                              opacity: active ? 1 : 0.45
                            }}
                            className="border rounded py-1 text-center font-mono leading-tight"
                          >
                            <div className="text-[11px] font-bold">{getScaleIntervalDisplay(sc.id, iv)}</div>
                            <div className="text-[11px] opacity-85">{getNoteName((theoryRoot + iv) % 12, useFlats)}</div>
                          </div>
                        );
                      })}
                    </div>

                    <div style={{ color: theme.textSub }} className="text-xs space-y-1">
                      <div>
                        <strong style={{ color: theme.text }}>간격:</strong> {meta.steps}{' '}
                        <span style={{ color: theme.textMuted }} className="font-mono text-[11.5px]">({meta.stepNumbers})</span>
                      </div>
                      <div>
                        <strong style={{ color: theme.text }}>특징음:</strong> {meta.charLabel} ·{' '}
                        <strong style={{ color: theme.text }}>추천 코드:</strong> {meta.chordFit}
                      </div>
                    </div>

                    <p style={{ color: theme.textSub }} className="text-[13px] leading-relaxed">{meta.desc}</p>

                    <div className="flex items-center gap-2 mt-auto pt-1">
                      <button
                        type="button"
                        onClick={() => onPlayTheoryScale(theoryRoot, sc.id)}
                        style={{
                          backgroundColor: isPlaying ? theme.danger : theme.play,
                          color: '#FFFFFF'
                        }}
                        className="flex-1 py-2 px-3 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <Icon name={isPlaying ? 'stop' : 'play'} className="w-3.5 h-3.5" />
                        <span>{isPlaying ? '정지' : `듣기 (${bpm} BPM)`}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onApplyScaleToBoard(theoryRoot, sc.id)}
                        style={{ backgroundColor: theme.surface, borderColor: theme.border, color: theme.text }}
                        className="flex-1 py-2 px-3 rounded-lg border text-xs font-semibold cursor-pointer"
                      >
                        지판에 적용 →
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          {selectedScaleId !== 'all' && activeScaleIdx >= 0 && filteredScales.length > 1 && (
            <div className="max-w-3xl mx-auto flex items-center justify-between pt-1">
              <button
                type="button"
                disabled={activeScaleIdx <= 0}
                onClick={() => activeScaleIdx > 0 && setSelectedScaleId(filteredScales[activeScaleIdx - 1].id)}
                style={{ backgroundColor: theme.surface, borderColor: theme.border, color: theme.text }}
                className="px-3 py-1.5 rounded-lg border text-xs font-medium disabled:opacity-30 cursor-pointer flex items-center gap-1"
              >
                <Icon name="chevronLeft" className="w-3.5 h-3.5" />
                이전
              </button>
              <span style={{ color: theme.textMuted }} className="text-[12px] font-mono">
                {activeScaleIdx + 1} / {filteredScales.length}
              </span>
              <button
                type="button"
                disabled={activeScaleIdx >= filteredScales.length - 1}
                onClick={() => activeScaleIdx < filteredScales.length - 1 && setSelectedScaleId(filteredScales[activeScaleIdx + 1].id)}
                style={{ backgroundColor: theme.surface, borderColor: theme.border, color: theme.text }}
                className="px-3 py-1.5 rounded-lg border text-xs font-medium disabled:opacity-30 cursor-pointer flex items-center gap-1"
              >
                다음
                <Icon name="chevronRight" className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </section>
      )}

      {showSection('compare') && (
        <section
          style={{ backgroundColor: theme.surface, borderColor: theme.border }}
          className="border rounded-xl p-5 space-y-5"
        >
          <div>
            <h3 style={{ color: theme.text }} className="text-sm font-bold">4. 계열별 도수 비교표</h3>
            <p style={{ color: theme.textSub }} className="text-xs mt-0.5">
              기준 스케일과 달라지는 변화음만 테라코타/골드 톤으로 표시합니다.
            </p>
          </div>
          {SCALE_COMPARISON_GROUPS.map((group) => {
            const baseSet = new Set(getScaleById(group.baseId).intervals);
            return (
              <div key={group.title} className="space-y-2">
                <div style={{ color: theme.text }} className="text-xs font-semibold">{group.title}</div>
                <div style={{ borderColor: theme.border }} className="overflow-x-auto border rounded-lg">
                  <table className="w-full border-collapse min-w-[520px] text-left">
                    <thead>
                      <tr style={{ backgroundColor: theme.inset, borderColor: theme.border }} className="border-b text-[12px] font-mono">
                        <th style={{ color: theme.textSub }} className="py-2 px-3 font-sans font-semibold">스케일</th>
                        {group.degrees.map((d) => (
                          <th key={d.iv} style={{ color: theme.textMuted }} className="py-2 px-1.5 text-center font-medium">
                            {d.label}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {group.ids.map((id) => {
                        const sc = getScaleById(id);
                        const ivSet = new Set(sc.intervals);
                        const isBase = id === group.baseId;
                        return (
                          <tr
                            key={id}
                            style={{
                              borderColor: theme.border,
                              backgroundColor: isBase ? theme.surfaceAlt : 'transparent'
                            }}
                            className="border-b last:border-b-0"
                          >
                            <td style={{ color: theme.text }} className="py-2 px-3 text-xs font-semibold whitespace-nowrap">
                              {sc.name.split(' (')[0]}
                              {isBase && (
                                <span style={{ color: theme.textMuted }} className="ml-1.5 text-[11px] font-normal">
                                  기준
                                </span>
                              )}
                            </td>
                            {group.degrees.map((d) => {
                              const has = ivSet.has(d.iv);
                              const isDiff = has && !baseSet.has(d.iv);
                              return (
                                <td key={d.iv} className="py-2 px-1.5 text-center font-mono text-[12px]">
                                  {has ? (
                                    <span
                                      style={{
                                        backgroundColor: d.iv === 0
                                          ? theme.accent
                                          : isDiff
                                          ? theme.goldSoft
                                          : theme.inset,
                                        color: d.iv === 0
                                          ? '#FFFFFF'
                                          : isDiff
                                          ? theme.goldText
                                          : theme.text,
                                        borderColor: isDiff ? theme.goldBorder : 'transparent'
                                      }}
                                      className={`inline-flex items-center justify-center w-6 h-6 rounded-full font-bold ${
                                        isDiff ? 'border' : ''
                                      }`}
                                    >
                                      {d.label}
                                    </span>
                                  ) : (
                                    <span style={{ color: theme.borderStrong }}>·</span>
                                  )}
                                </td>
                              );
                            })}
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            );
          })}
        </section>
      )}
    </div>
  );
}

/**
 * ========================================================================
 * 10. 워크스페이스 사용 가이드 페이지
 * ========================================================================
 */

/**
 * 가이드 > 화면별 사용법 데이터 (패널마다 버튼 하나하나의 역할)
 */
const GUIDE_MANUAL = [
  {
    id: 'topbar',
    title: '상단 바',
    where: '모든 화면 맨 위',
    summary: '페이지 이동, 악기 선택, 메트로놈, 테마, 음소거를 다룹니다.',
    items: [
      ['지판 · 테크닉 · 이론 · 가이드', '페이지를 전환합니다. 지판에서 만든 설정(레이어·튜닝·박스)은 다른 페이지에 다녀와도 그대로 유지됩니다.'],
      ['6현 기타 · 4현 베이스 · 5현 베이스', '악기를 바꿉니다. 튜닝은 그 악기의 표준 튜닝으로 돌아가고 선택한 음은 해제되지만, 스케일 레이어는 유지되고 포지션 박스는 새 튜닝에 맞게 다시 계산됩니다.'],
      ['● 100 BPM', '독립 메트로놈을 켜고 끕니다. 점이 박자마다 깜빡이고 4박의 첫 박은 다른 색으로 표시됩니다. 템포는 포지션 블럭의 BPM과 같은 값을 씁니다.'],
      ['달 / 해 아이콘', '라이트 · 다크 테마를 바꿉니다. 선택은 브라우저에 저장되어 다음 방문 때도 유지됩니다.'],
      ['스피커 아이콘', '앱 전체 소리를 끕니다(메트로놈, 블럭 재생, 패턴 듣기, 클릭 소리 모두). 빨간 아이콘이면 음소거 상태입니다.']
    ]
  },
  {
    id: 'sections',
    title: '섹션 선택 드롭다운',
    where: '지판 페이지 상단 (PC)',
    summary: '많은 패널 중 지금 필요한 것만 골라 보는 메뉴입니다.',
    items: [
      ['전체 보기', '튜닝, 지판, 포지션 블럭, 스케일 오버레이, 분석 패널을 모두 펼칩니다. 기본값입니다.'],
      ['지판만 집중 보기', '다른 패널을 접고 지판만 크게 봅니다. 연습 중 화면을 단순하게 쓰고 싶을 때 좋습니다.'],
      ['개별 패널', '오버레이 · 포지션 박스 · 튜닝 · 분석 중 하나만 지판과 함께 봅니다.'],
      ['‹ › 화살표', '드롭다운 옆 화살표로 섹션을 순서대로 넘깁니다.'],
      ['오른쪽 색 칩', '지금 켜진 스케일 레이어와 강조 중인 박스 범위(BOX 5–8F)를 요약해서 보여줍니다.']
    ]
  },
  {
    id: 'tuning',
    title: '튜닝 & 표시 옵션',
    where: '지판 위 첫 번째 패널',
    summary: '줄 음정과 지판에 음을 어떻게 표시할지 정합니다.',
    items: [
      ['튜닝 프리셋', 'Standard, Drop D, 반음 내림, Open G, DADGAD 등 악기별 프리셋을 고릅니다. 고르는 즉시 지판 전체가 다시 계산됩니다.'],
      ['−1 / +1', '모든 줄을 한꺼번에 반음씩 내리거나 올립니다. 악기 음역 한계에 닿으면 더 이상 움직이지 않고 안내가 뜹니다.'],
      ['줄별 − / +', '한 줄만 반음씩 조정합니다. 프리셋과 달라지면 이름이 "커스텀 튜닝"으로 바뀝니다.'],
      ['♯ 샵 표기 / ♭ 플랫 표기', 'F# ↔ Gb처럼 임시표가 붙는 음의 이름 표기만 바꿉니다. 위치와 소리는 같습니다.'],
      ['음이름 · 도수 · 점', '마커 안에 무엇을 쓸지 고릅니다. 음이름(C, D…), 도수(R, b3, 5…), 점(글자 없이 위치만). 도수 모드는 스케일 모양을 외울 때 특히 유용합니다.'],
      ['전체 · 공통음 · 차이음', '레이어가 2개 이상일 때 어떤 음을 보일지 고릅니다. 전체 = 모든 레이어의 음, 공통음 = 두 개 이상 레이어에 겹치는 음만, 차이음 = 한 레이어에만 있는 음만(그 스케일의 고유 색채음).'],
      ['R 강조', '루트음을 굵은 테두리의 둥근 사각형으로 강조합니다. 끄면 루트도 일반 원으로 표시됩니다.'],
      ['왼손', '지판을 좌우로 뒤집어 왼손잡이 시점으로 보여줍니다. 튜닝 칸이 오른쪽으로 갑니다.']
    ]
  },
  {
    id: 'board',
    title: '지판',
    where: '화면 가운데',
    summary: '스케일 음이 1~24프렛과 개방현(N) 위에 표시됩니다.',
    items: [
      ['음 누르기', '누른 음의 음이름 · 줄 · 프렛 · 도수가 지판 위 정보 칸에 고정 표시됩니다. 같은 이름의 다른 옥타브 위치는 점선 테두리로 함께 보입니다.'],
      ['빈칸 누르기', '스케일에 없는 칸도 누를 수 있습니다. 마우스를 올리면 그 자리의 음이름이 살짝 보이고, 누르면 정보 칸에 표시됩니다.'],
      ['위치 보기 / X', '정보 칸의 "위치 보기"는 선택한 음이 화면 밖에 있을 때 그 위치로 스크롤합니다. X는 선택을 해제합니다.'],
      ['클릭 소리 켬 / 끔', '켜면 음을 누를 때마다 그 음이 울립니다. 기본은 꺼짐이며 선택은 저장됩니다.'],
      ['2단(12+12) / 한 줄', '2단은 1~12프렛과 13~24프렛을 위아래 두 줄로 나눠 스크롤 없이 전체를 봅니다. 한 줄은 실제 지판처럼 가로로 이어지고 좌우로 스크롤합니다. 화면이 좁으면(1200px 미만) 자동으로 2단이 됩니다.'],
      ['로즈우드 / 메이플', '지판 나무 색을 바꿉니다. 메이플은 밝은 지판이라 밝은 방에서 보기 편합니다.'],
      ['이동 1F · 5F · 9F …', '한 줄 보기에서 해당 프렛 근처로 바로 스크롤합니다.'],
      ['줄 이름 드롭다운 (E4 ▾)', '지판 왼쪽(왼손 모드면 오른쪽)에서 그 줄의 개방현 음정을 직접 고릅니다. 줄별 − / + 와 같은 기능입니다.'],
      ['N 칸', '너트 위 개방현(0프렛)입니다. 0프렛 칸을 따로 두지 않고 너트 위에 바로 표시합니다.'],
      ['흐려진 음', '포지션 박스를 고르면 박스 범위 밖의 음은 흐리게, 범위 안은 진하게 보이고 프렛 번호 칸도 강조됩니다.']
    ]
  },
  {
    id: 'box',
    title: '포지션 블럭 & 반복 재생',
    where: '지판 바로 아래 패널',
    summary: '연습할 손 위치(박스)를 고르고, 그 안의 음을 박자에 맞춰 무한 반복합니다.',
    items: [
      ['전체 · 5포지션 · 3NPS', '전체는 박스를 끄고 지판 전체를 보여줍니다. 5포지션은 펜타토닉식 3~5프렛 박스, 3NPS는 줄마다 3음씩 치는 넓은 박스입니다.'],
      ['Box / Pos 버튼', '첫 번째 레이어(L1)의 루트와 스케일 기준으로 계산된 박스입니다. 같은 모양이 12프렛마다 반복되기 때문에 같은 이름이 두 번 나올 수 있고, 옆의 프렛 범위로 구분합니다. "N–3"처럼 N으로 시작하면 개방현을 포함한 오픈 포지션입니다.'],
      ['범위 드롭다운 (5–8F ▾)', '시작 · 끝 프렛을 직접 정합니다. 정해진 박스에 없는 구간을 연습할 때 씁니다.'],
      ['블럭 반복 재생 · Space', '박스 안의 음을 한 음씩 정지할 때까지 반복합니다. 지금 울리는 음은 지판에서 초록색으로 커집니다. 박스를 고르지 않은 상태(전체)에서는 재생되지 않습니다.'],
      ['− BPM + · TAP', '−/+는 2 BPM씩 조절합니다(40~240). TAP은 원하는 박자에 맞춰 2번 이상 누르면 그 간격으로 템포를 맞춥니다.'],
      ['4분 · 8분 · 3연 · 16분', '한 박에 몇 음을 칠지 정합니다(1음 · 2음 · 3음 · 4음). BPM은 그대로 두고 비트만 올려 속도를 단계적으로 높일 수 있습니다.'],
      ['↑ 상행 · ↓ 하행 · ↑↓ 왕복', '박스 안의 음을 낮은 음부터 올라갈지, 높은 음부터 내려올지, 오르내릴지 고릅니다.'],
      ['박자 클릭', '블럭 재생 중에 메트로놈 클릭을 함께 울립니다. 끄면 음만 들립니다.'],
      ['개방현 포함', '박스가 1프렛(또는 N)에서 시작할 때만 나타납니다. 켜면 개방현도 재생 순서에 들어갑니다.'],
      ['블럭 내 N음', '지금 설정으로 재생될 음의 개수입니다. 공통음 · 차이음 필터를 켜면 보이는 음만 재생되어 개수가 줄어듭니다.']
    ]
  },
  {
    id: 'layers',
    title: '스케일 오버레이',
    where: '포지션 블럭 아래 왼쪽 (모바일: 스케일 탭)',
    summary: '최대 4개의 스케일을 색깔별로 겹쳐 비교합니다.',
    items: [
      ['레이어 추가', '새 스케일 레이어를 만듭니다. 최대 4개까지입니다(제목 옆 2/4 표시).'],
      ['추천 조합', '자주 비교하는 두 스케일(예: A 마이너 펜타 + 도리안)을 한 번에 세팅합니다. 기존 레이어는 이 조합으로 바뀝니다.'],
      ['색 동그라미', '눌러서 레이어 색을 바꿉니다. 팔레트 밖을 누르거나 Esc로 닫습니다.'],
      ['루트 · 스케일 선택', '레이어의 기준음(A, C…)과 스케일 종류(마이너 펜타, 도리안, 하모닉 마이너 등)를 고릅니다.'],
      ['▶ 재생', '그 스케일을 루트부터 한 옥타브 올라갔다 내려오며 들려줍니다. 다시 누르면 멈춥니다.'],
      ['S (솔로)', '이 레이어만 지판에 보입니다. 다시 누르면 모든 레이어가 돌아옵니다.'],
      ['눈 아이콘', '이 레이어를 잠시 숨기거나 다시 보입니다. 설정은 그대로 남습니다.'],
      ['휴지통', '레이어를 삭제합니다.'],
      ['구성음 칩 (C · b3)', '레이어의 음이름과 도수를 나란히 보여줍니다. 블럭 재생 중에는 지금 울리는 음의 칩이 초록색으로 바뀝니다.'],
      ['L1이 기준', '맨 위 레이어(L1)가 포지션 박스 계산의 기준입니다. 박스 기준을 바꾸려면 L1의 루트 · 스케일을 바꾸세요.']
    ]
  },
  {
    id: 'analysis',
    title: '공통음 & 이론 분석',
    where: '포지션 블럭 아래 오른쪽 (모바일: 분석 탭)',
    summary: '켜진 레이어들을 비교해 솔로의 기준이 될 음을 찾아줍니다.',
    items: [
      ['공통 타겟 노트', '보이는 모든 레이어에 공통으로 들어 있는 음입니다. 스케일을 바꿔 가며 연주할 때 안전하게 착지할 수 있는 음입니다.'],
      ['전체 · 공통 · 차이', '튜닝 패널의 표시 필터와 같은 버튼입니다. 여기서 바꿔도 지판 표시가 함께 바뀝니다.'],
      ['레이어별 구성음', '각 레이어의 음이름과 도수를 루트부터 순서대로 보여줍니다.'],
      ['고유 색채음', '그 레이어에만 있는 음입니다. 예: A 마이너 펜타 대비 A 도리안의 고유 색채음은 B와 F#입니다. 이 음을 강조하면 그 스케일 특유의 분위기가 납니다.']
    ]
  },
  {
    id: 'pages',
    title: '테크닉 · 이론 페이지',
    where: '상단 메뉴',
    summary: '주법 연습과 스케일 이론을 지판과 연결해서 공부합니다.',
    items: [
      ['테크닉: 전체 · 기타 · 베이스', '악기에 맞는 테크닉만 걸러 봅니다.'],
      ['테크닉: 탭 악보와 팁', '각 테크닉의 연습 탭과 핵심 요령 3가지를 보여줍니다.'],
      ['테크닉: 패턴 듣기', '탭 악보의 음을 현재 BPM으로 들려줍니다.'],
      ['테크닉: 지판에서 연습 →', '그 테크닉에 맞는 스케일 · 박스 범위 · 권장 BPM을 세팅하고 지판으로 이동합니다. 베이스 전용 테크닉이면 베이스로, 기타 전용이면 기타로 바꿔 줍니다.'],
      ['테크닉: 체크', '연습을 마친 항목에 완료 표시를 합니다. 완료 개수(예: 3/8)는 브라우저에 저장됩니다.'],
      ['이론: 기준 키 · ♯/♭', '오른쪽 위에서 기준 키를 바꾸면 도수표와 스케일 사전이 그 키로 다시 표시됩니다.'],
      ['이론: 4개 섹션', '♯/♭ 표기 원리, 12반음 도수표, 스케일별 도수 사전(검색 · 카테고리 필터), 계열별 도수 비교표로 구성됩니다.'],
      ['이론: 듣기 · 지판에 적용 →', '스케일 사전에서 그 스케일을 들어보거나, 지판의 첫 레이어로 바로 적용합니다.']
    ]
  },
  {
    id: 'mobile',
    title: '모바일 화면',
    where: '휴대폰 (폭 768px 미만)',
    summary: '같은 기능을 한 손으로 쓰기 좋게 탭으로 나눴습니다.',
    items: [
      ['아래 탭: 지판 · 스케일 · 튜닝 · 분석 · 테크닉', '화면 아래 탭으로 패널을 오갑니다. 스케일 = 오버레이, 튜닝 = 튜닝 & 표시 옵션, 분석 = 공통음 분석입니다.'],
      ['위쪽 이론 · 가이드 버튼', '이론 · 가이드 페이지는 헤더의 버튼으로 엽니다. 한 번 더 누르면 지판으로 돌아갑니다.'],
      ['위쪽 BPM 숫자 버튼', 'PC의 BPM 버튼과 같은 독립 메트로놈입니다.'],
      ['지판 아래 패널 선택', '지판 탭에서 지판 아래에 포지션 박스 · 오버레이 요약 · 분석 중 무엇을 붙여 볼지 고르거나, 모두 접어 지판에 집중할 수 있습니다.'],
      ['2단 / 스크롤', '휴대폰에서는 2단(12+12)이 기본입니다. 실제 지판처럼 보고 싶으면 스크롤로 바꾸세요.'],
      ['아래 정보 줄', '음을 누르면 화면 아래에 음이름 · 위치 · 도수가 표시되고, "위치" 버튼으로 그 자리로 이동합니다.']
    ]
  }
];

const GUIDE_SHORTCUTS = [
  ['Space', '포지션 블럭 반복 재생 시작 / 정지. 버튼을 누른 직후에도 동작하며, 입력창이나 선택 메뉴에 커서가 있을 때는 무시됩니다.'],
  ['Esc', '열려 있는 레이어 색상 팔레트를 닫습니다.'],
  ['Tab · Enter', '키보드만으로 버튼을 옮겨 다니며 누를 수 있습니다. 지판 음도 "3번 줄 5프렛 C · b3"처럼 화면 낭독기가 읽을 수 있습니다.']
];

const GUIDE_SAVED_SETTINGS = {
  saved: ['라이트 / 다크 테마', '지판 마감 (로즈우드 / 메이플)', '클릭 소리 켬 / 끔', '테크닉 완료 체크'],
  notSaved: ['스케일 레이어', '튜닝', '포지션 박스 · 비트 · 방향', 'BPM']
};

function WorkspaceGuidePage({ theme, woodFinish, onGoToWorkspace, onGoToTheory, onApplyRoutine }) {
  const [section, setSection] = useState('quick-start');
  const [manualPanel, setManualPanel] = useState('topbar');
  const [openFaqIdx, setOpenFaqIdx] = useState(0);
  const [glossaryCat, setGlossaryCat] = useState('all');
  const [glossaryQuery, setGlossaryQuery] = useState('');

  const wood = WOOD_THEMES[woodFinish] || WOOD_THEMES.rosewood;

  const filteredGlossary = useMemo(() => {
    const q = glossaryQuery.trim().toLowerCase();
    return GLOSSARY_TERMS.filter((item) => {
      if (glossaryCat !== 'all' && item.cat !== glossaryCat) return false;
      if (!q) return true;
      return item.term.toLowerCase().includes(q) || item.desc.toLowerCase().includes(q);
    });
  }, [glossaryCat, glossaryQuery]);

  const PRACTICE_ROUTINES = [
    {
      id: 'penta-box1',
      label: '입문',
      title: '펜타토닉 Box 1 워밍업',
      subtitle: 'A 마이너 펜타 · 5–8F · 8분 왕복 · 85 BPM',
      desc: '가장 많이 쓰이는 5~8프렛 기본 블럭을 8비트 박자로 오르내리며 손가락 독립성과 피킹 감각을 익힙니다.',
      config: {
        instrument: 'guitar',
        layers: [{ root: 9, scaleId: 'minor-penta', colorIndex: 0 }],
        boxFormatMode: 'five-box',
        positionBox: { enabled: true, start: 5, end: 8 },
        subdivision: '8bit',
        direction: 'updown',
        bpm: 85,
        withClick: true,
        includeOpen: false
      }
    },
    {
      id: 'overlay-blues',
      label: '솔로 확장',
      title: '펜타토닉 + 블루스 오버레이',
      subtitle: '공통음/차이음 비교 · 5–8F · 3연음 · 92 BPM',
      desc: '마이너 펜타토닉 위에 블루스 스케일을 겹쳐 b5(블루노트)의 위치와 솔로 연결 포인트를 익힙니다.',
      config: {
        instrument: 'guitar',
        layers: [
          { root: 9, scaleId: 'minor-penta', colorIndex: 0 },
          { root: 9, scaleId: 'blues', colorIndex: 1 }
        ],
        boxFormatMode: 'five-box',
        positionBox: { enabled: true, start: 5, end: 8 },
        subdivision: 'triplet',
        direction: 'updown',
        bpm: 92,
        withClick: true,
        includeOpen: false
      }
    },
    {
      id: 'speed-3nps',
      label: '속주 · 중급',
      title: '3NPS 16비트 빌드업',
      subtitle: 'A 내추럴 마이너 · 5–9F · 16분 상행 · 76 BPM',
      desc: '줄당 3음(3NPS) 포지션에서 정박 클릭과 함께 얼터네이트 피킹 정확도를 높입니다.',
      config: {
        instrument: 'guitar',
        layers: [{ root: 9, scaleId: 'minor', colorIndex: 2 }],
        boxFormatMode: 'three-nps',
        positionBox: { enabled: true, start: 5, end: 9 },
        subdivision: '16bit',
        direction: 'up',
        bpm: 76,
        withClick: true,
        includeOpen: false
      }
    },
    {
      id: 'bass-groove',
      label: '베이스',
      title: '4현 베이스 1–4F 그루브',
      subtitle: 'E 도리안 · 개방현 포함 · 8분 왕복 · 90 BPM',
      desc: '너트 위 개방현과 1~4프렛 저음역 포지션을 함께 묶어 펑크·록 베이스 라인의 기초를 다집니다.',
      config: {
        instrument: 'bass4',
        layers: [{ root: 4, scaleId: 'dorian', colorIndex: 4 }],
        boxFormatMode: 'five-box',
        positionBox: { enabled: true, start: 1, end: 4 },
        subdivision: '8bit',
        direction: 'updown',
        bpm: 90,
        withClick: true,
        includeOpen: true
      }
    }
  ];

  const FAQS = [
    {
      q: '♯ / ♭ 버튼을 눌렀는데 지판에서 바뀌는 게 없는 것 같아요.',
      a: '자연음(C·D·E·F·G·A·B)에는 임시표가 없어 표기가 바뀌지 않습니다. A 도리안의 F#↔Gb처럼 임시표가 붙는 음이 있을 때 "음이름" 모드에서 전환됩니다.'
    },
    {
      q: '지판의 프렛을 클릭했는데 소리가 나지 않아요.',
      a: '기본값은 무음이에요. 지판 카드 위쪽의 "클릭 소리" 버튼을 켜면 음을 누를 때마다 소리가 납니다. 스케일 전체는 재생 버튼이나 스페이스바(Space)로 블럭 반복 재생을 켜서 들을 수 있어요.'
    },
    {
      q: '0번 프렛 칸이 안 보이는데 개방현은 어떻게 보나요?',
      a: '실제 기타·베이스 감각을 살리기 위해 0번 프렛 칸 대신 아이보리 너트(N) 바로 위에 개방현 마커를 직접 표시합니다.'
    },
    {
      q: '키보드 단축키가 있나요?',
      a: 'Space로 포지션 블럭 반복 재생을 시작/정지하고, Esc로 색상 팔레트를 닫습니다. 자세한 내용은 "단축키 & 저장되는 설정" 섹션을 보세요.'
    },
    {
      q: '블럭 반복 재생을 눌러도 소리가 나지 않아요.',
      a: '포지션 블럭에서 "전체"가 선택되어 있으면 재생할 범위가 없어 동작하지 않습니다. 5포지션이나 3NPS에서 박스를 하나 고르세요. 그래도 조용하면 상단 스피커 아이콘(음소거)과 기기 볼륨을 확인하세요. 아이폰은 무음 스위치가 켜져 있으면 웹 소리가 나지 않을 수 있습니다.'
    },
    {
      q: 'Box 1, Box 2 같은 이름이 두 번씩 나와요.',
      a: '같은 박스 모양이 12프렛(한 옥타브)마다 반복되기 때문입니다. 예를 들어 A 마이너 펜타의 Box 1은 5–8프렛과 17–20프렛에 있습니다. 버튼 옆의 프렛 범위로 구분하세요.'
    },
    {
      q: '포지션 박스는 어떤 스케일을 기준으로 계산되나요?',
      a: '스케일 오버레이의 첫 번째 레이어(L1)의 루트와 스케일이 기준입니다. 다른 스케일 기준 박스를 보고 싶으면 L1을 바꾸세요.'
    },
    {
      q: '새로고침하면 스케일과 튜닝이 처음 상태로 돌아가요.',
      a: '테마, 지판 마감, 클릭 소리, 테크닉 완료 체크만 브라우저에 저장됩니다. 레이어 · 튜닝 · 박스 · BPM은 새로고침하면 기본값(A 마이너 펜타 + A 도리안, 표준 튜닝)으로 돌아갑니다.'
    },
    {
      q: '공통음과 차이음은 언제 쓰나요?',
      a: '공통음은 두 스케일을 오갈 때 안전하게 머물 수 있는 음, 차이음은 각 스케일의 개성을 만드는 음입니다. 예를 들어 마이너 펜타 위에 도리안을 겹치고 차이음만 보면 도리안 특유의 B(2도)와 F#(6도) 위치만 남습니다.'
    },
    {
      q: '2단 보기와 한 줄 보기 중 무엇이 좋나요?',
      a: '2단은 24프렛 전체를 스크롤 없이 한눈에 볼 수 있어 스케일 모양을 외울 때 좋고, 한 줄은 실제 지판과 같은 방향이라 포지션 이동을 익힐 때 좋습니다. 지판 패널 오른쪽 위에서 언제든 바꿀 수 있습니다.'
    },
    {
      q: '왼손잡이도 쓸 수 있나요?',
      a: '튜닝 & 표시 옵션의 "왼손" 버튼을 누르면 지판이 좌우로 뒤집혀 왼손잡이 시점으로 보입니다.'
    }
  ];

  const GUIDE_ITEMS = [
    { id: 'quick-start', label: '1. 빠른 시작 6단계', badge: 'STEP' },
    { id: 'manual', label: '2. 화면별 사용법', badge: `${GUIDE_MANUAL.length}개 패널` },
    { id: 'symbols', label: '3. 지판 기호 & 마커 범례', badge: '범례' },
    { id: 'shortcuts', label: '4. 단축키 & 저장되는 설정', badge: 'KEY' },
    { id: 'routines', label: '5. 목적별 추천 연습 루틴', badge: '4종' },
    { id: 'glossary', label: '6. 핵심 용어 사전', badge: `${GLOSSARY_TERMS.length}개` },
    { id: 'faq', label: '7. 자주 묻는 질문', badge: `${FAQS.length}개` },
    { id: 'all', label: '전체 가이드 보기', badge: 'ALL' }
  ];

  const showSection = (id) => section === 'all' || section === id;

  return (
    <div className="space-y-4">
      <section
        style={{ backgroundColor: theme.surface, borderColor: theme.border }}
        className="border rounded-xl p-4 space-y-3"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <h2 style={{ color: theme.text }} className="text-base font-bold tracking-tight">사용 가이드</h2>
            <p style={{ color: theme.textSub }} className="text-xs mt-0.5">
              처음 시작하는 순서, 화면의 버튼별 사용법, 단축키, 연습 루틴, 용어 사전, 자주 묻는 질문을 모았습니다.
            </p>
          </div>
          <button
            type="button"
            onClick={onGoToWorkspace}
            style={{ backgroundColor: theme.activePillBg, color: theme.activePillText }}
            className="self-start sm:self-auto px-3.5 py-2 rounded-lg text-xs font-semibold cursor-pointer"
          >
            지판으로 돌아가기 →
          </button>
        </div>

        <CleanSectionDropdown value={section} items={GUIDE_ITEMS} onChange={setSection} theme={theme} />
      </section>

      {showSection('quick-start') && (
        <section
          style={{ backgroundColor: theme.surface, borderColor: theme.border }}
          className="border rounded-xl p-5"
        >
          <h3 style={{ color: theme.text }} className="text-sm font-bold">1. 빠른 시작 6단계</h3>
          <p style={{ color: theme.textSub }} className="text-xs mt-1 mb-3 leading-relaxed">
            처음이라면 이 순서대로 한 번 따라 해 보세요. 기본 화면은 A 마이너 펜타토닉과 A 도리안이 겹쳐진 상태로 시작합니다.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              ['01', '악기 고르기', '상단에서 6현 기타 · 4현 베이스 · 5현 베이스 중 하나를 고릅니다. 다른 튜닝을 쓰면 "튜닝 & 표시 옵션"에서 프리셋(Drop D 등)을 고르거나 −1 / +1로 전체를 반음씩 옮깁니다.'],
              ['02', '스케일 정하기', '"스케일 오버레이"의 L1에서 루트(예: A)와 스케일(예: 마이너 펜타토닉)을 고릅니다. 두 스케일을 비교하고 싶으면 "레이어 추가"를 누르거나 "추천 조합"을 한 번 누르세요.'],
              ['03', '보는 방식 고르기', '음이름 · 도수 · 점 중 표시 방식을 고릅니다. 스케일 모양을 외울 땐 "도수", 레이어를 겹쳤을 땐 공통음 / 차이음으로 필요한 음만 남겨 보세요.'],
              ['04', '연습할 위치(박스) 고르기', '"포지션 블럭"에서 5포지션 또는 3NPS를 누른 뒤 Box 버튼을 고릅니다. 박스 밖의 음은 흐려지고, 손이 머물 3~5프렛 범위만 진하게 남습니다.'],
              ['05', '박자 맞춰 반복 재생', 'BPM(또는 TAP), 비트(4분 · 8분 · 3연 · 16분), 방향(상행 · 하행 · 왕복)을 정하고 "블럭 반복 재생"이나 Space를 누릅니다. 지금 울리는 음이 초록색으로 표시되니 따라 치세요.'],
              ['06', '음 하나씩 확인하기', '지판의 음을 누르면 음이름 · 줄 · 프렛 · 도수가 위에 표시되고 같은 음의 다른 위치가 점선으로 보입니다. 소리로 확인하고 싶으면 "클릭 소리"를 켜세요.']
            ].map(([no, title, desc]) => (
              <div
                key={no}
                style={{ borderColor: theme.border }}
                className="border-t pt-3 space-y-1"
              >
                <div style={{ color: theme.accent }} className="font-mono text-[12px] font-bold">{no}</div>
                <h4 style={{ color: theme.text }} className="text-[13px] font-bold">{title}</h4>
                <p style={{ color: theme.textSub }} className="text-xs leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {showSection('manual') && (
        <section
          style={{ backgroundColor: theme.surface, borderColor: theme.border }}
          className="border rounded-xl p-5 space-y-3"
        >
          <div>
            <h3 style={{ color: theme.text }} className="text-sm font-bold">2. 화면별 사용법</h3>
            <p style={{ color: theme.textSub }} className="text-xs mt-1 leading-relaxed">
              화면의 패널을 하나씩 골라 각 버튼이 무엇을 하는지 확인하세요.
            </p>
          </div>

          {section !== 'all' && (
            <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="패널 선택">
              {GUIDE_MANUAL.map((panel) => {
                const active = manualPanel === panel.id;
                return (
                  <button
                    key={panel.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setManualPanel(panel.id)}
                    style={{
                      backgroundColor: active ? theme.activePillBg : theme.inset,
                      color: active ? theme.activePillText : theme.textSub
                    }}
                    className="px-2.5 py-1.5 rounded-lg text-[12px] font-semibold cursor-pointer whitespace-nowrap"
                  >
                    {panel.title}
                  </button>
                );
              })}
            </div>
          )}

          {GUIDE_MANUAL.filter((panel) => section === 'all' || panel.id === manualPanel).map((panel) => (
            <div
              key={panel.id}
              style={{ backgroundColor: theme.surfaceAlt, borderColor: theme.border }}
              className="border rounded-xl p-4 space-y-3"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                <h4 style={{ color: theme.text }} className="text-[14px] font-bold">{panel.title}</h4>
                <span style={{ color: theme.textMuted }} className="text-[12px]">위치: {panel.where}</span>
              </div>
              <p style={{ color: theme.textSub }} className="text-xs leading-relaxed">{panel.summary}</p>
              <dl style={{ borderColor: theme.border }} className="divide-y border-t">
                {panel.items.map(([name, desc]) => (
                  <div
                    key={name}
                    style={{ borderColor: theme.border }}
                    className="py-2.5 grid grid-cols-1 sm:grid-cols-[200px_1fr] gap-x-4 gap-y-1"
                  >
                    <dt style={{ color: theme.text }} className="text-[12.5px] font-bold">{name}</dt>
                    <dd style={{ color: theme.textSub }} className="text-[12.5px] leading-relaxed">{desc}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}

          {section !== 'all' && (
            <div className="flex items-center justify-between gap-2">
              {(() => {
                const idx = GUIDE_MANUAL.findIndex((p) => p.id === manualPanel);
                const prev = GUIDE_MANUAL[idx - 1];
                const next = GUIDE_MANUAL[idx + 1];
                return (
                  <>
                    <button
                      type="button"
                      disabled={!prev}
                      onClick={() => prev && setManualPanel(prev.id)}
                      style={{ borderColor: theme.border, color: prev ? theme.text : theme.textMuted }}
                      className="px-3 py-1.5 rounded-lg border text-[12px] font-semibold cursor-pointer disabled:opacity-40 disabled:cursor-default"
                    >
                      ‹ {prev ? prev.title : '처음'}
                    </button>
                    <span style={{ color: theme.textMuted }} className="font-mono text-[12px]">{idx + 1} / {GUIDE_MANUAL.length}</span>
                    <button
                      type="button"
                      disabled={!next}
                      onClick={() => next && setManualPanel(next.id)}
                      style={{ borderColor: theme.border, color: next ? theme.text : theme.textMuted }}
                      className="px-3 py-1.5 rounded-lg border text-[12px] font-semibold cursor-pointer disabled:opacity-40 disabled:cursor-default"
                    >
                      {next ? next.title : '끝'} ›
                    </button>
                  </>
                );
              })()}
            </div>
          )}
        </section>
      )}

      {showSection('symbols') && (
        <section
          style={{ backgroundColor: theme.surface, borderColor: theme.border }}
          className="border rounded-xl p-5 space-y-3"
        >
          <h3 style={{ color: theme.text }} className="text-sm font-bold">3. 지판 기호 &amp; 마커 읽는 법</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
            {[
              {
                el: (
                  <div
                    className="w-7 h-7 rounded-[6px] font-mono text-[12px] font-bold flex items-center justify-center shrink-0"
                    style={{ backgroundColor: LAYER_THEMES[0].bg, color: '#FFF', border: `2.5px solid ${wood.rootStroke}` }}
                  >A</div>
                ),
                title: '루트음 (Root)',
                desc: '굵은 테두리의 둥근 사각형으로 표시해 색약 사용자도 스케일 기준음을 즉시 구분할 수 있습니다.'
              },
              {
                el: (
                  <div
                    className="w-7 h-7 rounded-full font-mono text-[12px] font-bold flex items-center justify-center shrink-0"
                    style={{ backgroundColor: LAYER_THEMES[0].bg, color: '#FFF' }}
                  >C</div>
                ),
                title: '단일 스케일 음',
                desc: '레이어별로 선택한 안료 색상의 원형 마커로 표시됩니다.'
              },
              {
                el: (
                  <div
                    className="w-7 h-7 rounded-full font-mono text-[12px] font-bold text-white flex items-center justify-center shrink-0"
                    style={{ background: `linear-gradient(135deg, ${LAYER_THEMES[0].bg} 49%, ${LAYER_THEMES[1].bg} 51%)`, border: '1.5px solid #F7E8C4' }}
                  >E</div>
                ),
                title: '공통음 (Target Note)',
                desc: '2개 이상 스케일이 겹치는 음은 두 색이 분할된 원형 마커로 표시됩니다.'
              },
              {
                el: (
                  <div
                    className="w-7 h-7 rounded-full font-mono text-[12px] font-bold text-white flex items-center justify-center shrink-0"
                    style={{ backgroundColor: theme.play, border: `2px solid ${wood.id === 'maple' ? '#1E1B18' : '#FFFFFF'}` }}
                  >D</div>
                ),
                title: '재생 중인 음',
                desc: '반복 재생 중 현재 울리는 음이 세이지 그린으로 강조되고 아래 구성음과 동기화됩니다.'
              },
              {
                el: (
                  <div
                    className="w-7 h-7 rounded-full font-mono text-[12px] font-bold flex items-center justify-center shrink-0"
                    style={{ backgroundColor: LAYER_THEMES[1].bg, color: '#FFF', outline: `2px solid ${theme.accent}`, outlineOffset: '2px' }}
                  >G</div>
                ),
                title: '선택한 음 + 동일 옥타브',
                desc: '음을 누르면 해당 위치는 실선, 같은 이름의 다른 옥타브 위치는 점선으로 은은하게 표시됩니다.'
              },
              {
                el: (
                  <div className="relative w-7 h-7 flex items-center justify-center shrink-0">
                    <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-2 rounded-sm" style={{ background: wood.nutBg }} />
                    <div className="relative w-5 h-5 rounded-full font-mono text-[11px] font-bold text-white flex items-center justify-center" style={{ backgroundColor: LAYER_THEMES[2].bg }}>E</div>
                  </div>
                ),
                title: '너트(N) 위 개방현',
                desc: '0번 프렛 열 대신 너트 위에 직접 표시됩니다.'
              }
            ].map((item) => (
              <div
                key={item.title}
                style={{ backgroundColor: theme.surfaceAlt, borderColor: theme.border }}
                className="border rounded-lg p-3 flex items-center gap-3"
              >
                {item.el}
                <div className="min-w-0">
                  <div style={{ color: theme.text }} className="font-bold">{item.title}</div>
                  <p style={{ color: theme.textSub }} className="text-[12px] leading-snug mt-0.5">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {showSection('shortcuts') && (
        <section
          style={{ backgroundColor: theme.surface, borderColor: theme.border }}
          className="border rounded-xl p-5 space-y-4"
        >
          <h3 style={{ color: theme.text }} className="text-sm font-bold">4. 단축키 &amp; 저장되는 설정</h3>
          <div style={{ borderColor: theme.border }} className="divide-y border-t border-b">
            {GUIDE_SHORTCUTS.map(([key, desc]) => (
              <div key={key} style={{ borderColor: theme.border }} className="py-2.5 flex items-start gap-3">
                <kbd
                  style={{ backgroundColor: theme.inset, borderColor: theme.borderStrong, color: theme.text }}
                  className="shrink-0 min-w-[64px] text-center px-2 py-0.5 rounded-md border font-mono text-[12px] font-bold"
                >
                  {key}
                </kbd>
                <p style={{ color: theme.textSub }} className="text-[12.5px] leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { title: '브라우저에 저장됨 (다음 방문에도 유지)', list: GUIDE_SAVED_SETTINGS.saved, color: theme.play },
              { title: '저장 안 됨 (새로고침하면 기본값)', list: GUIDE_SAVED_SETTINGS.notSaved, color: theme.textMuted }
            ].map((box) => (
              <div key={box.title} style={{ backgroundColor: theme.surfaceAlt, borderColor: theme.border }} className="border rounded-lg p-3 space-y-1.5">
                <div style={{ color: theme.text }} className="text-[12.5px] font-bold">{box.title}</div>
                <ul className="space-y-1">
                  {box.list.map((item) => (
                    <li key={item} style={{ color: theme.textSub }} className="text-[12.5px] flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: box.color }} />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      )}

      {showSection('routines') && (
        <section
          style={{ backgroundColor: theme.surface, borderColor: theme.border }}
          className="border rounded-xl p-5 space-y-3"
        >
          <h3 style={{ color: theme.text }} className="text-sm font-bold">5. 목적별 추천 연습 루틴</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {PRACTICE_ROUTINES.map((r) => (
              <div
                key={r.id}
                style={{ backgroundColor: theme.surfaceAlt, borderColor: theme.border }}
                className="border rounded-xl p-4 flex flex-col gap-2.5"
              >
                <div style={{ color: theme.textMuted }} className="text-[12px] font-medium">
                  {r.label} · <span className="font-mono">{r.config.bpm} BPM</span>
                </div>
                <h4 style={{ color: theme.text }} className="text-sm font-bold">{r.title}</h4>
                <div style={{ color: theme.accent }} className="font-mono text-[12px] font-semibold">{r.subtitle}</div>
                <p style={{ color: theme.textSub }} className="text-xs leading-relaxed">{r.desc}</p>
                <button
                  type="button"
                  onClick={() => onApplyRoutine(r)}
                  style={{ backgroundColor: theme.surface, borderColor: theme.borderStrong, color: theme.text }}
                  className="mt-auto py-2 rounded-lg border text-xs font-semibold cursor-pointer hover:opacity-85"
                >
                  이 세팅으로 바로 연습 →
                </button>
              </div>
            ))}
          </div>
        </section>
      )}

      {showSection('glossary') && (
        <section
          style={{ backgroundColor: theme.surface, borderColor: theme.border }}
          className="border rounded-xl p-5 space-y-3"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <h3 style={{ color: theme.text }} className="text-sm font-bold">6. 핵심 용어 사전</h3>
            {onGoToTheory && (
              <button
                type="button"
                onClick={() => onGoToTheory('scales')}
                style={{ color: theme.accent }}
                className="text-xs font-semibold cursor-pointer self-start sm:self-auto"
              >
                이론 페이지 보기 →
              </button>
            )}
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div style={{ backgroundColor: theme.inset }} className="inline-flex flex-wrap rounded-lg p-0.5">
              {[
                { id: 'all', label: '전체' },
                { id: 'fretboard', label: '지판·튜닝' },
                { id: 'theory', label: '음정·스케일' },
                { id: 'practice', label: '리듬·주법' }
              ].map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setGlossaryCat(c.id)}
                  style={{
                    backgroundColor: glossaryCat === c.id ? theme.surface : 'transparent',
                    color: glossaryCat === c.id ? theme.text : theme.textMuted
                  }}
                  className="px-2.5 py-1 rounded-md text-[12px] font-semibold cursor-pointer"
                >
                  {c.label}
                </button>
              ))}
            </div>
            <input
              type="text"
              value={glossaryQuery}
              onChange={(e) => setGlossaryQuery(e.target.value)}
              placeholder="용어 검색"
              style={{ backgroundColor: theme.inset, borderColor: theme.border, color: theme.text }}
              className="w-full sm:w-56 border rounded-lg px-3 py-1.5 text-xs focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            {filteredGlossary.map((item) => (
              <div
                key={item.term}
                style={{ backgroundColor: theme.surfaceAlt, borderColor: theme.border }}
                className="border rounded-lg p-3 space-y-1"
              >
                <div className="flex items-start justify-between gap-2">
                  <h4 style={{ color: theme.text }} className="text-xs font-bold">{item.term}</h4>
                  <span style={{ color: theme.textMuted }} className="text-[11px] shrink-0">{item.catLabel}</span>
                </div>
                <p style={{ color: theme.textSub }} className="text-[12px] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {showSection('faq') && (
        <section
          style={{ backgroundColor: theme.surface, borderColor: theme.border }}
          className="border rounded-xl p-5 space-y-2.5"
        >
          <h3 style={{ color: theme.text }} className="text-sm font-bold">7. 자주 묻는 질문</h3>
          <div style={{ borderColor: theme.border }} className="divide-y border-t border-b">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div key={faq.q} style={{ borderColor: theme.border }}>
                  <button
                    type="button"
                    onClick={() => setOpenFaqIdx(isOpen ? -1 : idx)}
                    className="w-full py-3 text-left flex items-center justify-between gap-2 cursor-pointer"
                  >
                    <span style={{ color: theme.text }} className="text-[13px] font-semibold">Q. {faq.q}</span>
                    <span style={{ color: theme.textMuted }} className="font-mono text-sm shrink-0">{isOpen ? '−' : '+'}</span>
                  </button>
                  {isOpen && (
                    <p style={{ color: theme.textSub }} className="pb-3.5 text-xs leading-relaxed">
                      {faq.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}

/**
 * ========================================================================
 * 11. 메인 앱 — 접속 환경(PC / 모바일) 자동 분기 워크스페이스
 * ========================================================================
 */
function GuitarScaleWorkspaceApp() {
  const [isDetectedMobile, setIsDetectedMobile] = useState(() => detectIsMobileDevice());
  const activeUi = isDetectedMobile ? 'mobile' : 'desktop';

  const [colorMode, setColorMode] = useState(() => {
    try {
      const saved = window.localStorage.getItem('gs_ui_theme_v3');
      return saved === 'dark' ? 'dark' : 'light';
    } catch {
      return 'light';
    }
  });
  const [woodFinish, setWoodFinish] = useState(() => {
    try {
      const saved = window.localStorage.getItem('gs_wood_v3');
      return saved === 'maple' ? 'maple' : 'rosewood';
    } catch {
      return 'rosewood';
    }
  });
  const [clickSound, setClickSound] = useState(() => {
    try { return window.localStorage.getItem('gs_click_sound_v1') === 'on'; } catch { return false; }
  });
  const theme = UI_THEMES[colorMode] || UI_THEMES.light;
  useEffect(() => {
    try { window.localStorage.setItem('gs_click_sound_v1', clickSound ? 'on' : 'off'); } catch { /* ignore */ }
  }, [clickSound]);

  useEffect(() => {
    try { window.localStorage.setItem('gs_ui_theme_v3', colorMode); } catch { /* ignore */ }
  }, [colorMode]);
  useEffect(() => {
    try { window.localStorage.setItem('gs_wood_v3', woodFinish); } catch { /* ignore */ }
  }, [woodFinish]);

  // 테마에 맞춰 브라우저 기본 배경 및 모바일 주소창 색상 동기화
  useEffect(() => {
    document.title = 'FretBoards';
    document.body.style.backgroundColor = theme.bg;
    document.body.style.color = theme.text;
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute('content', theme.bg);
  }, [theme.bg, theme.text]);

  const [desktopPage, setDesktopPage] = useState('workspace');
  const [mobileTab, setMobileTab] = useState('board');
  const [theorySection, setTheorySection] = useState('scales');

  const [instrument, setInstrument] = useState('guitar');
  const [tuningPresetId, setTuningPresetId] = useState(INSTRUMENTS.guitar.defaultPreset);
  const [stringMidi, setStringMidi] = useState(() => [...INSTRUMENTS.guitar.defaultMidi]);
  const [useFlats, setUseFlats] = useState(false);
  const [labelMode, setLabelMode] = useState('notes');
  const [overlayFilter, setOverlayFilter] = useState('all');
  const [highlightRoot, setHighlightRoot] = useState(true);
  const [leftHanded, setLeftHanded] = useState(false);
  const [boxFormatMode, setBoxFormatMode] = useState('five-box');
  const [positionBox, setPositionBox] = useState({ enabled: false, start: 5, end: 8 });
  const [showCustomRange, setShowCustomRange] = useState(false);
  const [boardLayout, setBoardLayout] = useState(() => getPreferredBoardLayout());

  const [layers, setLayers] = useState([
    { id: 1, root: 9, scaleId: 'minor-penta', visible: true, solo: false, colorIndex: 0 },
    { id: 2, root: 9, scaleId: 'dorian',      visible: true, solo: false, colorIndex: 1 }
  ]);
  const [layerColorPickerId, setLayerColorPickerId] = useState(null);
  const [workspaceSection, setWorkspaceSection] = useState('all');
  const [mobileBoardPanel, setMobileBoardPanel] = useState('box');

  const [blockSubdivision, setBlockSubdivision] = useState('8bit');
  const [blockDirection, setBlockDirection] = useState('updown');
  const [blockWithClick, setBlockWithClick] = useState(true);
  const [blockIncludeOpen, setBlockIncludeOpen] = useState(false);
  const [isBlockPlaying, setIsBlockPlaying] = useState(false);
  const [playingBlockNote, setPlayingBlockNote] = useState(null);

  const [lastClickedNote, setLastClickedNote] = useState(null);
  const [offscreenDir, setOffscreenDir] = useState(null);
  const [pulsedFret, setPulsedFret] = useState(null);

  const [bpm, setBpm] = useState(100);
  const [isMetroPlaying, setIsMetroPlaying] = useState(false);
  const [metroBeat, setMetroBeat] = useState(0);
  const [muted, setMuted] = useState(false);
  const [playingLayerId, setPlayingLayerId] = useState(null);
  const [playingTheoryScaleId, setPlayingTheoryScaleId] = useState(null);
  const [playingTutorialId, setPlayingTutorialId] = useState(null);
  const [completedTutorials, setCompletedTutorials] = useState(() => {
    try {
      const raw = window.localStorage.getItem('gs_ws_tut_done_v2');
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });
  const [toasts, setToasts] = useState([]);

  const nextLayerIdRef = useRef(3);
  const scrollContainerRef = useRef(null);
  const pulseTimerRef = useRef(null);
  const seqTimersRef = useRef([]);
  const blockTimerRef = useRef(null);
  const blockStepIdxRef = useRef(0);
  const blockBeatTickRef = useRef(0);
  const blockLiveRef = useRef({});
  const metroTimerRef = useRef(null);
  const metroBeatRef = useRef(0);
  const metroStartedRef = useRef(false);
  const mutedRef = useRef(muted);
  const tapTimesRef = useRef([]);
  const toastTimersRef = useRef([]);
  const prevMobileRef = useRef(isDetectedMobile);
  const layoutPrefRef = useRef(getPreferredBoardLayout());

  mutedRef.current = muted;

  useEffect(() => {
    if (layerColorPickerId === null) return undefined;
    const handleOutside = (e) => {
      if (!e.target?.closest?.('[data-color-popover-wrap]')) {
        setLayerColorPickerId(null);
      }
    };
    const handleKey = (e) => {
      if (e.key === 'Escape') setLayerColorPickerId(null);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('touchstart', handleOutside);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('touchstart', handleOutside);
      document.removeEventListener('keydown', handleKey);
    };
  }, [layerColorPickerId]);

  useEffect(() => {
    let resizeTimer = null;
    const handleViewport = () => {
      if (resizeTimer) window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        const nextMobile = detectIsMobileDevice();
        setIsDetectedMobile(nextMobile);
        prevMobileRef.current = nextMobile;
        const nextLayout = getPreferredBoardLayout();
        if (layoutPrefRef.current !== nextLayout) {
          layoutPrefRef.current = nextLayout;
          setBoardLayout(nextLayout);
        }
      }, 140);
    };
    window.addEventListener('resize', handleViewport);
    window.addEventListener('orientationchange', handleViewport);
    return () => {
      if (resizeTimer) window.clearTimeout(resizeTimer);
      window.removeEventListener('resize', handleViewport);
      window.removeEventListener('orientationchange', handleViewport);
    };
  }, []);

  useEffect(() => {
    return () => {
      seqTimersRef.current.forEach((tid) => window.clearTimeout(tid));
      toastTimersRef.current.forEach((tid) => window.clearTimeout(tid));
      if (blockTimerRef.current) window.clearTimeout(blockTimerRef.current);
      if (pulseTimerRef.current) window.clearTimeout(pulseTimerRef.current);
      if (metroTimerRef.current) window.clearInterval(metroTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (!isMetroPlaying) {
      if (metroTimerRef.current) {
        window.clearInterval(metroTimerRef.current);
        metroTimerRef.current = null;
      }
      setMetroBeat(0);
      metroBeatRef.current = 0;
      metroStartedRef.current = false;
      return undefined;
    }
    const tick = () => {
      metroBeatRef.current += 1;
      setMetroBeat(metroBeatRef.current);
      audioEngine.playClick(metroBeatRef.current % 4 === 1, mutedRef.current);
    };
    // 처음 시작할 때만 즉시 클릭 (BPM 변경 시에는 박자가 튀지 않도록 간격만 갱신)
    if (!metroStartedRef.current) {
      metroStartedRef.current = true;
      tick();
    }
    metroTimerRef.current = window.setInterval(tick, Math.max(150, Math.round(60000 / bpm)));
    return () => {
      if (metroTimerRef.current) {
        window.clearInterval(metroTimerRef.current);
        metroTimerRef.current = null;
      }
    };
  }, [isMetroPlaying, bpm]);

  const showToast = useCallback((message) => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev.slice(-1), { id, message }]);
    const tid = window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
      toastTimersRef.current = toastTimersRef.current.filter((x) => x !== tid);
    }, 2400);
    toastTimersRef.current.push(tid);
  }, []);

  const stopAllSequences = useCallback(() => {
    seqTimersRef.current.forEach((tid) => window.clearTimeout(tid));
    seqTimersRef.current = [];
    if (blockTimerRef.current) {
      window.clearTimeout(blockTimerRef.current);
      blockTimerRef.current = null;
    }
    setIsBlockPlaying(false);
    setPlayingBlockNote(null);
    setPlayingLayerId(null);
    setPlayingTheoryScaleId(null);
    setPlayingTutorialId(null);
  }, []);

  const visibleLayers = useMemo(() => {
    const hasSolo = layers.some((l) => l.solo);
    return layers.filter((l) => (hasSolo ? l.solo : l.visible));
  }, [layers]);

  const layerMaps = useMemo(() => {
    const map = new Map();
    layers.forEach((layer) => {
      const sc = getScaleById(layer.scaleId);
      const pcMap = new Map();
      sc.intervals.forEach((iv) => {
        const pc = (layer.root + iv) % 12;
        pcMap.set(pc, {
          interval: iv,
          intervalLabel: getScaleIntervalDisplay(layer.scaleId, iv),
          isRoot: iv === 0
        });
      });
      map.set(layer.id, pcMap);
    });
    return map;
  }, [layers]);

  const primaryScaleLayer = visibleLayers[0] || layers[0] || null;
  const primaryLayerIdx = primaryScaleLayer ? Math.max(0, layers.findIndex((l) => l.id === primaryScaleLayer.id)) : 0;
  const primaryLayerTheme = primaryScaleLayer ? getLayerTheme(primaryScaleLayer, primaryLayerIdx) : LAYER_THEMES[0];

  const standardBoxes = useMemo(
    () => computeStandardPositionBoxes(primaryScaleLayer, stringMidi, boxFormatMode),
    [primaryScaleLayer, stringMidi, boxFormatMode]
  );

  const handleToggleAccidentals = useCallback(() => {
    const nextFlats = !useFlats;
    setUseFlats(nextFlats);
    const changed = new Set();
    visibleLayers.forEach((layer) => {
      const sc = getScaleById(layer.scaleId);
      sc.intervals.forEach((iv) => {
        const pc = (layer.root + iv) % 12;
        if (SHARP_NOTES[pc] !== FLAT_NOTES[pc]) {
          changed.add(`${getNoteName(pc, useFlats)}→${getNoteName(pc, nextFlats)}`);
        }
      });
    });
    if (changed.size > 0) {
      showToast(`${nextFlats ? '♭' : '♯'} 표기 전환: ${[...changed].slice(0, 4).join(', ')}`);
    } else {
      showToast(`${nextFlats ? '♭' : '♯'} 표기 전환 (현재 스케일은 자연음 구성입니다)`);
    }
  }, [useFlats, visibleLayers, showToast]);

  const blockSequenceNotes = useMemo(() => {
    const boxMin = Math.min(positionBox.start, positionBox.end);
    const boxMax = Math.max(positionBox.start, positionBox.end);
    const ascending = [];
    for (let sIdx = stringMidi.length - 1; sIdx >= 0; sIdx--) {
      const openMidi = stringMidi[sIdx];
      const fretsToCheck = [];
      if (blockIncludeOpen && boxMin === 1) fretsToCheck.push(0);
      for (let f = boxMin; f <= boxMax; f++) fretsToCheck.push(f);

      fretsToCheck.forEach((fret) => {
        const midi = openMidi + fret;
        const pc = ((midi % 12) + 12) % 12;
        let matchedCount = 0;
        visibleLayers.forEach((layer) => {
          const map = layerMaps.get(layer.id);
          if (map && map.has(pc)) matchedCount += 1;
        });

        let shouldInclude = false;
        if (matchedCount > 0) {
          if (overlayFilter === 'all') shouldInclude = true;
          else if (overlayFilter === 'common') shouldInclude = visibleLayers.length >= 2 ? matchedCount >= 2 : true;
          else if (overlayFilter === 'unique') shouldInclude = matchedCount === 1;
        }

        if (shouldInclude) {
          ascending.push({
            stringIdx: sIdx,
            stringNum: sIdx + 1,
            fret,
            midi,
            pc,
            isOpen: fret === 0
          });
        }
      });
    }

    if (ascending.length === 0) return [];
    if (blockDirection === 'down') return [...ascending].reverse();
    if (blockDirection === 'updown') {
      return ascending.length > 2 ? [...ascending, ...ascending.slice(1, -1).reverse()] : ascending;
    }
    return ascending;
  }, [visibleLayers, layerMaps, overlayFilter, stringMidi, positionBox.start, positionBox.end, blockDirection, blockIncludeOpen]);

  blockLiveRef.current = {
    seq: blockSequenceNotes,
    bpm,
    subdivision: blockSubdivision,
    muted,
    withClick: blockWithClick,
    isBass: INSTRUMENTS[instrument].isBass
  };

  useEffect(() => {
    if (!isBlockPlaying) {
      if (blockTimerRef.current) {
        window.clearTimeout(blockTimerRef.current);
        blockTimerRef.current = null;
      }
      setPlayingBlockNote(null);
      return undefined;
    }
    blockStepIdxRef.current = 0;
    blockBeatTickRef.current = 0;
    let cancelled = false;

    const runStep = () => {
      if (cancelled) return;
      const live = blockLiveRef.current;
      const seq = live.seq;
      if (!seq || seq.length === 0) {
        setIsBlockPlaying(false);
        setPlayingBlockNote(null);
        return;
      }
      const subObj = BEAT_SUBDIVISIONS.find((b) => b.id === live.subdivision) || BEAT_SUBDIVISIONS[1];
      const stepMs = Math.max(45, (60000 / live.bpm) / subObj.notesPerBeat);
      const idx = blockStepIdxRef.current % seq.length;
      const note = seq[idx];

      if (live.withClick && blockBeatTickRef.current % subObj.notesPerBeat === 0) {
        const beatIndex = Math.floor(blockBeatTickRef.current / subObj.notesPerBeat);
        audioEngine.playClick(beatIndex % 4 === 0, live.muted);
      }
      audioEngine.playNote(note.midi, {
        duration: Math.max(0.09, Math.min(1.1, (stepMs / 1000) * 1.15)),
        isBass: live.isBass,
        muted: live.muted
      });
      setPlayingBlockNote({ ...note, stepIdx: idx, totalSteps: seq.length });
      blockStepIdxRef.current = (idx + 1) % seq.length;
      blockBeatTickRef.current += 1;
      blockTimerRef.current = window.setTimeout(runStep, stepMs);
    };

    runStep();
    return () => {
      cancelled = true;
      if (blockTimerRef.current) {
        window.clearTimeout(blockTimerRef.current);
        blockTimerRef.current = null;
      }
    };
  }, [isBlockPlaying]);

  const checkLastNoteOffscreen = useCallback(() => {
    if (!lastClickedNote || boardLayout !== 'scroll' || lastClickedNote.isOpen) {
      setOffscreenDir(null);
      return;
    }
    const container = scrollContainerRef.current;
    if (!container) {
      setOffscreenDir(null);
      return;
    }
    const btn = container.querySelector(
      `button[data-fret-btn="${lastClickedNote.fret}"][data-str-idx="${lastClickedNote.stringIdx}"]`
    );
    if (!btn) {
      setOffscreenDir(null);
      return;
    }
    const cRect = container.getBoundingClientRect();
    const bRect = btn.getBoundingClientRect();
    const safeLeft = leftHanded ? cRect.left + 8 : cRect.left + 98;
    const safeRight = leftHanded ? cRect.right - 98 : cRect.right - 8;
    if (bRect.right < safeLeft) setOffscreenDir('left');
    else if (bRect.left > safeRight) setOffscreenDir('right');
    else setOffscreenDir(null);
  }, [lastClickedNote, boardLayout, leftHanded]);

  useEffect(() => {
    checkLastNoteOffscreen();
  }, [checkLastNoteOffscreen]);

  const scrollToFret = useCallback(
    (fret) => {
      const targetFret = Math.max(1, Math.min(24, fret));
      setPulsedFret(targetFret);
      if (pulseTimerRef.current) window.clearTimeout(pulseTimerRef.current);
      pulseTimerRef.current = window.setTimeout(() => setPulsedFret(null), 850);

      const container = scrollContainerRef.current;
      if (boardLayout !== 'scroll' || !container) return;
      const headerEl = container.querySelector(`[data-fret-header="${targetFret}"]`);
      if (!headerEl) return;

      const cRect = container.getBoundingClientRect();
      const hRect = headerEl.getBoundingClientRect();
      const headstockSafeW = 98;
      const delta = leftHanded
        ? hRect.left - cRect.left - (cRect.width - headstockSafeW) * 0.5 + hRect.width * 0.5
        : hRect.left - cRect.left - headstockSafeW - (cRect.width - headstockSafeW) * 0.35;
      container.scrollTo({ left: Math.max(0, container.scrollLeft + delta), behavior: 'smooth' });
    },
    [boardLayout, leftHanded]
  );

  const handleSelectNote = useCallback((stringIdx, fret, midi, isOpen) => {
    const pc = ((midi % 12) + 12) % 12;
    setLastClickedNote({ stringIdx, stringNum: stringIdx + 1, fret, midi, pc, isOpen });
    if (clickSound) {
      audioEngine.playNote(midi, { duration: 0.9, isBass: INSTRUMENTS[instrument].isBass, muted });
    }
  }, [clickSound, instrument, muted]);

  const handleApplyPositionBox = useCallback(
    (box) => {
      setPositionBox({ enabled: true, start: box.start, end: box.end });
      blockStepIdxRef.current = 0;
      scrollToFret(box.start);
    },
    [scrollToFret]
  );

  const handleToggleBlockPlay = useCallback(() => {
    if (isBlockPlaying) {
      setIsBlockPlaying(false);
      setPlayingBlockNote(null);
      return;
    }
    stopAllSequences();
    if (!positionBox.enabled) setPositionBox((prev) => ({ ...prev, enabled: true }));
    if (blockSequenceNotes.length === 0) {
      showToast('선택한 블럭 범위에 표시된 스케일 음이 없습니다.');
      return;
    }
    setIsBlockPlaying(true);
    scrollToFret(Math.min(positionBox.start, positionBox.end));
  }, [isBlockPlaying, stopAllSequences, positionBox.enabled, positionBox.start, positionBox.end, blockSequenceNotes.length, showToast, scrollToFret]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.code !== 'Space' || e.repeat || e.ctrlKey || e.metaKey || e.altKey) return;
      const tag = (e.target?.tagName || '').toUpperCase();
      if (tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA' || e.target?.isContentEditable) return;
      // 버튼에 포커스가 있어도 Space는 블럭 재생 단축키로 동작 (버튼 클릭 중복 방지)
      e.preventDefault();
      handleToggleBlockPlay();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleToggleBlockPlay]);

  const handleChangeInstrument = (nextInst) => {
    if (nextInst === instrument) return;
    stopAllSequences();
    const cfg = INSTRUMENTS[nextInst];
    setInstrument(nextInst);
    setTuningPresetId(cfg.defaultPreset);
    setStringMidi([...cfg.defaultMidi]);
    setLastClickedNote(null);
    showToast(`${cfg.label} 모드로 전환했습니다.`);
  };

  const handleChangeTuningPreset = (presetId) => {
    const preset = TUNING_PRESETS[instrument].find((p) => p.id === presetId);
    if (!preset) return;
    setTuningPresetId(presetId);
    setStringMidi([...preset.midi]);
    setLastClickedNote(null);
  };

  const handleTransposeAll = (delta) => {
    const cfg = INSTRUMENTS[instrument];
    const next = stringMidi.map((m) => m + delta);
    if (next.some((m) => m < cfg.minMidi || m > cfg.maxMidi)) {
      showToast('조절 가능한 음역 한계입니다.');
      return;
    }
    setStringMidi(next);
    setTuningPresetId('custom');
    setLastClickedNote((prev) =>
      prev ? { ...prev, midi: prev.midi + delta, pc: (((prev.midi + delta) % 12) + 12) % 12 } : null
    );
  };

  const handleChangeStringMidi = (stringIdx, newMidi) => {
    const cfg = INSTRUMENTS[instrument];
    if (newMidi < cfg.minMidi || newMidi > cfg.maxMidi) return;
    setStringMidi((prev) => prev.map((m, idx) => (idx === stringIdx ? newMidi : m)));
    setTuningPresetId('custom');
    setLastClickedNote((prev) => {
      if (!prev || prev.stringIdx !== stringIdx) return prev;
      const updatedMidi = newMidi + prev.fret;
      return { ...prev, midi: updatedMidi, pc: ((updatedMidi % 12) + 12) % 12 };
    });
  };

  const handleTapTempo = () => {
    const now = performance.now();
    const list = tapTimesRef.current.filter((t) => now - t < 2400);
    list.push(now);
    tapTimesRef.current = list.slice(-5);
    if (list.length >= 2) {
      let sum = 0;
      for (let i = 1; i < list.length; i++) sum += list[i] - list[i - 1];
      const nextBpm = Math.max(40, Math.min(240, Math.round(60000 / (sum / (list.length - 1)))));
      setBpm(nextBpm);
      showToast(`탭 템포: ${nextBpm} BPM`);
    }
  };

  const handleAddLayer = () => {
    if (layers.length >= 4) return;
    const id = nextLayerIdRef.current++;
    const defaults = ['blues', 'major-penta', 'mixolydian', 'harm-minor'];
    const usedColors = new Set(layers.map((l, idx) => (typeof l.colorIndex === 'number' ? l.colorIndex : idx)));
    let nextColorIndex = layers.length % LAYER_THEMES.length;
    for (let i = 0; i < LAYER_THEMES.length; i++) {
      if (!usedColors.has(i)) { nextColorIndex = i; break; }
    }
    setLayers((prev) => [
      ...prev,
      {
        id,
        root: prev[0]?.root ?? 9,
        scaleId: defaults[prev.length % defaults.length],
        visible: true,
        solo: false,
        colorIndex: nextColorIndex
      }
    ]);
  };

  const handleRemoveLayer = (id) => {
    if (layers.length <= 1) return;
    if (playingLayerId === id) stopAllSequences();
    if (layerColorPickerId === id) setLayerColorPickerId(null);
    setLayers((prev) => prev.filter((l) => l.id !== id));
  };

  const handleUpdateLayer = (id, patch) => {
    setLayers((prev) => prev.map((l) => (l.id === id ? { ...l, ...patch } : l)));
  };

  const handleToggleSolo = (id) => {
    setLayers((prev) => prev.map((l) => (l.id === id ? { ...l, solo: !l.solo } : { ...l, solo: false })));
  };

  const handleClearSolo = () => {
    setLayers((prev) => prev.map((l) => ({ ...l, solo: false })));
  };

  const handleApplyRecipe = (recipe) => {
    stopAllSequences();
    const created = recipe.layers.map((item, idx) => ({
      id: nextLayerIdRef.current++,
      root: item.root,
      scaleId: item.scaleId,
      visible: true,
      solo: false,
      colorIndex: idx % LAYER_THEMES.length
    }));
    setLayers(created);
    setLayerColorPickerId(null);
    showToast(`오버레이 적용: ${recipe.name}`);
  };

  const handlePlayLayer = (layer) => {
    if (playingLayerId === layer.id) { stopAllSequences(); return; }
    stopAllSequences();
    const isBass = INSTRUMENTS[instrument].isBass;
    const baseOctave = isBass ? 36 : 48;
    const sc = getScaleById(layer.scaleId);
    const up = [...sc.intervals.map((iv) => baseOctave + layer.root + iv), baseOctave + layer.root + 12];
    const seq = [...up, ...up.slice(0, -1).reverse()];
    const stepMs = Math.max(150, Math.round((60000 / bpm) * 0.5));
    setPlayingLayerId(layer.id);
    seq.forEach((midi, i) => {
      const tid = window.setTimeout(() => {
        audioEngine.playNote(midi, { duration: (stepMs / 1000) * 1.4, isBass, muted });
        if (i === seq.length - 1) setPlayingLayerId(null);
      }, i * stepMs);
      seqTimersRef.current.push(tid);
    });
  };

  const handlePlayTheoryScale = (root, scaleId) => {
    const playKey = `${root}:${scaleId}`;
    if (playingTheoryScaleId === playKey) { stopAllSequences(); return; }
    stopAllSequences();
    const isBass = INSTRUMENTS[instrument].isBass;
    const baseOctave = isBass ? 36 : 48;
    const sc = getScaleById(scaleId);
    const up = [...sc.intervals.map((iv) => baseOctave + root + iv), baseOctave + root + 12];
    const seq = [...up, ...up.slice(0, -1).reverse()];
    const stepMs = Math.max(150, Math.round((60000 / bpm) * 0.5));
    setPlayingTheoryScaleId(playKey);
    seq.forEach((midi, i) => {
      const tid = window.setTimeout(() => {
        audioEngine.playNote(midi, { duration: (stepMs / 1000) * 1.4, isBass, muted });
        if (i === seq.length - 1) setPlayingTheoryScaleId(null);
      }, i * stepMs);
      seqTimersRef.current.push(tid);
    });
  };

  const handleApplyScaleFromTheory = (root, scaleId) => {
    stopAllSequences();
    const id = nextLayerIdRef.current++;
    setLayers([{ id, root, scaleId, visible: true, solo: false, colorIndex: 0 }]);
    setLayerColorPickerId(null);
    setOverlayFilter('all');
    setDesktopPage('workspace');
    setMobileTab('board');
    showToast(`${getNoteName(root, useFlats)} ${getScaleById(scaleId).name} 적용`);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handlePlayTutorialDemo = (tut) => {
    if (playingTutorialId === tut.id) { stopAllSequences(); return; }
    stopAllSequences();
    const isBass = tut.target === 'bass' || INSTRUMENTS[instrument].isBass;
    const stepMs = Math.max(130, Math.round((60000 / bpm) * 0.5));
    setPlayingTutorialId(tut.id);
    tut.demoNotes.forEach((midi, i) => {
      const shifted = isBass && tut.target !== 'bass' ? midi - 12 : midi;
      const tid = window.setTimeout(() => {
        audioEngine.playNote(shifted, { duration: (stepMs / 1000) * 1.35, isBass, muted });
        if (i === tut.demoNotes.length - 1) setPlayingTutorialId(null);
      }, i * stepMs);
      seqTimersRef.current.push(tid);
    });
  };

  const handleToggleTutorialComplete = (id) => {
    setCompletedTutorials((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      try { window.localStorage.setItem('gs_ws_tut_done_v2', JSON.stringify(next)); } catch { /* ignore */ }
      return next;
    });
  };

  const handlePracticeOnBoard = (tut) => {
    stopAllSequences();
    if (tut.target === 'bass' && instrument === 'guitar') handleChangeInstrument('bass4');
    else if (tut.target === 'guitar' && instrument !== 'guitar') handleChangeInstrument('guitar');
    const id = nextLayerIdRef.current++;
    setLayers([{ id, root: tut.practice.root, scaleId: tut.practice.scaleId, visible: true, solo: false, colorIndex: 0 }]);
    setLayerColorPickerId(null);
    setPositionBox({ enabled: true, start: tut.practice.boxStart, end: tut.practice.boxEnd });
    setBpm(tut.bpm);
    setDesktopPage('workspace');
    setMobileTab('board');
    showToast(`"${tut.title.split(' (')[0]}" 포지션(${tut.practice.boxStart}–${tut.practice.boxEnd}F) 적용`);
    window.setTimeout(() => scrollToFret(tut.practice.boxStart), 120);
  };

  const handleApplyGuideRoutine = (routine) => {
    stopAllSequences();
    const cfg = routine.config;
    if (cfg.instrument && cfg.instrument !== instrument) {
      const instCfg = INSTRUMENTS[cfg.instrument];
      setInstrument(cfg.instrument);
      setTuningPresetId(instCfg.defaultPreset);
      setStringMidi([...instCfg.defaultMidi]);
      setLastClickedNote(null);
    }
    const created = cfg.layers.map((item, idx) => ({
      id: nextLayerIdRef.current++,
      root: item.root,
      scaleId: item.scaleId,
      visible: true,
      solo: false,
      colorIndex: typeof item.colorIndex === 'number' ? item.colorIndex : idx % LAYER_THEMES.length
    }));
    setLayers(created);
    setLayerColorPickerId(null);
    setOverlayFilter('all');
    setBoxFormatMode(cfg.boxFormatMode || 'five-box');
    setPositionBox({ ...cfg.positionBox });
    setBlockSubdivision(cfg.subdivision || '8bit');
    setBlockDirection(cfg.direction || 'updown');
    setBlockWithClick(Boolean(cfg.withClick));
    setBlockIncludeOpen(Boolean(cfg.includeOpen));
    setBpm(cfg.bpm || 90);
    setDesktopPage('workspace');
    setMobileTab('board');
    showToast(`"${routine.title}" 세팅 적용`);
    window.setTimeout(() => scrollToFret(cfg.positionBox.start), 120);
  };

  const analysisData = useMemo(() => {
    const pcCount = new Map();
    visibleLayers.forEach((layer) => {
      const map = layerMaps.get(layer.id);
      if (!map) return;
      map.forEach((info, pc) => {
        if (!pcCount.has(pc)) pcCount.set(pc, []);
        pcCount.get(pc).push({ layer, info });
      });
    });
    const sharedNotes = [];
    pcCount.forEach((entries, pc) => {
      if (entries.length >= 2) sharedNotes.push({ pc, entries });
    });
    sharedNotes.sort((a, b) => a.pc - b.pc);
    return { pcCount, sharedNotes };
  }, [visibleLayers, layerMaps]);

  const lastNoteMeta = useMemo(() => {
    if (!lastClickedNote) return null;
    const intervals = [];
    visibleLayers.forEach((l) => {
      const map = layerMaps.get(l.id);
      if (map && map.has(lastClickedNote.pc)) {
        intervals.push(map.get(lastClickedNote.pc).intervalLabel);
      }
    });
    const uniqueIv = [...new Set(intervals)];
    return {
      noteLabel: getMidiNoteLabel(lastClickedNote.midi, useFlats),
      posLabel: lastClickedNote.isOpen
        ? `${lastClickedNote.stringNum}번줄 · 개방현`
        : `${lastClickedNote.stringNum}번줄 · ${lastClickedNote.fret}F`,
      shortPos: lastClickedNote.isOpen
        ? `${lastClickedNote.stringNum}번·개방`
        : `${lastClickedNote.stringNum}번·${lastClickedNote.fret}F`,
      intervalText: uniqueIv.length > 0 ? uniqueIv.join(' / ') : '스케일 외부'
    };
  }, [lastClickedNote, visibleLayers, layerMaps, useFlats]);

  const activeBoxMin = Math.min(positionBox.start, positionBox.end);
  const activeBoxMax = Math.max(positionBox.start, positionBox.end);
  const hasSolo = layers.some((l) => l.solo);

  const fretboardProps = {
    instrument,
    stringMidi,
    useFlats,
    labelMode,
    overlayFilter,
    highlightRoot,
    leftHanded,
    positionBox,
    boardLayout,
    woodFinish,
    theme,
    visibleLayers,
    layerMaps,
    lastClickedNote,
    playingBlockNote,
    pulsedFret,
    scrollContainerRef,
    onSelectNote: handleSelectNote,
    onChangeStringMidi: handleChangeStringMidi,
    onScrollUpdate: checkLastNoteOffscreen
  };

  const workspaceSectionItems = [
    { id: 'all', label: '전체 보기 (기본 워크스페이스)', badge: 'ALL', desc: '튜닝 · 지판 · 블럭 재생 · 오버레이 · 분석 모두 표시' },
    { id: 'board', label: '지판만 집중 보기', badge: '1–24F', desc: '다른 패널을 접고 지판에만 집중' },
    { id: 'layers', label: '스케일 오버레이 레이어', badge: `${layers.length}/4`, desc: '최대 4중 스케일 추가·색상·추천 조합' },
    { id: 'box', label: '포지션 박스 & 반복 재생', badge: `${bpm} BPM`, desc: '5포지션 / 3NPS 블럭 & 비트 반복 재생기' },
    { id: 'tuning', label: '튜닝 & 지판 표시 옵션', badge: INSTRUMENTS[instrument].shortLabel, desc: '튜닝 프리셋·반음 이동·줄별 미세 튜닝' },
    { id: 'analysis', label: '공통음 & 이론 분석', badge: `${visibleLayers.length}개`, desc: '겹치는 타겟 노트와 고유 색채음 비교' }
  ];

  const mobileBoardPanelItems = [
    { id: 'box', label: '포지션 박스 & 반복 재생', badge: positionBox.enabled ? `${activeBoxMin}–${activeBoxMax}F` : `${bpm}`, desc: '블럭 선택 및 한 음씩 무한 반복' },
    { id: 'none', label: '지판만 집중 보기', badge: '1–24F', desc: '하단 패널을 접어 지판에 집중' },
    { id: 'layers', label: '스케일 오버레이 요약', badge: `${layers.length}/4`, desc: '지판 바로 아래에서 스케일 즉시 수정' },
    { id: 'analysis', label: '공통음 & 구성음 분석', badge: `${visibleLayers.length}개`, desc: '타겟 노트·고유 색채음 빠르게 확인' }
  ];

  const showWsPanel = (id) => workspaceSection === 'all' || workspaceSection === id;

  const renderTuningAndOptionsPanel = (isMobileCard = false) => (
    <section
      style={{
        backgroundColor: theme.surface,
        borderColor: theme.border,
        boxShadow: theme.shadow
      }}
      className="border rounded-xl p-3.5 sm:p-4 space-y-3"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span style={{ color: theme.accent }}>
            <Icon name="sliders" className="w-4 h-4" />
          </span>
          <h2 style={{ color: theme.text }} className="text-[13px] font-bold">
            튜닝 &amp; 표시 옵션
          </h2>
          <span
            style={{ backgroundColor: theme.inset, color: theme.textMuted }}
            className="text-[11.5px] font-mono px-1.5 py-0.5 rounded"
          >
            {INSTRUMENTS[instrument].label}
          </span>
        </div>
        <span style={{ color: theme.textMuted }} className="text-[12px] hidden sm:inline">
          튜닝 프리셋이나 각 줄 음정을 바꾸면 지판이 즉시 갱신됩니다
        </span>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <div className="flex items-center gap-1.5 flex-1 min-w-[220px]">
          <select
            value={tuningPresetId}
            onChange={(e) => handleChangeTuningPreset(e.target.value)}
            aria-label="튜닝 프리셋 선택"
            style={{ backgroundColor: theme.surfaceAlt, borderColor: theme.border, color: theme.text }}
            className="flex-1 h-9 border rounded-lg px-2.5 text-xs font-medium cursor-pointer focus:outline-none"
          >
            {TUNING_PRESETS[instrument].map((p) => (
              <option key={p.id} value={p.id} style={{ backgroundColor: theme.surface, color: theme.text }}>
                {formatTuningPresetLabel(p, useFlats)}
              </option>
            ))}
            {tuningPresetId === 'custom' && (
              <option value="custom" style={{ backgroundColor: theme.surface, color: theme.text }}>
                커스텀 튜닝 (개별 조정됨)
              </option>
            )}
          </select>
          <button
            type="button"
            onClick={() => handleTransposeAll(-1)}
            style={{ backgroundColor: theme.inset, color: theme.text }}
            className="h-9 px-2.5 rounded-lg font-mono text-xs font-bold cursor-pointer hover:opacity-85 shrink-0"
            title="전체 줄 반음 내리기"
          >
            −1
          </button>
          <button
            type="button"
            onClick={() => handleTransposeAll(1)}
            style={{ backgroundColor: theme.inset, color: theme.text }}
            className="h-9 px-2.5 rounded-lg font-mono text-xs font-bold cursor-pointer hover:opacity-85 shrink-0"
            title="전체 줄 반음 올리기"
          >
            +1
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={handleToggleAccidentals}
            style={{
              backgroundColor: useFlats ? theme.goldSoft : theme.inset,
              borderColor: useFlats ? theme.goldBorder : theme.border,
              color: useFlats ? theme.goldText : theme.text
            }}
            className="h-9 px-2.5 rounded-lg border font-mono text-xs font-semibold cursor-pointer"
            title="샵/플랫 이명동음 표기 전환"
          >
            {useFlats ? '♭ 플랫 표기' : '♯ 샵 표기'}
          </button>

          <div style={{ backgroundColor: theme.inset }} className="inline-flex rounded-lg p-0.5 h-9 items-center">
            {[
              { id: 'notes', label: '음이름' },
              { id: 'intervals', label: '도수' },
              { id: 'dots', label: '점' }
            ].map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setLabelMode(m.id)}
                style={{
                  backgroundColor: labelMode === m.id ? theme.surface : 'transparent',
                  color: labelMode === m.id ? theme.text : theme.textMuted
                }}
                className="px-2.5 h-8 rounded-md text-xs font-semibold cursor-pointer transition"
              >
                {m.label}
              </button>
            ))}
          </div>

          <div style={{ backgroundColor: theme.inset }} className="inline-flex rounded-lg p-0.5 h-9 items-center">
            {[
              { id: 'all', label: '전체' },
              { id: 'common', label: '공통음' },
              { id: 'unique', label: '차이음' }
            ].map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setOverlayFilter(f.id)}
                style={{
                  backgroundColor: overlayFilter === f.id ? theme.accentSoft : 'transparent',
                  color: overlayFilter === f.id ? theme.accent : theme.textMuted
                }}
                className="px-2.5 h-8 rounded-md text-xs font-semibold cursor-pointer transition"
              >
                {f.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setHighlightRoot((v) => !v)}
            style={{
              backgroundColor: highlightRoot ? theme.accentSoft : theme.inset,
              borderColor: highlightRoot ? theme.accentBorder : 'transparent',
              color: highlightRoot ? theme.accent : theme.textMuted
            }}
            className="h-9 px-2.5 rounded-lg border text-xs font-semibold cursor-pointer"
          >
            R 강조
          </button>

          <button
            type="button"
            onClick={() => setLeftHanded((v) => !v)}
            style={{
              backgroundColor: leftHanded ? theme.activePillBg : theme.inset,
              color: leftHanded ? theme.activePillText : theme.textMuted
            }}
            className="h-9 px-2.5 rounded-lg text-xs font-semibold cursor-pointer"
          >
            왼손
          </button>
        </div>
      </div>

      <div
        style={{ borderColor: theme.border }}
        className={`pt-3 border-t grid gap-1.5 ${
          isMobileCard
            ? 'grid-cols-1 sm:grid-cols-2'
            : stringMidi.length === 4
            ? 'grid-cols-2 sm:grid-cols-4'
            : stringMidi.length === 5
            ? 'grid-cols-2 sm:grid-cols-5'
            : 'grid-cols-3 sm:grid-cols-6'
        }`}
      >
        {stringMidi.map((midi, idx) =>
          isMobileCard ? (
            <div
              key={idx}
              style={{ backgroundColor: theme.surfaceAlt, borderColor: theme.border }}
              className="border rounded-lg px-3 py-2 flex items-center justify-between"
            >
              <span style={{ color: theme.textSub }} className="font-mono text-xs font-semibold">{idx + 1}번줄</span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleChangeStringMidi(idx, midi - 1)}
                  style={{ backgroundColor: theme.inset, color: theme.text }}
                  className="w-8 h-8 rounded-md font-mono font-bold cursor-pointer"
                >
                  −
                </button>
                <span style={{ color: theme.text }} className="font-mono text-sm font-bold min-w-[44px] text-center">
                  {getMidiNoteLabel(midi, useFlats)}
                </span>
                <button
                  type="button"
                  onClick={() => handleChangeStringMidi(idx, midi + 1)}
                  style={{ backgroundColor: theme.inset, color: theme.text }}
                  className="w-8 h-8 rounded-md font-mono font-bold cursor-pointer"
                >
                  +
                </button>
              </div>
            </div>
          ) : (
            <div
              key={idx}
              style={{ backgroundColor: theme.surfaceAlt, borderColor: theme.border }}
              className="border rounded-lg py-1.5 px-2 flex items-center justify-between gap-1"
            >
              <span style={{ color: theme.textMuted }} className="text-[11.5px] font-mono">{idx + 1}번</span>
              <span style={{ color: theme.text }} className="font-mono text-xs font-bold">
                {getMidiNoteLabel(midi, useFlats)}
              </span>
              <div className="flex items-center gap-0.5">
                <button
                  type="button"
                  onClick={() => handleChangeStringMidi(idx, midi - 1)}
                  style={{ color: theme.textSub, backgroundColor: theme.inset }}
                  className="w-5 h-5 rounded text-[12px] font-mono cursor-pointer leading-none hover:opacity-80"
                  title={`${idx + 1}번줄 반음 내리기`}
                >
                  −
                </button>
                <button
                  type="button"
                  onClick={() => handleChangeStringMidi(idx, midi + 1)}
                  style={{ color: theme.textSub, backgroundColor: theme.inset }}
                  className="w-5 h-5 rounded text-[12px] font-mono cursor-pointer leading-none hover:opacity-80"
                  title={`${idx + 1}번줄 반음 올리기`}
                >
                  +
                </button>
              </div>
            </div>
          )
        )}
      </div>

      {isMobileCard && (
        <div style={{ borderColor: theme.border }} className="pt-3 border-t space-y-2.5">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsMetroPlaying((v) => !v)}
              style={{ backgroundColor: isMetroPlaying ? theme.danger : theme.play, color: '#FFFFFF' }}
              className="flex-1 py-2.5 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Icon name={isMetroPlaying ? 'stop' : 'play'} className="w-3.5 h-3.5" />
              <span>{isMetroPlaying ? '메트로놈 정지' : '메트로놈 시작'}</span>
            </button>
            <button
              type="button"
              onClick={handleTapTempo}
              style={{ backgroundColor: theme.inset, color: theme.text }}
              className="px-4 py-2.5 rounded-lg font-mono text-xs font-bold cursor-pointer"
            >
              TAP
            </button>
          </div>
          <div className="flex items-center justify-between gap-1">
            {[-5, -1].map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => setBpm((b) => Math.max(40, b + d))}
                style={{ backgroundColor: theme.inset, color: theme.text }}
                className="px-3 py-1.5 rounded-md font-mono text-xs font-bold cursor-pointer"
              >
                {d}
              </button>
            ))}
            <span style={{ color: theme.text }} className="font-mono text-lg font-bold tabular-nums">
              {bpm} <span style={{ color: theme.textMuted }} className="text-[11px]">BPM</span>
            </span>
            {[1, 5].map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => setBpm((b) => Math.min(240, b + d))}
                style={{ backgroundColor: theme.inset, color: theme.text }}
                className="px-3 py-1.5 rounded-md font-mono text-xs font-bold cursor-pointer"
              >
                +{d}
              </button>
            ))}
          </div>
        </div>
      )}
    </section>
  );

  const renderFretboardCard = (isCompact = false) => (
    <section
      style={{
        backgroundColor: theme.surface,
        borderColor: theme.border,
        boxShadow: theme.shadow
      }}
      className={`border rounded-xl space-y-2.5 ${isCompact ? 'p-2.5' : 'p-4'}`}
    >
      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-2 text-xs">
        <div className="flex flex-wrap items-center gap-2.5">
          {isCompact ? (
            <div style={{ backgroundColor: theme.inset }} className="inline-flex rounded-md p-0.5">
              {[
                { id: 'split', label: '2단(12+12)' },
                { id: 'scroll', label: '스크롤' }
              ].map((mode) => (
                <button
                  key={mode.id}
                  type="button"
                  onClick={() => setBoardLayout(mode.id)}
                  style={{
                    backgroundColor: boardLayout === mode.id ? theme.surface : 'transparent',
                    color: boardLayout === mode.id ? theme.text : theme.textMuted
                  }}
                  className="px-2 py-1 rounded text-[11.5px] font-semibold cursor-pointer"
                >
                  {mode.label}
                </button>
              ))}
            </div>
          ) : (
            <>
              <span style={{ color: theme.text }} className="font-bold text-[13px] flex items-center gap-1.5">
                <span style={{ color: theme.accent }}>
                  <Icon name="neckMark" className="w-4 h-4" />
                </span>
                {INSTRUMENTS[instrument].label} · 1–24프렛{leftHanded ? ' (왼손)' : ''}
              </span>

              <div style={{ color: theme.textMuted }} className="flex flex-wrap items-center gap-2.5 text-[12px]">
                <span className="inline-flex items-center gap-1">
                  <span
                    className="w-2.5 h-2.5 rounded-[3px] inline-block"
                    style={{ backgroundColor: primaryLayerTheme.bg, border: `1.5px solid ${theme.text}` }}
                  />
                  루트(R)
                </span>
                <span className="inline-flex items-center gap-1">
                  <span
                    className="w-2.5 h-2.5 rounded-full inline-block"
                    style={{ background: `linear-gradient(135deg, ${LAYER_THEMES[0].bg} 49%, ${LAYER_THEMES[1].bg} 51%)` }}
                  />
                  공통음
                </span>
                <span className="inline-flex items-center gap-1">
                  <span
                    className="w-2.5 h-2.5 rounded-full inline-block"
                    style={{ backgroundColor: theme.play }}
                  />
                  재생 중
                </span>
                <span className="inline-flex items-center gap-1">
                  <span
                    className="w-2 h-2.5 rounded-[2px] inline-block border"
                    style={{ background: (WOOD_THEMES[woodFinish] || WOOD_THEMES.rosewood).nutBg, borderColor: theme.borderStrong }}
                  />
                  N 위 개방현
                </span>
              </div>
            </>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-1.5 justify-between sm:justify-end">
          {!isCompact && (
            <div style={{ backgroundColor: theme.inset }} className="inline-flex rounded-lg p-0.5" title="지판 배치">
              {[
                { id: 'split', label: '2단(12+12)' },
                { id: 'scroll', label: '한 줄' }
              ].map((mode) => (
                <button
                  key={mode.id}
                  type="button"
                  onClick={() => setBoardLayout(mode.id)}
                  aria-pressed={boardLayout === mode.id}
                  style={{
                    backgroundColor: boardLayout === mode.id ? theme.surface : 'transparent',
                    color: boardLayout === mode.id ? theme.text : theme.textMuted
                  }}
                  className="px-2 py-1 rounded-md text-[12px] font-semibold cursor-pointer whitespace-nowrap"
                >
                  {mode.label}
                </button>
              ))}
            </div>
          )}
          <button
            type="button"
            onClick={() => setClickSound((v) => !v)}
            aria-pressed={clickSound}
            title={clickSound ? '지판을 누를 때 소리 끄기' : '지판을 누를 때 소리 켜기'}
            style={{
              backgroundColor: clickSound ? theme.playSoft : theme.inset,
              borderColor: clickSound ? theme.playBorder : 'transparent',
              color: clickSound ? theme.play : theme.textSub
            }}
            className="inline-flex items-center gap-1 px-2 py-1 rounded-lg border text-[12px] font-semibold cursor-pointer whitespace-nowrap"
          >
            <Icon name={clickSound ? 'volume' : 'mute'} className="w-3.5 h-3.5" />
            {isCompact ? (clickSound ? '소리 켬' : '소리 끔') : `클릭 소리 ${clickSound ? '켬' : '끔'}`}
          </button>
          <div
            style={{ backgroundColor: theme.inset }}
            className="inline-flex items-center gap-1.5 px-2 py-1 rounded-lg"
            title="지판 목재 마감"
          >
            {Object.values(WOOD_THEMES).map((w) => (
              <button
                key={w.id}
                type="button"
                onClick={() => setWoodFinish(w.id)}
                title={`${w.label} 지판`}
                className="flex items-center gap-1 cursor-pointer"
              >
                <span
                  style={{
                    backgroundColor: w.swatch,
                    outline: woodFinish === w.id ? `2px solid ${theme.text}` : `1px solid ${theme.borderStrong}`,
                    outlineOffset: '1px'
                  }}
                  className="w-3.5 h-3.5 rounded-full inline-block"
                />
                {!isCompact && (
                  <span
                    style={{
                      color: woodFinish === w.id ? theme.text : theme.textMuted,
                      fontWeight: woodFinish === w.id ? 700 : 500
                    }}
                    className="text-[12px]"
                  >
                    {w.label}
                  </span>
                )}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1">
            {!isCompact && <span style={{ color: theme.textMuted }} className="text-[12px] mr-0.5">이동</span>}
            {(isCompact ? [1, 5, 12, 17, 24] : [1, 5, 9, 12, 17, 24]).map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => scrollToFret(f)}
                style={{ color: theme.textSub, backgroundColor: theme.inset }}
                className={`rounded font-mono font-semibold cursor-pointer hover:opacity-80 ${
                  isCompact ? 'px-1.5 py-0.5 text-[11px]' : 'px-2 py-0.5 text-[12px]'
                }`}
              >
                {isCompact ? f : `${f}F`}
              </button>
            ))}
          </div>
        </div>
      </div>

      {!isCompact && (
        <div
          style={{
            backgroundColor: theme.surfaceAlt,
            borderColor: lastNoteMeta ? theme.accentBorder : theme.border
          }}
          className="border rounded-lg px-3 py-2 flex flex-wrap items-center justify-between gap-2 min-h-[38px]"
        >
          {lastNoteMeta ? (
            <>
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span style={{ color: theme.textMuted }} className="text-[12px]">선택한 음</span>
                <span
                  style={{ backgroundColor: theme.accent, color: '#FFFFFF' }}
                  className="px-2 py-0.5 rounded font-mono font-bold text-xs"
                >
                  {lastNoteMeta.noteLabel}
                </span>
                <span style={{ color: theme.text }} className="font-semibold">{lastNoteMeta.posLabel}</span>
                <span
                  style={{ backgroundColor: theme.goldSoft, color: theme.goldText, borderColor: theme.goldBorder }}
                  className="px-1.5 py-0.5 rounded border font-mono text-[12px] font-bold"
                >
                  {lastNoteMeta.intervalText}
                </span>
                <span style={{ color: theme.textMuted }} className="text-[12px] hidden md:inline">
                  (동일 옥타브 위치가 점선으로 함께 표시됨)
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => scrollToFret(lastClickedNote.isOpen ? 1 : lastClickedNote.fret)}
                  style={{
                    backgroundColor: offscreenDir ? theme.accent : theme.inset,
                    color: offscreenDir ? '#FFFFFF' : theme.text
                  }}
                  className="px-2.5 py-1 rounded-md text-[12px] font-semibold flex items-center gap-1 cursor-pointer"
                >
                  <Icon name="crosshair" className="w-3 h-3" />
                  <span>{offscreenDir === 'left' ? '← 음 위치로' : offscreenDir === 'right' ? '음 위치로 →' : '위치 보기'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setLastClickedNote(null)}
                  style={{ color: theme.textMuted, backgroundColor: theme.inset }}
                  className="p-1 rounded-md cursor-pointer hover:opacity-75"
                  title="선택 해제"
                >
                  <Icon name="x" className="w-3.5 h-3.5" />
                </button>
              </div>
            </>
          ) : (
            <span style={{ color: theme.textMuted }} className="text-[12px]">
              지판의 음을 누르면 여기에 음이름·줄·프렛·도수가 표시돼요. 스크롤해도 계속 보입니다.
            </span>
          )}
        </div>
      )}

      <FretboardView {...fretboardProps} />

      {!isCompact && (
        <div
          style={{ color: theme.textMuted }}
          className="flex flex-wrap items-center justify-between gap-2 text-[12px] pt-0.5"
        >
          <span>N 칸은 개방현(0프렛)이에요. 음을 눌러 위치를 확인해 보세요.</span>
          <span className="font-mono">
            {positionBox.enabled ? `포지션 박스 ${activeBoxMin}–${activeBoxMax}F 강조 중 · ` : ''}Space: 블럭 반복 재생
          </span>
        </div>
      )}
    </section>
  );

  const renderBlockPracticeBar = (isCompact = false) => (
    <section
      style={{
        backgroundColor: theme.surface,
        borderColor: theme.border,
        boxShadow: theme.shadow
      }}
      className={`border rounded-xl space-y-2.5 ${isCompact ? 'p-3' : 'p-4'}`}
    >
      <div className="flex flex-wrap items-center gap-1.5">
        <span style={{ color: theme.text }} className="text-xs font-bold mr-1 flex items-center gap-1">
          <span style={{ color: theme.play }}>
            <Icon name="repeat" className="w-3.5 h-3.5" />
          </span>
          포지션 블럭
        </span>

        <div style={{ backgroundColor: theme.inset }} className="inline-flex rounded-md p-0.5">
          <button
            type="button"
            onClick={() => setPositionBox((p) => ({ ...p, enabled: false }))}
            style={{
              backgroundColor: !positionBox.enabled ? theme.surface : 'transparent',
              color: !positionBox.enabled ? theme.text : theme.textMuted
            }}
            className="px-2 py-1 rounded text-[12px] font-semibold cursor-pointer"
          >
            전체
          </button>
          <button
            type="button"
            onClick={() => { setBoxFormatMode('five-box'); setPositionBox((p) => ({ ...p, enabled: true })); }}
            style={{
              backgroundColor: positionBox.enabled && boxFormatMode === 'five-box' ? theme.surface : 'transparent',
              color: positionBox.enabled && boxFormatMode === 'five-box' ? theme.text : theme.textMuted
            }}
            className="px-2 py-1 rounded text-[12px] font-semibold cursor-pointer"
          >
            5포지션
          </button>
          <button
            type="button"
            onClick={() => { setBoxFormatMode('three-nps'); setPositionBox((p) => ({ ...p, enabled: true })); }}
            style={{
              backgroundColor: positionBox.enabled && boxFormatMode === 'three-nps' ? theme.surface : 'transparent',
              color: positionBox.enabled && boxFormatMode === 'three-nps' ? theme.text : theme.textMuted
            }}
            className="px-2 py-1 rounded text-[12px] font-semibold cursor-pointer"
          >
            3NPS
          </button>
        </div>

        <div className="flex items-center gap-1 overflow-x-auto pb-0.5">
          {standardBoxes.map((box) => {
            const active = positionBox.enabled && activeBoxMin === box.start && activeBoxMax === box.end;
            return (
              <button
                key={box.id}
                type="button"
                onClick={() => handleApplyPositionBox(box)}
                style={{
                  backgroundColor: active ? theme.accentSoft : 'transparent',
                  borderColor: active ? theme.accentBorder : theme.border,
                  color: active ? theme.accent : theme.textSub
                }}
                className="shrink-0 px-2 py-1 rounded-md border text-[12px] font-semibold cursor-pointer flex items-center gap-1"
              >
                <span>{box.name}</span>
                <span className="font-mono text-[11px] opacity-80">{box.includesOpen ? 'N' : box.start}–{box.end}</span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => setShowCustomRange((v) => !v)}
          style={{
            backgroundColor: showCustomRange ? theme.inset : theme.surfaceAlt,
            borderColor: theme.border,
            color: theme.textSub
          }}
          className="ml-auto px-2 py-1 rounded-md border text-[12px] font-medium cursor-pointer flex items-center gap-1"
        >
          <span className="font-mono">{activeBoxMin}–{activeBoxMax}F</span>
          <Icon name="chevronDown" className={`w-3 h-3 transition-transform ${showCustomRange ? 'rotate-180' : ''}`} />
        </button>
      </div>

      {showCustomRange && (
        <div
          style={{ backgroundColor: theme.inset }}
          className="rounded-lg px-3 py-2 flex flex-wrap items-center gap-4 text-xs"
        >
          <div className="flex items-center gap-2 flex-1 min-w-[140px]">
            <span style={{ color: theme.textMuted }} className="text-[12px]">시작</span>
            <input
              type="range"
              min="1"
              max="24"
              value={positionBox.start}
              onChange={(e) => setPositionBox((p) => ({ ...p, enabled: true, start: Number(e.target.value) }))}
              style={{ accentColor: theme.accent }}
              className="w-full cursor-pointer"
            />
            <span style={{ color: theme.text }} className="font-mono font-bold w-7 text-right">{positionBox.start}F</span>
          </div>
          <div className="flex items-center gap-2 flex-1 min-w-[140px]">
            <span style={{ color: theme.textMuted }} className="text-[12px]">끝</span>
            <input
              type="range"
              min="1"
              max="24"
              value={positionBox.end}
              onChange={(e) => setPositionBox((p) => ({ ...p, enabled: true, end: Number(e.target.value) }))}
              style={{ accentColor: theme.accent }}
              className="w-full cursor-pointer"
            />
            <span style={{ color: theme.text }} className="font-mono font-bold w-7 text-right">{positionBox.end}F</span>
          </div>
        </div>
      )}

      <div
        style={{ borderColor: theme.border }}
        className="pt-2.5 border-t flex flex-wrap items-center justify-between gap-2"
      >
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={handleToggleBlockPlay}
            style={{
              backgroundColor: isBlockPlaying ? theme.danger : theme.play,
              color: '#FFFFFF'
            }}
            className="h-8 px-3 rounded-lg text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition"
          >
            <Icon name={isBlockPlaying ? 'stop' : 'play'} className="w-3.5 h-3.5" />
            <span>{isBlockPlaying ? '정지' : '블럭 반복 재생'}</span>
            {!isCompact && (
              <span className="font-mono text-[11px] opacity-75 ml-0.5 hidden sm:inline">Space</span>
            )}
          </button>

          <div
            style={{ backgroundColor: theme.inset }}
            className="inline-flex items-center rounded-lg h-8 px-1 gap-0.5"
          >
            <button
              type="button"
              onClick={() => setBpm((b) => Math.max(40, b - 2))}
              style={{ color: theme.text }}
              className="w-6 h-6 rounded hover:opacity-70 text-sm font-mono cursor-pointer"
            >
              −
            </button>
            <span style={{ color: theme.text }} className="font-mono text-xs font-bold tabular-nums min-w-[54px] text-center">
              {bpm} <span style={{ color: theme.textMuted }} className="text-[11px] font-normal">BPM</span>
            </span>
            <button
              type="button"
              onClick={() => setBpm((b) => Math.min(240, b + 2))}
              style={{ color: theme.text }}
              className="w-6 h-6 rounded hover:opacity-70 text-sm font-mono cursor-pointer"
            >
              +
            </button>
          </div>

          <button
            type="button"
            onClick={handleTapTempo}
            style={{ backgroundColor: theme.inset, color: theme.textSub }}
            className="h-8 px-2 rounded-lg font-mono text-[11.5px] font-bold cursor-pointer"
            title="탭 템포"
          >
            TAP
          </button>

          <div style={{ backgroundColor: theme.inset }} className="inline-flex rounded-lg p-0.5 h-8 items-center">
            {BEAT_SUBDIVISIONS.map((sub) => (
              <button
                key={sub.id}
                type="button"
                onClick={() => setBlockSubdivision(sub.id)}
                style={{
                  backgroundColor: blockSubdivision === sub.id ? theme.surface : 'transparent',
                  color: blockSubdivision === sub.id ? theme.text : theme.textMuted
                }}
                className="px-2 h-7 rounded-md text-[12px] font-semibold cursor-pointer"
              >
                {sub.label}
              </button>
            ))}
          </div>

          <div style={{ backgroundColor: theme.inset }} className="inline-flex rounded-lg p-0.5 h-8 items-center">
            {BLOCK_DIRECTIONS.map((dir) => (
              <button
                key={dir.id}
                type="button"
                onClick={() => setBlockDirection(dir.id)}
                style={{
                  backgroundColor: blockDirection === dir.id ? theme.surface : 'transparent',
                  color: blockDirection === dir.id ? theme.text : theme.textMuted
                }}
                className="px-2 h-7 rounded-md text-[12px] font-semibold cursor-pointer"
                title={dir.label}
              >
                {isCompact ? dir.shortLabel : dir.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setBlockWithClick((v) => !v)}
            style={{
              backgroundColor: blockWithClick ? theme.playSoft : 'transparent',
              borderColor: blockWithClick ? theme.playBorder : theme.border,
              color: blockWithClick ? theme.play : theme.textMuted
            }}
            className="h-8 px-2.5 rounded-lg border text-[12px] font-semibold cursor-pointer"
          >
            박자 클릭
          </button>

          {activeBoxMin === 1 && (
            <button
              type="button"
              onClick={() => setBlockIncludeOpen((v) => !v)}
              style={{
                backgroundColor: blockIncludeOpen ? theme.goldSoft : 'transparent',
                borderColor: blockIncludeOpen ? theme.goldBorder : theme.border,
                color: blockIncludeOpen ? theme.goldText : theme.textMuted
              }}
              className="h-8 px-2.5 rounded-lg border text-[12px] font-semibold cursor-pointer"
            >
              개방현 포함
            </button>
          )}
        </div>

        <div style={{ color: theme.textMuted }} className="text-[12px] font-mono tabular-nums ml-auto">
          {isBlockPlaying && playingBlockNote ? (
            <span style={{ color: theme.play }} className="font-bold flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ backgroundColor: theme.play }} />
              {getMidiNoteLabel(playingBlockNote.midi, useFlats)} · {playingBlockNote.stringNum}번 {playingBlockNote.isOpen ? '개방' : `${playingBlockNote.fret}F`} ({playingBlockNote.stepIdx + 1}/{playingBlockNote.totalSteps})
            </span>
          ) : (
            <span>블럭 내 {blockSequenceNotes.length}음 · 정지할 때까지 반복</span>
          )}
        </div>
      </div>
    </section>
  );

  const renderLayerManagerPanel = (isCompact = false) => (
    <section
      style={{
        backgroundColor: theme.surface,
        borderColor: theme.border,
        boxShadow: theme.shadow
      }}
      className={`border rounded-xl flex flex-col gap-3 ${isCompact ? 'p-3' : 'p-4'}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span style={{ color: theme.accent }}>
            <Icon name="layers" className="w-4 h-4" />
          </span>
          <h2 style={{ color: theme.text }} className="text-[13.5px] font-bold">
            스케일 오버레이
          </h2>
          <span
            style={{ backgroundColor: theme.inset, color: theme.textMuted }}
            className="font-mono text-[11.5px] px-1.5 py-0.5 rounded font-semibold"
          >
            {layers.length}/4
          </span>
          {hasSolo && (
            <button
              type="button"
              onClick={handleClearSolo}
              style={{ backgroundColor: theme.goldSoft, borderColor: theme.goldBorder, color: theme.goldText }}
              className="px-2 py-0.5 rounded border text-[11.5px] font-semibold cursor-pointer"
            >
              솔로 해제
            </button>
          )}
        </div>

        <button
          type="button"
          disabled={layers.length >= 4}
          onClick={handleAddLayer}
          style={{
            backgroundColor: layers.length >= 4 ? theme.inset : theme.activePillBg,
            color: layers.length >= 4 ? theme.textMuted : theme.activePillText
          }}
          className="px-2.5 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1 disabled:opacity-50 cursor-pointer"
        >
          <Icon name="plus" className="w-3.5 h-3.5" />
          <span>레이어 추가</span>
        </button>
      </div>

      <div className="flex flex-wrap items-center gap-1.5">
        <span style={{ color: theme.textMuted }} className="text-[12px] mr-0.5">추천 조합</span>
        {OVERLAY_RECIPES.map((rec) => (
          <button
            key={rec.name}
            type="button"
            onClick={() => handleApplyRecipe(rec)}
            style={{ backgroundColor: theme.inset, color: theme.textSub }}
            className="px-2.5 py-1 rounded-md text-[12px] font-medium cursor-pointer hover:opacity-80 transition"
            title={rec.desc}
          >
            {rec.name}
          </button>
        ))}
      </div>

      <div className="space-y-2.5">
        {layers.map((layer, idx) => {
          const lt = getLayerTheme(layer, idx);
          const sc = getScaleById(layer.scaleId);
          const isEffective = hasSolo ? layer.solo : layer.visible;
          const isPlayingThis = playingLayerId === layer.id;
          const isPickerOpen = layerColorPickerId === layer.id;

          return (
            <div
              key={layer.id}
              style={{
                backgroundColor: theme.surfaceAlt,
                borderColor: theme.border,
                borderLeftColor: lt.bg,
                borderLeftWidth: '4px',
                opacity: isEffective ? 1 : 0.62
              }}
              className="border rounded-lg p-3 space-y-2.5 transition-opacity"
            >
              <div className="flex flex-wrap items-center gap-2">
                <div className="relative flex items-center gap-1.5 shrink-0" data-color-popover-wrap="true">
                  <button
                    type="button"
                    onClick={() => setLayerColorPickerId(isPickerOpen ? null : layer.id)}
                    style={{
                      backgroundColor: lt.bg,
                      outline: isPickerOpen ? `2px solid ${theme.text}` : `1px solid rgba(0,0,0,0.18)`,
                      outlineOffset: '1.5px'
                    }}
                    className="w-6 h-6 rounded-full cursor-pointer transition-transform hover:scale-105"
                    title={`레이어 색상 변경 (${lt.name})`}
                  />
                  <span style={{ color: theme.textMuted }} className="font-mono text-[11.5px] font-bold w-4">
                    L{idx + 1}
                  </span>

                  {isPickerOpen && (
                    <div
                      style={{
                        backgroundColor: theme.surface,
                        borderColor: theme.borderStrong,
                        boxShadow: '0 8px 24px rgba(0,0,0,0.15)'
                      }}
                      className="absolute left-0 top-8 z-30 border rounded-lg p-2 flex items-center gap-1.5"
                    >
                      {LAYER_THEMES.map((cTheme, cIdx) => {
                        const selected = (typeof layer.colorIndex === 'number' ? layer.colorIndex : idx % LAYER_THEMES.length) === cIdx;
                        return (
                          <button
                            key={cTheme.name}
                            type="button"
                            title={cTheme.name}
                            onClick={() => {
                              handleUpdateLayer(layer.id, { colorIndex: cIdx });
                              setLayerColorPickerId(null);
                            }}
                            style={{
                              backgroundColor: cTheme.bg,
                              outline: selected ? `2px solid ${theme.text}` : 'none',
                              outlineOffset: '1.5px'
                            }}
                            className="w-5 h-5 rounded-full cursor-pointer transition-transform hover:scale-110"
                          />
                        );
                      })}
                    </div>
                  )}
                </div>

                <select
                  value={layer.root}
                  onChange={(e) => handleUpdateLayer(layer.id, { root: Number(e.target.value) })}
                  aria-label={`L${idx + 1} 루트음`}
                  style={{ backgroundColor: theme.surface, borderColor: theme.border, color: theme.text }}
                  className="h-8 w-[62px] border rounded-lg px-2 font-mono text-xs font-bold cursor-pointer focus:outline-none"
                >
                  {Array.from({ length: 12 }, (_, pc) => (
                    <option key={pc} value={pc} style={{ backgroundColor: theme.surface, color: theme.text }}>
                      {getNoteName(pc, useFlats)}
                    </option>
                  ))}
                </select>

                <select
                  value={layer.scaleId}
                  onChange={(e) => handleUpdateLayer(layer.id, { scaleId: e.target.value })}
                  aria-label={`L${idx + 1} 스케일`}
                  style={{ backgroundColor: theme.surface, borderColor: theme.border, color: theme.text }}
                  className="h-8 flex-1 min-w-[140px] border rounded-lg px-2.5 text-xs font-semibold cursor-pointer focus:outline-none"
                >
                  {SCALES.map((opt) => (
                    <option key={opt.id} value={opt.id} style={{ backgroundColor: theme.surface, color: theme.text }}>
                      {opt.name} ({opt.en})
                    </option>
                  ))}
                </select>

                <div className="flex items-center gap-1 ml-auto shrink-0">
                  <button
                    type="button"
                    onClick={() => handlePlayLayer(layer)}
                    style={{
                      backgroundColor: isPlayingThis ? theme.danger : theme.playSoft,
                      borderColor: isPlayingThis ? theme.danger : theme.playBorder,
                      color: isPlayingThis ? '#FFFFFF' : theme.play
                    }}
                    className="h-8 px-2.5 rounded-lg border text-[12px] font-semibold flex items-center gap-1 cursor-pointer"
                    title="스케일 상·하행 미리듣기"
                  >
                    <Icon name={isPlayingThis ? 'stop' : 'play'} className="w-3 h-3" />
                    {!isCompact && <span>{isPlayingThis ? '정지' : '재생'}</span>}
                  </button>

                  <button
                    type="button"
                    onClick={() => handleToggleSolo(layer.id)}
                    style={{
                      backgroundColor: layer.solo ? theme.goldSoft : theme.inset,
                      borderColor: layer.solo ? theme.goldBorder : 'transparent',
                      color: layer.solo ? theme.goldText : theme.textSub
                    }}
                    className="w-8 h-8 rounded-lg border font-mono text-[12px] font-bold cursor-pointer"
                    title="솔로 보기 (S)"
                  >
                    S
                  </button>

                  <button
                    type="button"
                    onClick={() => handleUpdateLayer(layer.id, { visible: !layer.visible })}
                    style={{
                      backgroundColor: theme.inset,
                      color: layer.visible ? theme.text : theme.textMuted
                    }}
                    className="w-8 h-8 rounded-lg flex items-center justify-center cursor-pointer"
                    title="표시 / 숨김"
                  >
                    <Icon name={layer.visible ? 'eye' : 'eyeOff'} className="w-3.5 h-3.5" />
                  </button>

                  <button
                    type="button"
                    disabled={layers.length <= 1}
                    onClick={() => handleRemoveLayer(layer.id)}
                    style={{ backgroundColor: theme.inset, color: theme.textSub }}
                    className="w-8 h-8 rounded-lg flex items-center justify-center disabled:opacity-30 cursor-pointer"
                    title="레이어 삭제"
                  >
                    <Icon name="trash" className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-1">
                {sc.intervals.map((iv) => {
                  const pc = (layer.root + iv) % 12;
                  const isNowPlaying = playingBlockNote && playingBlockNote.pc === pc;
                  const isRoot = iv === 0;
                  return (
                    <span
                      key={iv}
                      style={{
                        backgroundColor: isNowPlaying
                          ? theme.play
                          : isRoot
                          ? lt.soft
                          : theme.surface,
                        borderColor: isNowPlaying
                          ? theme.play
                          : isRoot
                          ? lt.bg
                          : theme.border,
                        color: isNowPlaying
                          ? '#FFFFFF'
                          : isRoot
                          ? theme.text
                          : theme.textSub
                      }}
                      className="border rounded px-1.5 py-0.5 font-mono text-[11.5px] font-semibold inline-flex items-baseline gap-0.5 transition-colors"
                    >
                      <span>{getNoteName(pc, useFlats)}</span>
                      <span aria-hidden="true" className="opacity-35">·</span>
                      <span className="text-[11px] opacity-75">{getScaleIntervalDisplay(layer.scaleId, iv)}</span>
                    </span>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );

  const renderAnalysisPanel = () => (
    <section
      style={{
        backgroundColor: theme.surface,
        borderColor: theme.border,
        boxShadow: theme.shadow
      }}
      className="border rounded-xl p-4 flex flex-col gap-3"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span style={{ color: theme.accent }}>
            <Icon name="chart" className="w-4 h-4" />
          </span>
          <h2 style={{ color: theme.text }} className="text-[13.5px] font-bold">
            공통음 &amp; 이론 분석
          </h2>
        </div>
        <span style={{ color: theme.textMuted }} className="text-[12px] font-mono">
          활성 {visibleLayers.length}개
        </span>
      </div>

      {visibleLayers.length >= 2 && (
        <div
          style={{ backgroundColor: theme.goldSoft, borderColor: theme.goldBorder }}
          className="border rounded-lg p-3 space-y-2"
        >
          <div className="flex items-center justify-between gap-2">
            <span style={{ color: theme.goldText }} className="text-xs font-bold">
              공통 타겟 노트 ({analysisData.sharedNotes.length}음)
            </span>
            <div style={{ backgroundColor: theme.surface }} className="inline-flex rounded p-0.5">
              {[
                { id: 'all', label: '전체' },
                { id: 'common', label: '공통' },
                { id: 'unique', label: '차이' }
              ].map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setOverlayFilter(f.id)}
                  style={{
                    backgroundColor: overlayFilter === f.id ? theme.accentSoft : 'transparent',
                    color: overlayFilter === f.id ? theme.accent : theme.textMuted
                  }}
                  className="px-1.5 py-0.5 rounded text-[11px] font-semibold cursor-pointer"
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          {analysisData.sharedNotes.length === 0 ? (
            <p style={{ color: theme.textSub }} className="text-xs">겹치는 공통음이 없습니다.</p>
          ) : (
            <div className="flex flex-wrap gap-1.5">
              {analysisData.sharedNotes.map(({ pc }) => (
                <span
                  key={pc}
                  style={{ backgroundColor: theme.surface, color: theme.text, borderColor: theme.goldBorder }}
                  className="px-2 py-0.5 rounded border font-mono text-xs font-bold"
                >
                  {getNoteName(pc, useFlats)}
                </span>
              ))}
            </div>
          )}
        </div>
      )}

      {visibleLayers.length === 0 ? (
        <p style={{ color: theme.textMuted }} className="text-xs py-4 text-center">
          표시 중인 스케일 레이어가 없습니다.
        </p>
      ) : (
        <div className="space-y-2">
          {visibleLayers.map((layer, idx) => {
            const lt = getLayerTheme(layer, idx);
            const sc = getScaleById(layer.scaleId);
            const map = layerMaps.get(layer.id);
            const uniquePcs = [];
            if (map && visibleLayers.length >= 2) {
              map.forEach((_, pc) => {
                if ((analysisData.pcCount.get(pc)?.length || 0) === 1) uniquePcs.push(pc);
              });
            }
            return (
              <div
                key={layer.id}
                style={{ backgroundColor: theme.surfaceAlt, borderColor: theme.border }}
                className="border rounded-lg p-3 space-y-1.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: lt.bg }} />
                    <span style={{ color: theme.text }} className="text-xs font-bold truncate">
                      {getNoteName(layer.root, useFlats)} {sc.name}
                    </span>
                  </div>
                  <span style={{ color: theme.textMuted }} className="font-mono text-[11.5px] shrink-0">
                    {sc.intervals.length}음
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5 font-mono text-[12px]">
                  {sc.intervals.map((iv) => (
                    <span
                      key={iv}
                      style={{
                        color: iv === 0 ? theme.accent : theme.textSub,
                        fontWeight: iv === 0 ? 700 : 500
                      }}
                    >
                      {getNoteName((layer.root + iv) % 12, useFlats)}
                      <span aria-hidden="true" style={{ opacity: 0.4 }} className="mx-0.5">·</span>
                      <span style={{ color: theme.textMuted }} className="text-[11px]">
                        {getScaleIntervalDisplay(layer.scaleId, iv)}
                      </span>
                    </span>
                  ))}
                </div>
                {uniquePcs.length > 0 && (
                  <div style={{ color: theme.textMuted }} className="text-[12px]">
                    고유 색채음:{' '}
                    <span style={{ color: theme.text }} className="font-mono font-semibold">
                      {uniquePcs.map((pc) => getNoteName(pc, useFlats)).join(' · ')}
                    </span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </section>
  );

  // ==================== 렌더링 분기 1: 모바일 앱 버전 ====================
  if (activeUi === 'mobile') {
    return (
      <div
        style={{ backgroundColor: theme.bg, color: theme.text }}
        className="min-h-screen pb-[118px] transition-colors"
      >
        <header
          style={{ backgroundColor: theme.surface, borderColor: theme.border }}
          className="sticky top-0 z-40 border-b px-3 py-2 space-y-2"
        >
          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => setMobileTab('board')}
              className="flex items-center gap-1.5 cursor-pointer shrink-0"
            >
              <span style={{ color: theme.accent }}>
                <Icon name="neckMark" className="w-5 h-5" />
              </span>
              <span className="text-[14px] font-black tracking-tight whitespace-nowrap" style={{ fontWeight: 900 }}>
                FretBoards
              </span>
            </button>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setIsMetroPlaying((v) => !v)}
                style={{
                  backgroundColor: isMetroPlaying ? theme.playSoft : theme.inset,
                  color: isMetroPlaying ? theme.play : theme.textSub
                }}
                className="px-2 h-7 rounded-md font-mono text-[11.5px] font-bold flex items-center gap-1 cursor-pointer"
              >
                <span
                  className="w-1.5 h-1.5 rounded-full"
                  style={{
                    backgroundColor: isMetroPlaying
                      ? (metroBeat % 4 === 1 ? theme.accent : theme.play)
                      : theme.textMuted
                  }}
                />
                {bpm}
              </button>

              <button
                type="button"
                onClick={() => { setMobileTab((p) => (p === 'theory' ? 'board' : 'theory')); window.scrollTo({ top: 0 }); }}
                style={{
                  backgroundColor: mobileTab === 'theory' ? theme.activePillBg : theme.inset,
                  color: mobileTab === 'theory' ? theme.activePillText : theme.textSub
                }}
                className="px-2 h-7 rounded-md text-[11.5px] font-semibold cursor-pointer"
              >
                이론
              </button>

              <button
                type="button"
                onClick={() => { setMobileTab((p) => (p === 'guide' ? 'board' : 'guide')); window.scrollTo({ top: 0 }); }}
                style={{
                  backgroundColor: mobileTab === 'guide' ? theme.activePillBg : theme.inset,
                  color: mobileTab === 'guide' ? theme.activePillText : theme.textSub
                }}
                className="px-2 h-7 rounded-md text-[11.5px] font-semibold cursor-pointer"
              >
                가이드
              </button>

              <button
                type="button"
                onClick={() => setColorMode((m) => (m === 'light' ? 'dark' : 'light'))}
                style={{ backgroundColor: theme.inset, color: theme.textSub }}
                className="w-7 h-7 rounded-md flex items-center justify-center cursor-pointer"
                title="테마 전환"
              >
                <Icon name={colorMode === 'light' ? 'moon' : 'sun'} className="w-3.5 h-3.5" />
              </button>

              <button
                type="button"
                onClick={() => setMuted((v) => !v)}
                style={{ backgroundColor: theme.inset, color: muted ? theme.danger : theme.textSub }}
                className="w-7 h-7 rounded-md flex items-center justify-center cursor-pointer"
              >
                <Icon name={muted ? 'mute' : 'volume'} className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <div style={{ backgroundColor: theme.inset }} className="inline-flex flex-1 rounded-lg p-0.5">
              {Object.values(INSTRUMENTS).map((inst) => (
                <button
                  key={inst.id}
                  type="button"
                  onClick={() => handleChangeInstrument(inst.id)}
                  style={{
                    backgroundColor: instrument === inst.id ? theme.surface : 'transparent',
                    color: instrument === inst.id ? theme.text : theme.textMuted
                  }}
                  className="flex-1 py-1 rounded-md text-[12px] font-semibold cursor-pointer"
                >
                  {inst.label}
                </button>
              ))}
            </div>
          </div>
        </header>

        <main className="p-2.5 space-y-2.5">
          {mobileTab === 'board' && (
            <>
              <section
                style={{ backgroundColor: theme.surface, borderColor: theme.border }}
                className="border rounded-xl p-2 space-y-1.5"
              >
                <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
                  <button
                    type="button"
                    onClick={handleToggleAccidentals}
                    style={{
                      backgroundColor: useFlats ? theme.goldSoft : theme.inset,
                      borderColor: useFlats ? theme.goldBorder : theme.border,
                      color: useFlats ? theme.goldText : theme.text
                    }}
                    className="shrink-0 px-2 py-1 rounded-md border font-mono text-[11.5px] font-bold cursor-pointer"
                  >
                    {useFlats ? '♭' : '♯'}
                  </button>

                  <div style={{ backgroundColor: theme.inset }} className="inline-flex rounded-md p-0.5 shrink-0">
                    {[
                      { id: 'notes', label: '음' },
                      { id: 'intervals', label: '도수' },
                      { id: 'dots', label: '점' }
                    ].map((m) => (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => setLabelMode(m.id)}
                        style={{
                          backgroundColor: labelMode === m.id ? theme.surface : 'transparent',
                          color: labelMode === m.id ? theme.text : theme.textMuted
                        }}
                        className="px-2 py-1 rounded text-[11.5px] font-semibold cursor-pointer"
                      >
                        {m.label}
                      </button>
                    ))}
                  </div>

                  <div style={{ backgroundColor: theme.inset }} className="inline-flex rounded-md p-0.5 shrink-0">
                    {[
                      { id: 'all', label: '전체' },
                      { id: 'common', label: '공통' },
                      { id: 'unique', label: '차이' }
                    ].map((f) => (
                      <button
                        key={f.id}
                        type="button"
                        onClick={() => setOverlayFilter(f.id)}
                        style={{
                          backgroundColor: overlayFilter === f.id ? theme.accentSoft : 'transparent',
                          color: overlayFilter === f.id ? theme.accent : theme.textMuted
                        }}
                        className="px-2 py-1 rounded text-[11.5px] font-semibold cursor-pointer"
                      >
                        {f.label}
                      </button>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => setHighlightRoot((v) => !v)}
                    style={{
                      backgroundColor: highlightRoot ? theme.accentSoft : theme.inset,
                      color: highlightRoot ? theme.accent : theme.textMuted
                    }}
                    className="shrink-0 px-2 py-1 rounded-md text-[11.5px] font-bold cursor-pointer"
                  >
                    R
                  </button>

                  <button
                    type="button"
                    onClick={() => setLeftHanded((v) => !v)}
                    style={{
                      backgroundColor: leftHanded ? theme.activePillBg : theme.inset,
                      color: leftHanded ? theme.activePillText : theme.textMuted
                    }}
                    className="shrink-0 px-2 py-1 rounded-md text-[11.5px] font-semibold cursor-pointer"
                  >
                    왼손
                  </button>
                </div>

                <div className="flex items-center gap-1.5 overflow-x-auto text-[11.5px]">
                  {visibleLayers.length === 0 ? (
                    <span style={{ color: theme.textMuted }}>표시 중인 스케일 없음 — 하단 '스케일' 탭에서 확인</span>
                  ) : (
                    visibleLayers.map((l, idx) => {
                      const lt = getLayerTheme(l, idx);
                      return (
                        <span
                          key={l.id}
                          style={{ backgroundColor: theme.surfaceAlt, borderColor: theme.border, color: theme.text }}
                          className="shrink-0 inline-flex items-center gap-1 px-2 py-0.5 rounded-full border font-semibold"
                        >
                          <span className="w-2 h-2 rounded-full" style={{ backgroundColor: lt.bg }} />
                          {getNoteName(l.root, useFlats)} {getScaleById(l.scaleId).short}
                        </span>
                      );
                    })
                  )}
                </div>
              </section>

              {renderFretboardCard(true)}

              <CleanSectionDropdown
                value={mobileBoardPanel}
                items={mobileBoardPanelItems}
                onChange={setMobileBoardPanel}
                theme={theme}
                compact
              />

              {mobileBoardPanel === 'box' && renderBlockPracticeBar(true)}
              {mobileBoardPanel === 'layers' && renderLayerManagerPanel(true)}
              {mobileBoardPanel === 'analysis' && renderAnalysisPanel()}
            </>
          )}

          {mobileTab === 'layers' && renderLayerManagerPanel(true)}
          {mobileTab === 'tuning' && renderTuningAndOptionsPanel(true)}
          {mobileTab === 'analysis' && renderAnalysisPanel()}

          {mobileTab === 'tutorial' && (
            <TechniqueTutorialPage
              theme={theme}
              bpm={bpm}
              playingTutorialId={playingTutorialId}
              completedIds={completedTutorials}
              onToggleComplete={handleToggleTutorialComplete}
              onPlayDemo={handlePlayTutorialDemo}
              onPracticeOnBoard={handlePracticeOnBoard}
            />
          )}

          {mobileTab === 'theory' && (
            <ScaleTheoryPage
              theme={theme}
              useFlats={useFlats}
              bpm={bpm}
              section={theorySection}
              onChangeSection={setTheorySection}
              playingTheoryScaleId={playingTheoryScaleId}
              onToggleAccidentals={handleToggleAccidentals}
              onPlayTheoryScale={handlePlayTheoryScale}
              onApplyScaleToBoard={handleApplyScaleFromTheory}
            />
          )}

          {mobileTab === 'guide' && (
            <WorkspaceGuidePage
              theme={theme}
              woodFinish={woodFinish}
              onGoToWorkspace={() => { setMobileTab('board'); window.scrollTo({ top: 0 }); }}
              onGoToTheory={(sec = 'scales') => { setTheorySection(sec); setMobileTab('theory'); window.scrollTo({ top: 0 }); }}
              onApplyRoutine={handleApplyGuideRoutine}
            />
          )}
        </main>

        <div
          style={{ backgroundColor: theme.surfaceAlt, borderColor: theme.border }}
          className="fixed left-0 right-0 bottom-[58px] z-40 border-t px-3 py-1.5 flex items-center justify-between gap-2 min-h-[44px]"
        >
          {lastNoteMeta ? (
            <>
              <div className="flex items-center gap-2 min-w-0">
                <span style={{ backgroundColor: theme.accent, color: '#FFF' }} className="px-2 py-0.5 rounded font-mono font-bold text-xs shrink-0">
                  {lastNoteMeta.noteLabel}
                </span>
                <span style={{ color: theme.text }} className="text-xs font-semibold truncate">{lastNoteMeta.shortPos}</span>
                <span style={{ color: theme.textMuted }} className="font-mono text-[12px] truncate">{lastNoteMeta.intervalText}</span>
              </div>
              <button
                type="button"
                onClick={() => {
                  if (mobileTab !== 'board') setMobileTab('board');
                  window.setTimeout(() => scrollToFret(lastClickedNote.isOpen ? 1 : lastClickedNote.fret), 50);
                }}
                style={{
                  backgroundColor: offscreenDir ? theme.accent : theme.inset,
                  color: offscreenDir ? '#FFFFFF' : theme.text
                }}
                className="px-2.5 py-1 rounded-md text-[12px] font-semibold flex items-center gap-1 cursor-pointer shrink-0"
              >
                <Icon name="crosshair" className="w-3 h-3" />
                <span>{offscreenDir === 'left' ? '← 이동' : offscreenDir === 'right' ? '이동 →' : '위치'}</span>
              </button>
            </>
          ) : (
            <span style={{ color: theme.textMuted }} className="text-[12px]">
              지판의 음을 누르면 위치와 도수가 표시됩니다
            </span>
          )}
        </div>

        <nav
          style={{ backgroundColor: theme.surface, borderColor: theme.border }}
          className="fixed left-0 right-0 bottom-0 z-50 h-[58px] border-t grid grid-cols-5"
        >
          {[
            { id: 'board', label: '지판', icon: 'neckMark' },
            { id: 'layers', label: '스케일', icon: 'layers' },
            { id: 'tuning', label: '튜닝', icon: 'sliders' },
            { id: 'analysis', label: '분석', icon: 'chart' },
            { id: 'tutorial', label: '테크닉', icon: 'book' }
          ].map((tab) => {
            const active = mobileTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => { setMobileTab(tab.id); window.scrollTo({ top: 0 }); }}
                style={{
                  color: active ? theme.accent : theme.textMuted,
                  borderTopColor: active ? theme.accent : 'transparent'
                }}
                className="flex flex-col items-center justify-center gap-0.5 text-[11px] font-semibold border-t-2 cursor-pointer transition"
              >
                <Icon name={tab.icon} className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="fixed bottom-[112px] left-4 right-4 z-50 flex flex-col items-center pointer-events-none">
          {toasts.map((t) => (
            <div
              key={t.id}
              style={{ backgroundColor: theme.activePillBg, color: theme.activePillText }}
              className="px-3 py-1.5 rounded-lg text-xs font-medium shadow-md"
            >
              {t.message}
            </div>
          ))}
        </div>
      </div>
    );
  }

  // ==================== 렌더링 분기 2: PC 스튜디오 버전 ====================
  return (
    <div
      style={{ backgroundColor: theme.bg, color: theme.text }}
      className="min-h-screen transition-colors"
    >
      <header
        style={{ backgroundColor: theme.surface, borderColor: theme.border }}
        className="sticky top-0 z-40 border-b px-4 lg:px-6"
      >
        <div className="max-w-[1440px] mx-auto min-h-[56px] flex flex-wrap items-center justify-between gap-x-4">
          <div className="flex items-center gap-4 lg:gap-7 h-14">
            <button
              type="button"
              onClick={() => setDesktopPage('workspace')}
              className="flex items-center gap-2 cursor-pointer shrink-0"
            >
              <span style={{ color: theme.accent }}>
                <Icon name="neckMark" className="w-5 h-5" />
              </span>
              <span className="text-[17px] font-black tracking-tight whitespace-nowrap" style={{ fontWeight: 900 }}>
                FretBoards
              </span>
            </button>

            <nav className="flex items-center gap-3.5 lg:gap-5 h-full">
              {[
                { id: 'workspace', label: '지판' },
                { id: 'tutorial', label: '테크닉' },
                { id: 'theory', label: '이론' },
                { id: 'guide', label: '가이드' }
              ].map((navItem) => {
                const active = desktopPage === navItem.id;
                return (
                  <button
                    key={navItem.id}
                    type="button"
                    onClick={() => setDesktopPage(navItem.id)}
                    style={{
                      color: active ? theme.text : theme.textMuted,
                      borderBottomColor: active ? theme.accent : 'transparent'
                    }}
                    className={`h-full px-0.5 text-[13px] whitespace-nowrap border-b-2 cursor-pointer transition ${
                      active ? 'font-bold' : 'font-medium hover:opacity-80'
                    }`}
                  >
                    {navItem.label}
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="flex flex-wrap items-center justify-end gap-2 lg:gap-2.5 py-2 lg:py-0">
            <div style={{ backgroundColor: theme.inset }} className="inline-flex rounded-lg p-0.5">
              {Object.values(INSTRUMENTS).map((inst) => (
                <button
                  key={inst.id}
                  type="button"
                  onClick={() => handleChangeInstrument(inst.id)}
                  style={{
                    backgroundColor: instrument === inst.id ? theme.surface : 'transparent',
                    color: instrument === inst.id ? theme.text : theme.textMuted
                  }}
                  className="px-2 lg:px-2.5 py-1 rounded-md text-xs font-semibold cursor-pointer transition whitespace-nowrap"
                >
                  {inst.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setIsMetroPlaying((v) => !v)}
              style={{
                backgroundColor: isMetroPlaying ? theme.playSoft : theme.inset,
                borderColor: isMetroPlaying ? theme.playBorder : 'transparent',
                color: isMetroPlaying ? theme.play : theme.textSub
              }}
              className="h-8 px-2.5 rounded-lg border text-xs font-semibold flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
              title="독립 메트로놈 시작/정지"
            >
              <span
                className="w-2 h-2 rounded-full"
                style={{
                  backgroundColor: isMetroPlaying
                    ? (metroBeat % 4 === 1 ? theme.accent : theme.play)
                    : theme.textMuted
                }}
              />
              <span className="font-mono tabular-nums">{bpm} BPM</span>
            </button>

            <button
              type="button"
              onClick={() => setColorMode((m) => (m === 'light' ? 'dark' : 'light'))}
              style={{ backgroundColor: theme.inset, color: theme.textSub }}
              className="w-8 h-8 rounded-lg flex items-center justify-center cursor-pointer"
              title={colorMode === 'light' ? '다크 모드로 전환' : '라이트 모드로 전환'}
            >
              <Icon name={colorMode === 'light' ? 'moon' : 'sun'} className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => setMuted((v) => !v)}
              style={{ backgroundColor: theme.inset, color: muted ? theme.danger : theme.textSub }}
              className="w-8 h-8 rounded-lg flex items-center justify-center cursor-pointer"
              title="음소거 전환"
            >
              <Icon name={muted ? 'mute' : 'volume'} className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-[1440px] mx-auto px-4 lg:px-6 py-5 space-y-4">
        {desktopPage === 'workspace' ? (
          <>
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
              <div className="w-full md:max-w-[440px]">
                <CleanSectionDropdown
                  value={workspaceSection}
                  items={workspaceSectionItems}
                  onChange={setWorkspaceSection}
                  theme={theme}
                />
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                {visibleLayers.map((l, idx) => {
                  const lt = getLayerTheme(l, idx);
                  return (
                    <span
                      key={l.id}
                      style={{ backgroundColor: theme.surface, borderColor: theme.border, color: theme.text }}
                      className="border rounded-full px-2.5 py-1 text-xs font-semibold inline-flex items-center gap-1.5"
                    >
                      <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: lt.bg }} />
                      {getNoteName(l.root, useFlats)} {getScaleById(l.scaleId).short}
                    </span>
                  );
                })}
                {positionBox.enabled && (
                  <span
                    style={{ backgroundColor: theme.accentSoft, borderColor: theme.accentBorder, color: theme.accent }}
                    className="border rounded-full px-2.5 py-1 font-mono text-[12px] font-bold"
                  >
                    BOX {activeBoxMin}–{activeBoxMax}F
                  </span>
                )}
              </div>
            </div>

            {showWsPanel('tuning') && renderTuningAndOptionsPanel(false)}

            {renderFretboardCard(false)}

            {showWsPanel('box') && renderBlockPracticeBar(false)}

            {(showWsPanel('layers') || showWsPanel('analysis')) && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
                {showWsPanel('layers') && (
                  <div className={workspaceSection === 'all' ? 'lg:col-span-7' : 'lg:col-span-12'}>
                    {renderLayerManagerPanel(false)}
                  </div>
                )}
                {showWsPanel('analysis') && (
                  <div className={workspaceSection === 'all' ? 'lg:col-span-5' : 'lg:col-span-12'}>
                    {renderAnalysisPanel()}
                  </div>
                )}
              </div>
            )}
          </>
        ) : desktopPage === 'tutorial' ? (
          <TechniqueTutorialPage
            theme={theme}
            bpm={bpm}
            playingTutorialId={playingTutorialId}
            completedIds={completedTutorials}
            onToggleComplete={handleToggleTutorialComplete}
            onPlayDemo={handlePlayTutorialDemo}
            onPracticeOnBoard={handlePracticeOnBoard}
          />
        ) : desktopPage === 'theory' ? (
          <ScaleTheoryPage
            theme={theme}
            useFlats={useFlats}
            bpm={bpm}
            section={theorySection}
            onChangeSection={setTheorySection}
            playingTheoryScaleId={playingTheoryScaleId}
            onToggleAccidentals={handleToggleAccidentals}
            onPlayTheoryScale={handlePlayTheoryScale}
            onApplyScaleToBoard={handleApplyScaleFromTheory}
          />
        ) : (
          <WorkspaceGuidePage
            theme={theme}
            woodFinish={woodFinish}
            onGoToWorkspace={() => setDesktopPage('workspace')}
            onGoToTheory={(sec = 'scales') => { setTheorySection(sec); setDesktopPage('theory'); }}
            onApplyRoutine={handleApplyGuideRoutine}
          />
        )}
      </main>

      <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-1.5 pointer-events-none">
        {toasts.map((t) => (
          <div
            key={t.id}
            style={{ backgroundColor: theme.activePillBg, color: theme.activePillText }}
            className="px-3.5 py-2 rounded-lg text-xs font-medium shadow-lg"
          >
            {t.message}
          </div>
        ))}
      </div>
    </div>
  );
}

function App() {
  return (
    <WorkspaceErrorBoundary>
      <GuitarScaleWorkspaceApp />
    </WorkspaceErrorBoundary>
  );
}

// 안전한 앱 마운트 (DOM 로드 완료 및 오류 fallback 처리)
(function mountFretBoards() {
  const start = () => {
    const rootEl = document.getElementById('root');
    if (!rootEl) return;
    try {
      if (typeof ReactDOM !== 'undefined' && typeof ReactDOM.createRoot === 'function') {
        ReactDOM.createRoot(rootEl).render(<App />);
      } else if (typeof ReactDOM !== 'undefined') {
        ReactDOM.render(<App />, rootEl);
      } else {
        throw new Error('React 라이브러리를 불러오지 못했습니다.');
      }
    } catch (err) {
      rootEl.innerHTML =
        '<div style="min-height:100vh;display:flex;align-items:center;justify-content:center;padding:24px;background:#F4F1EB;color:#1E1B18;font-family:sans-serif;">' +
        '<div style="max-width:420px;background:#fff;border:1px solid #DFD9CE;border-radius:12px;padding:24px;text-align:center;">' +
        '<h2 style="margin:0 0 8px;color:#A63A3A;font-size:16px;">FretBoards 로딩 실패</h2>' +
        '<p style="margin:0;color:#57514A;font-size:13px;">인터넷 연결을 확인하거나 새로고침 후 다시 시도해 주세요.</p>' +
        '</div></div>';
    }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }
})();
  