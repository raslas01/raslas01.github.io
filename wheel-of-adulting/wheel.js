'use strict';

const wheel = document.querySelector('#wheel');
const card = document.querySelector('#card');
const spinButton = document.querySelector('#spin');
const spinLabel = document.querySelector('#spin-label');
const cardLabel = document.querySelector('#card-label');
const actions = document.querySelector('#actions');
const download = document.querySelector('#download');
const share = document.querySelector('#share');
const status = document.querySelector('#status');
const shareHint = document.querySelector('#share-hint');
const motion = matchMedia('(prefers-reduced-motion: reduce)');
const poster = new Image();
const ink = '#402819';
const palette = ['#b8bb92', '#e4bc84', '#d2a39a', '#bdaca6', '#c9afbd', '#a7b7a8', '#deb49c', '#e4bea2'];
// Illustration regions come from the supplied proof. Coordinates refer to its 1199 × 1312 image.
const pictures = [
  [437, 441, 126, 118], [548, 573, 144, 104], [563, 759, 124, 103],
  [434, 873, 148, 117], [267, 885, 134, 105], [155, 769, 146, 101],
  [140, 575, 178, 103], [286, 475, 116, 105]
];
const samplePicture = [778, 454, 361, 187];
const step = 360 / categories.length;
const radians = degrees => degrees * Math.PI / 180;
const normalize = degrees => (degrees % 360 + 360) % 360;
let rotation = 0;
let running = false;
let exportFile;
let exportUrl;
let current = { categoryIndex: 7, outcomeIndex: 0, isSample: true };

function circle(ctx, x, y, radius, fill, stroke, width = 1) {
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fillStyle = fill;
  ctx.fill();
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = width;
    ctx.stroke();
  }
}

function text(ctx, value, x, y, font, color = ink) {
  ctx.font = font;
  ctx.fillStyle = color;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(value, x, y);
}

function illustration(region) {
  const [x, y, w, h] = region;
  const layer = document.createElement('canvas');
  layer.width = w;
  layer.height = h;
  const ctx = layer.getContext('2d');
  ctx.drawImage(poster, x, y, w, h, 0, 0, w, h);
  ctx.globalCompositeOperation = 'destination-in';
  ctx.scale(w, h);
  const mask = ctx.createRadialGradient(.5, .51, .34, .5, .51, .60);
  mask.addColorStop(0, '#000');
  mask.addColorStop(.6, '#000d');
  mask.addColorStop(1, '#0000');
  ctx.fillStyle = mask;
  ctx.fillRect(0, 0, 1, 1);
  return layer;
}

const art = [];
let teaArt;

function sprig(ctx, x, y, angle, scale, color) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.scale(scale, scale);
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.quadraticCurveTo(68, 22, 142, -5);
  ctx.strokeStyle = color;
  ctx.lineWidth = 2;
  ctx.stroke();
  for (let i = 0; i < 6; i++) {
    const stemX = 12 + i * 21;
    const stemY = 8 - (i - 2) ** 2;
    for (const side of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(stemX, stemY);
      ctx.quadraticCurveTo(stemX + 2, stemY + side * 20, stemX + 29, stemY + side * 26);
      ctx.quadraticCurveTo(stemX + 23, stemY + side * 8, stemX, stemY);
      ctx.fillStyle = color;
      ctx.fill();
    }
  }
  ctx.restore();
}

