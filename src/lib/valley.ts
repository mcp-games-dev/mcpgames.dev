import sharp from 'sharp';

export const valleyWidth = 420;
export const valleyHeight = 180;

export function drawValley() {
  const pixels = Buffer.alloc(valleyWidth * valleyHeight * 4);
  const palette = new Map<string, Buffer>();
  let paintOpaqueOnly = false;

  function box(
    x: number,
    y: number,
    width: number,
    height: number,
    fill: string,
  ) {
    let color = palette.get(fill);
    if (!color) {
      color = Buffer.from(fill.slice(1) + 'ff', 'hex');
      palette.set(fill, color);
    }
    const left = Math.round(x);
    const top = Math.round(y);
    const right = Math.min(valleyWidth, left + Math.round(width));
    const bottom = Math.min(valleyHeight, top + Math.round(height));
    for (let row = Math.max(0, top); row < bottom; row++) {
      for (let column = Math.max(0, left); column < right; column++) {
        const offset = (row * valleyWidth + column) * 4;
        if (!paintOpaqueOnly || pixels[offset + 3]) {
          color.copy(pixels, offset);
        }
      }
    }
  }

  // Keep the prototype's drawing order and random seed so every build yields the same pixel art.
  const paper = '#fff9eb',
    ink = '#1d1b1a',
    red = '#ff5129',
    gold = '#ffac44',
    light = '#ffe5a0';
  let seed = 713;
  function random(n: number) {
    seed = (1664525 * seed + 1013904223) >>> 0;
    return Math.floor((n * seed) / 4294967296);
  }
  function line(
    x: number,
    y: number,
    x2: number,
    y2: number,
    f: string,
    w = 1,
  ) {
    const n = Math.max(Math.abs(x2 - x), Math.abs(y2 - y), 1);
    for (let i = 0; i <= n; i++)
      box(x + ((x2 - x) * i) / n, y + ((y2 - y) * i) / n, w, w, f);
  }
  function cable(
    x: number,
    y: number,
    x2: number,
    y2: number,
    sag: number,
    f: string,
  ) {
    for (let i = 0; i <= x2 - x; i++) {
      const t = i / (x2 - x);
      box(x + i, y + (y2 - y) * t + sag * 4 * t * (1 - t), 1, 1, f);
    }
  }
  function disk(x: number, y: number, r: number, f: string) {
    for (let i = -r; i <= r; i++) {
      let a = Math.round(Math.sqrt(r * r - i * i));
      box(x - a, y + i, 2 * a + 1, 1, f);
    }
  }
  function cloud(x: number, y: number, w: number, k: number, f: string) {
    let a = 0;
    while (a < w) {
      let h =
          1 +
          Math.round(Math.sin((a / w) * Math.PI) * k * (0.4 + random(8) / 10)),
        b = 4 + random(10);
      box(x + a, y - h, b, h, f);
      box(x + a - 4, y - Math.ceil(h / 2), b + 8, Math.ceil(h / 2), f);
      a += b;
    }
    box(x - 10, y, w + 26, 1, f);
    box(x + 5, y + 3, Math.round(w / 3), 1, f);
  }
  const pale = '#ffdfaf',
    peach = '#ffbd7a';
  for (let i = 0; i < 140; i++) {
    let x = 169 + random(260),
      y = random(115);
    if (x > 185 + random(65) && random(2)) box(x, y, 1, 1, '#ffd399');
  }
  disk(305, 87, 65, '#ffcf7a');
  paintOpaqueOnly = true;
  [
    '#ffbf60',
    '#ffb252',
    '#ffa448',
    '#ff923d',
    '#ff7c36',
    '#ff6a30',
    red,
  ].forEach((f, i) => box(240, 32 + i * 12, 131, 13, f));
  paintOpaqueOnly = false;
  cloud(218, 50, 48, 6, pale);
  cloud(234, 51, 39, 5, paper);
  cloud(345, 40, 65, 9, pale);
  cloud(338, 43, 75, 9, paper);
  cloud(207, 81, 37, 6, pale);
  cloud(207, 82, 55, 6, paper);
  cloud(263, 66, 29, 4, '#ffe1a0');
  cloud(369, 71, 60, 11, pale);
  for (let [x, y, w] of [
    [226, 58, 21],
    [240, 61, 32],
    [350, 48, 38],
    [370, 52, 11],
    [278, 75, 22],
    [230, 88, 41],
    [320, 81, 32],
    [209, 90, 12],
  ])
    box(x, y, w, 1, paper);
  // Staggered sandstone mesas
  function ridge(points: [number, number][], col: string, shadow: string) {
    for (let i = 1; i < points.length; i++) {
      const [x, y] = points[i - 1],
        [u, v] = points[i];
      for (let j = x; j < u; j += 2) {
        const h = y + Math.round(((v - y) * (j - x)) / (u - x)) + random(2);
        box(j, h, 2, 180 - h, col);
        if (random(4) === 0)
          box(j, h + random(6), 1 + random(4), random(12), shadow);
      }
    }
  }
  ridge(
    [
      [145, 157],
      [170, 127],
      [193, 115],
      [207, 115],
      [212, 101],
      [215, 100],
      [217, 95],
      [222, 95],
      [226, 104],
      [241, 96],
      [250, 95],
      [253, 88],
      [259, 88],
      [264, 99],
      [301, 108],
      [341, 81],
      [360, 83],
      [374, 65],
      [399, 62],
      [409, 70],
      [421, 68],
    ],
    '#ffd294',
    '#ffbe7f',
  );
  ridge(
    [
      [136, 164],
      [176, 142],
      [192, 133],
      [208, 125],
      [215, 118],
      [231, 113],
      [236, 103],
      [243, 103],
      [246, 107],
      [255, 106],
      [259, 112],
      [276, 104],
      [280, 96],
      [285, 96],
      [285, 98],
      [304, 99],
      [325, 90],
      [350, 98],
      [376, 85],
      [390, 85],
      [410, 72],
      [421, 72],
    ],
    '#ffa560',
    '#ff9858',
  );
  // Birds
  for (let [x, y] of [
    [220, 66],
    [227, 61],
    [233, 67],
    [278, 38],
    [284, 35],
  ]) {
    box(x, y, 2, 1, '#85412f');
    box(x + 2, y + 1, 1, 1, '#85412f');
    box(x + 3, y, 2, 1, '#85412f');
  }
  function stack(
    x: number,
    y: number,
    w: number,
    h: number,
    side: string,
    mid: string,
    lit: string,
  ) {
    box(x, y, w, h, side);
    box(x + 1, y, w - 3, h, mid);
    box(x + 1, y, 1, h, lit);
    for (let j = 3; j < h * 0.64; j += 10) {
      box(x, y + j, w - 1, 4, side);
      box(x + 1, y + j, w - 3, 3, '#f16a37');
      box(x + 1, y + j, 1, 3, gold);
    }
    box(x - 1, y - 1, w + 2, 2, side);
    box(x, y - 1, w - 2, 1, lit);
    box(x - 1, y + h - 7, w + 2, 7, side);
    box(x, y + h - 6, 2, 6, mid);
  }
  function smoke(x: number, y: number, w: number) {
    const puffs: [number, number, number, number][] = [];
    for (let i = 0; i < 18; i++) {
      let r = Math.max(1, Math.round((1 + i / 3) * w) + random(2)),
        u = x + Math.floor(i * i * 0.17),
        v = y - Math.round(i * 1.52);
      puffs.push([u, v, r, i]);
    }
    for (const [u, v, r] of puffs) disk(u, v, r, '#fcc38b');
    for (const [u, v, r] of puffs) disk(u + 1, v - 1, r, '#ffdcaa');
    for (let [u, v, r, i] of puffs) {
      if (i > 4) disk(u + 2, v - 3, r - 1, paper);
    }
  }
  function pylon(x: number, y: number, h: number, f: string) {
    line(x - 4, y + h, x, y, f);
    line(x + 4, y + h, x, y, f);
    for (let j = 6; j < h; j += 6) {
      let a = Math.round((j / h) * 3);
      line(x - a, y + j, x + a, y + j + 5, f);
      line(x + a, y + j, x - a, y + j + 5, f);
    }
    for (let j of [3, 8]) {
      box(x - 5, y + j, 11, 1, f);
      box(x - 5, y + j + 1, 1, 2, f);
      box(x + 5, y + j + 1, 1, 2, f);
    }
  }
  const haze = '#da7048',
    rust = '#9c4936',
    brick = '#673630',
    iron = '#3c2b29';
  for (let i = 196; i < 420; i += 7) {
    let y = 117 + random(13) - Math.max(0, Math.floor((i - 232) / 10));
    box(i, y, 7 + random(7), 60, haze);
    if (random(3) == 1) box(i + 2, y - 6 - random(10), 2, 22, haze);
  }
  pylon(247, 90, 39, haze);
  pylon(279, 83, 40, haze);
  pylon(200, 111, 37, haze);
  for (let j of [3, 8]) {
    cable(195, 111 + j, 242, 90 + j, 8, haze);
    cable(242, 90 + j, 274, 83 + j, 7, haze);
    cable(252, 90 + j, 284, 83 + j, 7, haze);
  }
  // Conveyor viaducts
  function bridge(
    x: number,
    y: number,
    end: number,
    f: string,
    rail: string,
    glow: string,
  ) {
    box(x, y, end - x, 3, f);
    box(x, y + 9, end - x, 1, f);
    for (let i = x; i < end; i += 12) {
      line(i, y + 2, i + 6, y + 8, f);
      line(i + 6, y + 8, i + 12, y + 2, f);
      box(i, y - 3, 1, 3, f);
      box(i, y, 5, 1, glow);
    }
    box(x, y - 3, end - x, 1, rail);
    for (let i = x + 8; i < end; i += 32) {
      box(i, y + 9, 4, 46, f);
      line(i - 6, y + 10, i, y + 16, f, 2);
      line(i + 9, y + 10, i + 3, y + 16, f, 2);
      box(i, y + 10, 1, 27, rail);
    }
  }
  bridge(208, 128, 335, rust, haze, peach);
  function plant(
    x: number,
    y: number,
    w: number,
    h: number,
    a: string,
    b: string,
    d: string,
  ) {
    box(x, y, w, h, a);
    box(x, y, w * 0.56, h, b);
    box(x, y, w * 0.13, h, d);
    box(x - 1, y, w + 2, 2, a);
    box(x, y, w * 0.55, 1, d);
    for (let i = x + 2; i < x + w - 2; i += 4) {
      box(i, y + 4, 2, 4, random(3) ? gold : light);
      box(i, y + 8, 2, 1, a);
      if (random(3) === 1) box(i, y + 11, 1, 8, a);
    }
    box(x - 1, y + 10, w + 2, 2, a);
    for (let j = y + 14; j < y + h - 4; j += 8) {
      box(x + 2, j, w - 4, 5, a);
      for (let i = x + 3; i < x + w - 4; i += 4)
        if (random(3))
          box(i, j + 1, random(3) + 1, 2, random(2) ? '#fa7136' : gold);
    }
    box(x + 2, y - 4, w * 0.38, 4, a);
    box(x + 2, y - 4, w * 0.33, 1, d);
    box(x + w - 5, y - 6, 1, 6, a);
    box(x + w - 5, y - 7, 1, 1, red);
  }
  smoke(294, 64, 0.74);
  stack(291, 66, 7, 47, rust, '#e37d45', peach);
  stack(306, 59, 6, 45, rust, '#e37d45', peach);
  plant(288, 102, 29, 46, rust, haze, peach);
  plant(274, 115, 26, 34, brick, rust, haze);
  plant(319, 85, 32, 53, rust, haze, peach);
  smoke(355, 35, 1.02);
  smoke(378, 48, 0.72);
  stack(350, 39, 11, 62, iron, '#905043', '#ffb55f');
  stack(374, 51, 9, 49, iron, '#905043', '#ffb55f');
  plant(346, 89, 50, 55, iron, brick, haze);
  plant(389, 78, 36, 72, brick, rust, haze);
  function tank(x: number, y: number, w: number, h: number) {
    box(x + 3, y - 3, w - 6, 4, iron);
    box(x + 1, y - 1, w - 2, 2, iron);
    box(x, y, w, h, iron);
    box(x + 1, y, w * 0.56, h, rust);
    box(x + 2, y, 2, h, '#f6863e');
    for (let i = 0; i < h; i += 7) {
      box(x - 1, y + i, w + 2, 2, iron);
      box(x, y + i, w * 0.54, 1, '#ffb35d');
    }
  }
  tank(317, 92, 15, 35);
  tank(334, 92, 13, 35);
  plant(305, 111, 44, 42, iron, brick, rust);
  // Power lines
  pylon(405, 50, 61, brick);
  for (let i = 0; i < 3; i++) {
    cable(324, 73 + i * 3, 400, 53 + i * 3, 12, brick);
    cable(400, 53 + i * 4, 429, 42 + i * 4, 6, brick);
  }
  box(324, 68, 1, 28, brick);
  box(322, 71, 5, 1, brick);
  box(324, 67, 1, 1, red);
  bridge(263, 136, 420, iron, rust, gold);
  bridge(348, 114, 420, ink, iron, red);
  plant(370, 124, 52, 50, ink, iron, rust);
  // Foreground rock ledges and conifers
  function pine(x: number, y: number, h: number, f: string, lit: string) {
    box(x - 1, y - h, 2, h, f);
    for (let i = 2; i < h - 2; i += 2) {
      const w = Math.floor(i * 0.18) + random(3);
      box(x - w, y - h + i, 2 * w, 2, f);
      box(x - w + 1, y - h + i - 2, w, 2, f);
      if (random(3) == 1) box(x - w, y - h + i, 1 + random(3), 1, lit);
    }
  }
  for (let x = 172; x < 421; x += 4) {
    let y = Math.floor(153 + 6 * Math.sin(x * 0.08) + random(6));
    box(x, y, 5, 35, brick);
    if (random(3)) pine(x, y + 4, 5 + random(12), brick, rust);
  }
  for (let x = 295; x < 420; x += 6) {
    let y = Math.round(170 - 0.5 * (x - 330)) + random(7);
    box(x, y, 8, 50, iron);
    pine(x, y, random(18) + 5, iron, rust);
  }
  pine(398, 153, 50, ink, iron);
  pine(418, 148, 70, ink, iron);
  pine(376, 162, 34, ink, iron);
  for (let x = 0; x < 420; x += 3) {
    let top = 178 - Math.max(0, Math.round((x - 97) * 0.19)) + random(3);
    if (x > 256)
      top = 173 - Math.max(0, Math.round((x - 316) * 0.32)) + random(4);
    box(x, top, 4, 46, ink);
    if (x > 138 && random(3) == 1) {
      box(x, top - 1, 3, 1, rust);
      box(x + 2, top - 3, 1, 3, ink);
    }
  }
  for (let x of [
    155, 168, 173, 178, 185, 193, 197, 203, 211, 275, 303, 325, 347, 355, 360,
  ])
    pine(
      x,
      x < 235 ? 166 : 172,
      x < 235 ? 8 + random(24) : 9 + random(19),
      ink,
      iron,
    );
  pine(188, 162, 42, ink, brick);
  pine(178, 162, 31, ink, iron);
  box(151, 165, 13, 7, ink);
  box(154, 163, 4, 4, ink);
  box(162, 164, 12, 6, ink);
  box(217, 145, 46, 7, ink);
  box(222, 144, 40, 1, '#fa7c36');
  box(240, 152, 19, 4, ink);
  for (let i = 0; i < 20; i++) {
    let x = 222 + random(37);
    box(x, 146 + random(6), 1 + random(3), 1, random(2) ? rust : iron);
  }
  for (let i = 0; i < 72; i++) {
    const x = 190 + random(230),
      y = 150 + random(26);
    if (x < 252 && y > 156) box(x, y, 1 + random(3), 1, iron);
    else if (x > 325 && random(4) == 1) box(x, y, 1, 1, gold);
  }
  // The little autonomous explorer
  const bot = [
    '       kk             ',
    '      krrk            ',
    '      krrk            ',
    '       kk             ',
    '        k             ',
    '        k             ',
    '    kkkkkkkkkkkkkkk   ',
    '   kwwwwwwwwwwwwwwwk  ',
    '  kwwwbbbbwwwwwwwwwwk ',
    '  kwwbbbbbbkkkkkkkkkkk',
    '  kwwbbbbbkddddddddddk',
    ' kkkwbbbbbkddwwdddwwdk',
    ' krkkbbbbbkddwwdddwwdk',
    ' krkkbbbbbkddwwdddwwdk',
    ' kkkwbbbbbkddddddddddk',
    '  kbbbbbbbbkkkkkkkkkk ',
    '   kkkkkkkkkkkkkkkkk  ',
    '        kddddddk      ',
    '    kkkkkkkkkkkkkk    ',
    '   krrrkrroooorrrrk   ',
    '  krrrkkrrrooorrrrkk  ',
    '  krookkkkkrrrkkrrkwk ',
    '  krookwwwkrrrkkrrkwk ',
    '  krrrkwbbkrrrrrrrkk  ',
    '   kkkkdddkkkkkkkkk   ',
    '      kkkkddkkddk     ',
    '        kbbbk kbbbk   ',
    '       kkkkkk kkkkkk  ',
  ];
  const colors: Record<string, string> = {
    k: '#161719',
    r: '#fb4924',
    o: '#ff9a3e',
    w: '#fff8de',
    b: '#d8ba91',
    d: '#383233',
  };
  bot.forEach((row, y) =>
    [...row].forEach((ch, x) => {
      if (colors[ch]) box(226 + x, 116 + y, 1, 1, colors[ch]);
    }),
  );
  // A small signal from the agent
  for (let [x, y] of [
    [229, 113],
    [233, 111],
    [238, 113],
  ]) {
    line(x, y, x + (x < 232 ? -1 : x > 235 ? 1 : 0), y - 2, ink);
  }

  return sharp(pixels, {
    raw: { width: valleyWidth, height: valleyHeight, channels: 4 },
  }).png();
}