function drawWheel() {
  const ctx = wheel.getContext('2d');
  ctx.translate(450, 450);
  const brass = ctx.createLinearGradient(-320, -380, 380, 330);
  ['#5a351c','#e6b770','#9c632d','#f2d08a','#633819','#cf9c58','#724321'].forEach(
    (color, i, colors) => brass.addColorStop(i / (colors.length - 1), color)
  );
  circle(ctx, 0, 0, 441, brass, '#4d2c16', 4);
  circle(ctx, 0, 0, 432, '#85572f', '#f0ce8c', 4);
  circle(ctx, 0, 0, 405, '#f3d29d', '#4f2a15', 6);
  for (const [index, category] of categories.entries()) {
    const start = radians(-90 + index * step);
    const end = start + radians(step);
    const middle = (start + end) / 2;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.arc(0, 0, 398, start, end);
    ctx.closePath();
    const tint = ctx.createRadialGradient(0, 0, 100, 0, 0, 410);
    tint.addColorStop(0, '#f9e3ac');
    tint.addColorStop(.8, palette[index]);
    tint.addColorStop(1, '#8d6448');
    ctx.fillStyle = tint;
    ctx.fill();
    ctx.strokeStyle = '#f6dfaa';
    ctx.lineWidth = 4;
    ctx.stroke();
    ctx.save();
    ctx.clip();
    const x = Math.cos(middle);
    const y = Math.sin(middle);
    const label = category.name.split(' ');
    const font = 'bold 35px Georgia, serif';
    label.forEach((word, i) => text(ctx, word, x * 309, y * 309 + (i - (label.length - 1) / 2) * 36, font));
    if (art[index]) {
      const image = art[index];
      const w = 134;
      const h = Math.min(125, w * image.height / image.width);
      // Keep upright illustrations on the inward side of the labels.
      const offsetRadius = 185;
      ctx.drawImage(image, x * offsetRadius - w / 2, y * offsetRadius - h / 2, w, h);
    }
    ctx.restore();
  }
  for (let i = 0; i < 32; i++) {
    const theta = i * Math.PI / 16;
    const x = Math.cos(theta) * 418;
    const y = Math.sin(theta) * 418;
    circle(ctx, x, y, i % 2 ? 3.3 : 7.1, brass, '#57341e', 2);
    circle(ctx, x - 1.5, y - 1.6, i % 2 ? 1 : 2.1, '#ffe2a1');
  }
  circle(ctx, 0, 0, 121, brass, '#633916', 4);
  circle(ctx, 0, 0, 110, '#f5dfac', '#986738', 3);
  circle(ctx, 0, 0, 103, '#f9e8bd', '#b0844c', 2);
  sprig(ctx, -56, -45, -.10, .40, '#616648');
  sprig(ctx, 56, 53, Math.PI, .40, '#616648');
  text(ctx, 'LissasPrints', 0, -5, 'italic bold 36px Georgia, serif');
  text(ctx, '♡', 0, 33, '32px Georgia, serif', '#815739');
  ctx.resetTransform();
}

function wrappedLines(ctx, value, width) {
  const lines = [];
  let line = '';
  for (const word of value.split(' ')) {
    const candidate = line ? line + ' ' + word : word;
    if (line && ctx.measureText(candidate).width > width) {
      lines.push(line);
      line = word;
    } else {
      line = candidate;
    }
  }
  if (line) lines.push(line);
  return lines;
}

function drawCard({ categoryIndex, outcomeIndex, isSample }) {
  const category = categories[categoryIndex];
  const [title, fortune, note] = category.outcomes[outcomeIndex];
  const ctx = card.getContext('2d');
  const paper = ctx.createRadialGradient(530, 690, 190, 530, 690, 910);
  paper.addColorStop(0, '#fff1ce');
  paper.addColorStop(.8, '#efd3a2');
  paper.addColorStop(1, '#d3a674');
  ctx.fillStyle = paper;
  ctx.fillRect(0, 0, 1080, 1440);

  // A deterministic grain keeps each exported card faithful to its on-page preview.
  let grain = 1721;
  for (let i = 0; i < 15000; i++) {
    grain = (Math.imul(grain, 1664525) + 1013904223) >>> 0;
    const x = grain % 1080;
    const y = (grain >>> 11) % 1440;
    ctx.fillStyle = i % 3 ? '#7c4b2018' : '#ffffed70';
    ctx.fillRect(x, y, 1 + i % 4, 1 + i % 3);
  }

  const accent = palette[categoryIndex];
  for (const [inset, width, color] of [[32, 7, '#80532f'], [48, 2, '#a87842'], [63, 5, accent]]) {
    ctx.beginPath();
    ctx.roundRect(inset, inset, 1080 - inset * 2, 1440 - inset * 2, 63);
    ctx.lineWidth = width;
    ctx.strokeStyle = color;
    ctx.stroke();
  }
  sprig(ctx, 74, 157, -.80, .82, '#5a6341');
  sprig(ctx, 1006, 157, -2.34, .82, '#5a6341');
  sprig(ctx, 88, 1216, .93, 1.03, '#5a6341');
  sprig(ctx, 992, 1216, 2.22, 1.03, '#5a6341');

  text(ctx, 'Your Adulting Fate', 540, 154, 'italic bold 78px Georgia, serif');
  text(ctx, category.name.toUpperCase(), 540, 234, 'bold 31px Georgia, serif', '#644327');
  const image = categoryIndex === 7 ? teaArt : art[categoryIndex];
  circle(ctx, 540, 442, 176, accent, '#a37944', 3);
  circle(ctx, 540, 442, 162, '#f5e3b8', '#a37944', 2);
  if (image) {
    const factor = Math.min(325 / image.width, 244 / image.height);
    const w = image.width * factor;
    const h = image.height * factor;
    ctx.drawImage(image, 540 - w / 2, 442 - h / 2, w, h);
  } else {
    text(ctx, '❦', 540, 442, '180px Georgia, serif', '#5a6341');
  }
  ctx.beginPath();
  ctx.roundRect(103, 638, 874, 120, [42, 24, 42, 24]);
  ctx.fillStyle = accent;
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#80532f';
  ctx.stroke();
  let titleSize = 66;
  ctx.font = 'italic bold ' + titleSize + 'px Georgia, serif';
  while (ctx.measureText(title).width > 795 && titleSize > 35) {
    titleSize -= 1;
    ctx.font = 'italic bold ' + titleSize + 'px Georgia, serif';
  }
  text(ctx, title, 540, 699, ctx.font);

  const fortuneFont = 'italic 52px Georgia, serif';
  ctx.font = fortuneFont;
  const lines = wrappedLines(ctx, fortune, 790);
  lines.forEach((line, index) => text(ctx, line, 540, 887 + (index - (lines.length - 1) / 2) * 67, fortuneFont));
  text(ctx, '────────  ♡  ────────', 540, 1062, '39px Georgia, serif', '#83552d');
  if (note) {
    const noteFont = 'italic 39px Georgia, serif';
    ctx.font = noteFont;
    wrappedLines(ctx, note, 790).forEach((line, index) => text(ctx, line, 540, 1124 + index * 48, noteFont));
  } else {
    sprig(ctx, 463, 1150, .02, 1.08, '#64704d');
  }
  text(ctx, 'LissasPrints.com', 540, 1271, 'bold 61px Georgia, serif');
  text(ctx, 'Spin the wheel. Discover your fate.', 540, 1331, 'italic 34px Georgia, serif');
  card.setAttribute('aria-label', [isSample ? 'Sample fortune' : 'Your Adulting Fate', category.name, title, fortune, note, 'LissasPrints.com'].filter(Boolean).join(' · '));
}

function prepareExport(result) {
  if (exportUrl) URL.revokeObjectURL(exportUrl);
  exportUrl = undefined;
  exportFile = undefined;
  actions.hidden = true;
  const categorySlug = categories[result.categoryIndex].name.toLowerCase().replaceAll(' ', '-');
  const filename = 'LissasPrints-' + categorySlug + '-' + (result.outcomeIndex + 1) + '.png';
  card.toBlob(blob => {
    if (current !== result || running) return;
    if (!blob) {
      status.textContent += ' The image could not be prepared. Spin again to retry.';
      return;
    }
    exportFile = new File([blob], filename, { type: 'image/png' });
    exportUrl = URL.createObjectURL(blob);
    download.href = exportUrl;
    download.download = filename;
    actions.hidden = false;
  }, 'image/png');
}

function spin() {
  if (running) return;
  running = true;
  const categoryIndex = Math.floor(Math.random() * categories.length);
  const outcomeIndex = Math.floor(Math.random() * categories[categoryIndex].outcomes.length);
  const jitter = Math.random() * 30 - 15;
  const destination = normalize(-categoryIndex * step - step / 2 + jitter);
  const end = rotation + 360 * 5 + normalize(destination - rotation);

  actions.hidden = true;
  shareHint.hidden = true;
  spinButton.setAttribute('aria-disabled', 'true');
  spinLabel.textContent = 'Spinning…';
  status.textContent = 'The wheel is spinning.';

  const finish = () => {
    rotation = destination;
    wheel.style.transform = 'rotate(' + rotation + 'deg)';
    running = false;
    spinButton.removeAttribute('aria-disabled');
    spinLabel.textContent = 'Spin Again';
    current = { categoryIndex, outcomeIndex, isSample: false };
    cardLabel.textContent = 'Your fortune card';
    drawCard(current);
    const category = categories[categoryIndex];
    const [title, fortune, note] = category.outcomes[outcomeIndex];
    status.textContent = [category.name, title, fortune, note].filter(Boolean).join(' · ');
    prepareExport(current);
  };

  if (motion.matches || !wheel.animate) {
    finish();
    return;
  }
  const animation = wheel.animate(
    [{ transform: 'rotate(' + rotation + 'deg)' }, { transform: 'rotate(' + end + 'deg)' }],
    { duration: 3200, easing: 'cubic-bezier(.15,.68,.16,1)', fill: 'forwards' }
  );
  animation.finished.then(() => {
    finish();
    animation.cancel();
  }, finish);
}

share.addEventListener('click', async () => {
  if (!exportFile || running) return;
  const file = exportFile;
  const result = current;
  const payload = { files: [file], title: 'The Wheel of Adulting | LissasPrints' };
  if (navigator.share && navigator.canShare?.(payload)) {
    try {
      await navigator.share(payload);
      return;
    } catch (error) {
      if (error.name === 'AbortError' || current !== result || running) return;
    }
  }
  download.click();
  shareHint.hidden = false;
  shareHint.textContent = 'Save the PNG, then attach it to a post or message to share your fortune.';
});

function start() {
  if (poster.naturalWidth) {
    art.push(...pictures.map(illustration));
    teaArt = illustration(samplePicture);
  }
  drawWheel();
  drawCard(current);
  spinButton.addEventListener('click', spin);
  spinButton.disabled = false;
}
spinButton.disabled = true;
poster.addEventListener('load', start, { once: true });
poster.addEventListener('error', start, { once: true });
poster.src = posterSource;
