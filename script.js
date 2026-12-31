// ===== EDIT YOUR PERSONAL TEXT HERE =====
const CONFIG = {
  introTitle: "For you, my love",
  mainTitle: "Happy Birthday",
  myName: "Shanshine",
  herName: "Mhela",
  startDate: "2025-12-22", // YYYY-MM-DD
  phrases: [ // one per month, in order
    "In being understood by you, I found a happiness that made me feel whole.",
    "We discovered each other, one little moment at a time, and every day felt fuller than the last.",
    "New places, endless plans, countless adventures. Yet every road led me to the same favourite person: you.",
    "Simple dates, little meals, and a heart that never left hungry.",
    "Another year of my life, made infinitely more beautiful by having you in it.",
    "We weathered our little storms, but never stopped choosing each other.",
    "Countless visits, countless misses, and a thousand little mischiefs in between.",
    "A little trouble, a little mischief, and a whole lot of laughter",
    "When my world grew quiet and heavy, you remained my sweetest constant.",
    "The same little routine, a million times over, and never once would I grow tired of it.",
    "My Supergirl, I've watched you touch the skies, yet I know you're destined for greater heights. And wherever you soar, I'll always be right beside you.",
    "Three days that felt like a little lifetime, filled with laughter, mischief, sulking, and a love that only grew closer.",
    "And now, here we are.\n\nThank you for everything, bub. For every high and every low, every happiness and every mishap, every laugh, every tear, and every little moment in between. I would gladly live through them all over again if it meant finding my way back to you each time.\n\nHappy Birthday, my darling!\n\nThank you for allowing me to know you, to understand you, and to be part of your world. This is our very first year together, and I wouldn't trade a single piece of it for anything. Every moment, even the imperfect ones, has become something I hold close to my heart.\n\nLet me love you a longer than forever, let me hug you tighter, kiss you more, baby you endlessly, cuddle and snuggle with you, tease you until you laugh, cry with you when things get heavy, and share every little happiness life has left for us. Let me be there for all the versions of you, just as you've been there for all the versions of me.\n\nYou've always called me your sunshine, and I hope I'm still shining for you, my love. I hope that even on your darkest days, I can still bring a little warmth into your world.\n\nBut you, my darling, have always been my star. That one light in the vastness of the night that never disappeared, never wandered away, and never stopped shining, even when everything around me grew dark. No matter how difficult the days became, I could always look up and find you there.\n\nThank you for being my constant, my comfort, and my favourite light in this enormous universe.\n\nMy Venus, my brightest star in the Milky Way.\n\nIf I am ever asked where my heart has found its home, I will always have the same answer.\n\nWherever you are, bub, that's where Shan belongs."
  ],
  captions: ["Our beginning", "That smile", "Just us", "A good day", "My favorite", "More to come"],
  finaleTitle: "Here's to forever",
  closing: "Thank you for everything, my everything."
};
// ========================================

const $ = s => document.querySelector(s);
const el = (tag, parent, text) => { const e = document.createElement(tag); if (text) e.textContent = text; parent.append(e); return e; };
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const rnd = (a, b) => a + Math.random() * (b - a);
const start = new Date(CONFIG.startDate + 'T00:00:00');
document.querySelectorAll('[data-t]').forEach(e => e.textContent = CONFIG[e.dataset.t]);

// Sunflowers and cornflowers
const petals = n => Array.from({length: n}, (_, i) => `<ellipse cx="40" cy="18" rx="7" ry="18" fill="${i % 2 ? '#ffd23f' : '#f4b113'}" transform="rotate(${i * 360 / n} 40 40)"/>`).join('');
const ring = (n, ry, c, off) => Array.from({length: n}, (_, i) => `<path d="M40 40Q29 ${40 - ry * .6} 40 ${40 - ry}Q51 ${40 - ry * .6} 40 40" fill="${c}" transform="rotate(${i * 360 / n + off} 40 40)"/>`).join('');
const seeds = Array.from({length: 40}, (_, i) => `<circle cx="${40 + Math.cos(i * 2.4) * Math.sqrt(i) * 2.2}" cy="${40 + Math.sin(i * 2.4) * Math.sqrt(i) * 2.2}" r="1.1" fill="#c98a2b"/>`).join('');
const head = ring(18, 40, '#f2a007', 0) + ring(18, 33, '#ffd52e', 10) + '<circle cx="40" cy="40" r="16" fill="#4a2606"/>' + seeds;
const flower = `<path d="M40 45Q33 100 40 170" stroke="#3f6b22" stroke-width="6" fill="none"/><path d="M38 112Q0 80 6 118Q20 134 38 120M39 138Q78 104 78 136Q62 156 39 145" fill="#4d7d2a"/>${head}`;
const corn = `<path d="M40 45V170" stroke="#4d7d2a" stroke-width="3"/><g transform="translate(20 20) scale(.5)">${petals(10).replace(/#ffd23f|#f4b113/g, '#6f95f0')}<circle cx="40" cy="40" r="10" fill="#2b3f99"/></g>`;
[['.back', 70], ['.mid', 105], ['.front', 150]].forEach(([sel, w]) => {
  const n = Math.ceil(innerWidth / (w * .6)) + 2;
  let html = '';
  for (let i = 0; i < n; i++) {
    const size = w * rnd(.8, 1.15);
    html += `<svg viewBox="0 0 80 170" width="${size}" height="${size * 2.1}" style="left:${i / n * 100}%;animation-delay:-${rnd(0, 5)}s">${i % 4 === 3 ? corn : flower}</svg>`;
  }
  $(sel).innerHTML = html;
});

// Distant hills, olive trees and the sunflower field
let land = '<path d="M0 90Q150 40 320 85T650 70T1000 80V500H0Z" fill="#9a5a45"/><path d="M0 120Q200 75 420 125T1000 110V500H0Z" fill="#b9833f"/>';
for (let i = 0; i < 45; i++) {
  const x = rnd(0, 1000), y = rnd(105, 160), r = rnd(6, 15);
  land += `<path d="M${x} ${y}v${r}" stroke="#3b2a14" stroke-width="3"/><ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * .75}" fill="#4a5424"/>`;
}
land += '<rect y="170" width="1000" height="330" fill="#3d4a17"/>';
for (let y = 172; y < 500; y += 2 + (y - 170) / 18) {
  const r = 2 + (y - 170) / 24;
  for (let x = rnd(0, r * 2); x < 1000; x += r * rnd(2, 2.8))
    land += `<circle cx="${x}" cy="${y + rnd(-r, r) / 2}" r="${r}" fill="${Math.random() < .5 ? '#f6b512' : '#ffcf2b'}"/><circle cx="${x}" cy="${y}" r="${r * .4}" fill="#4a2606"/>`;
}
$('.land').innerHTML = `<svg viewBox="0 0 1000 500" preserveAspectRatio="xMidYMin slice" width="100%" height="100%">${land}</svg>`;

// Counter
function tick() {
  let s = Math.max(0, Math.floor((Date.now() - start) / 1000));
  const parts = {days: Math.floor(s / 86400), hours: Math.floor(s / 3600) % 24, minutes: Math.floor(s / 60) % 60, seconds: s % 60};
  $('#counter').innerHTML = Object.entries(parts).map(([k, v]) => `<div><b>${v}</b><small>${k}</small></div>`).join('');
}
tick(); setInterval(tick, 1000);

// Letters
let current = 0, typing;
function write(text) {
  const p = $('#mText');
  let n = calm ? text.length : 0;
  clearInterval(typing);
  p.textContent = text.slice(0, n);
  typing = setInterval(() => { p.textContent = text.slice(0, ++n); if (n >= text.length) clearInterval(typing); }, 35);
  p.onclick = () => { n = text.length; p.textContent = text; clearInterval(typing); };
}
const month = i => new Date(start.getFullYear(), start.getMonth() + i, 1).toLocaleDateString('en-US', {month: 'long', year: 'numeric'});
function show(i) {
  current = (i + 13) % 13;
  $('#mTitle').textContent = 'Month ' + (current + 1);
  $('#mDate').textContent = month(current);
  const img = $('#mPhoto');
  img.hidden = true;
  img.onload = () => img.hidden = false;
  img.src = `assets/photos/month-${String(current + 1).padStart(2, '0')}.jpg`;
  write(CONFIG.phrases[current]);
  $('#mSign').textContent = 'Love, ' + CONFIG.myName;
  $('#modal').hidden = false;
}
let opener;
const close = () => { $('#modal').hidden = true; opener?.focus(); };
for (let i = 0; i < 13; i++) {
  const b = el('button', $('#cards'), month(i));
  b.onclick = () => { opener = b; show(i); $('#close').focus(); };
}
$('#prev').onclick = () => show(current - 1);
$('#next').onclick = () => show(current + 1);
$('#close').onclick = close;
$('#modal').onclick = e => { if (e.target.id === 'modal') close(); };
addEventListener('keydown', e => {
  if ($('#modal').hidden) return;
  if (e.key === 'Escape') close();
  if (e.key === 'ArrowLeft') show(current - 1);
  if (e.key === 'ArrowRight') show(current + 1);
});

// Gallery
CONFIG.captions.forEach((text, i) => {
  const f = el('figure', $('#gallery')), img = el('img', f);
  img.alt = text;
  img.onerror = () => { const p = document.createElement('div'); p.className = 'ph'; p.textContent = '🌻'; img.replaceWith(p); };
  img.src = `assets/photos/gallery-${i + 1}.jpg`;
});

// Music
const song = new Audio('assets/song.mp3'), music = $('#music');
song.loop = true;
song.onloadedmetadata = () => music.hidden = false;
song.onplay = () => music.textContent = 'Pause music';
song.onpause = () => music.textContent = 'Play music';
music.onclick = () => song.paused ? song.play() : song.pause();
$('#open').onclick = () => {
  $('.tag').classList.add('gone');
  setTimeout(() => { $('.tag').hidden = true; $('.env').hidden = false; }, calm ? 0 : 600);
  song.play().catch(() => {});
};
$('#seal').onclick = () => {
  $('.env').classList.add('opening');
  setTimeout(() => {
    document.body.classList.add('open');
    document.body.classList.remove('locked');
    burst(innerWidth / 2, innerHeight / 2);
  }, calm ? 0 : 900);
};

// Draw the other half of the heart
const heart = $('#heart'), h = heart.getContext('2d');
const left = new Path2D('M150 80C130 20 30 25 30 100C30 160 110 200 150 235');
const right = new Path2D('M150 80C170 20 270 25 270 100C270 160 190 200 150 235');
h.lineCap = 'round'; h.lineWidth = 7; h.strokeStyle = '#c2371f';
h.stroke(left); h.setLineDash([2, 14]); h.stroke(right); h.setLineDash([]);
let last;
const point = e => { const r = heart.getBoundingClientRect(); return [(e.clientX - r.x) * 300 / r.width, (e.clientY - r.y) * 260 / r.height]; };
heart.onpointerdown = e => { last = point(e); heart.setPointerCapture(e.pointerId); };
heart.onpointermove = e => { if (!last) return; const p = point(e); h.beginPath(); h.moveTo(...last); h.lineTo(...p); h.stroke(); last = p; };
heart.onpointerup = e => { last = null; burst(e.clientX, e.clientY); };

// Sunset on scroll, parallax
addEventListener('scroll', () => document.documentElement.style.setProperty('--s', Math.min(1, scrollY / (document.documentElement.scrollHeight - innerHeight) * 1.4)), {passive: true});
if (!calm) addEventListener('mousemove', e => {
  const x = e.clientX / innerWidth - .5;
  document.querySelectorAll('.layer').forEach((l, i) => l.style.translate = `${-x * (i + 1) * 12}px 0`);
});

// Petals, fireflies, stars, sparkles
const canvas = $('#fx'), ctx = canvas.getContext('2d');
let W, H;
function resize() { W = canvas.width = innerWidth; H = canvas.height = innerHeight; }
resize(); addEventListener('resize', resize);
const make = (type, x = rnd(0, W), y = rnd(0, H)) => ({type, x, y, vx: rnd(-.4, .4), vy: rnd(.4, 1.2), t: rnd(0, 7)});
const bits = [];
['petal', 'fly', 'star', 'blue'].forEach((type, k) => { for (let i = 0; i < [30, 25, 90, 20][k]; i++) bits.push(make(type, rnd(0, W), type === 'fly' ? rnd(H * .55, H) : rnd(0, H))); });
function burst(x, y) {
  if (calm) return;
  for (let i = 0; i < 35; i++) bits.push({...make('burst', x, y), vx: rnd(-5, 5), vy: rnd(-7, 2), life: 100});
}
function draw() {
  ctx.clearRect(0, 0, W, H);
  const s = +document.documentElement.style.getPropertyValue('--s');
  for (let i = bits.length - 1; i >= 0; i--) {
    const p = bits[i];
    p.t += .03;
    if (p.type === 'petal' || p.type === 'burst') {
      p.x += p.vx + Math.sin(p.t); p.y += p.vy;
      if (p.type === 'burst') { p.vy += .12; if (--p.life < 0) { bits.splice(i, 1); continue; } }
      else if (p.y > H) { p.y = -10; p.x = rnd(0, W); }
      ctx.globalAlpha = .9; ctx.fillStyle = '#ffc62e';
      ctx.beginPath(); ctx.ellipse(p.x, p.y, 7, 3.5, p.t, 0, 7); ctx.fill();
    } else {
      if (p.type === 'fly') { p.x += Math.sin(p.t) * .6; p.y += Math.cos(p.t * 1.3) * .4; }
      ctx.globalAlpha = (.5 + .5 * Math.sin(p.t * 2)) * (p.type === 'star' ? s : 1);
      ctx.fillStyle = ctx.shadowColor = p.type === 'fly' ? '#fff48a' : p.type === 'blue' ? '#8fb4ff' : '#fff';
      ctx.shadowBlur = 10;
      ctx.beginPath(); ctx.arc(p.x, p.type === 'star' ? p.y * .6 : p.y, p.type === 'star' ? 1.3 : 2.5, 0, 7); ctx.fill();
      ctx.shadowBlur = 0;
    }
  }
  if (!calm) requestAnimationFrame(draw);
}
draw();
if (calm) addEventListener('scroll', draw);
addEventListener('click', e => { if (document.body.classList.contains('open') && !e.target.closest('button,#modal,figure,canvas,#intro')) burst(e.clientX, e.clientY); });
// Make a wish: shooting star to Venus, petal heart, then a message
$('#wish').onclick = () => {
  if ($('#wishfx')) return;
  const box = el('div', document.body), add = (c, t) => { const e = el('div', box, t); e.className = c; return e; };
  box.id = 'wishfx';
  const W = innerWidth, H = innerHeight, vx = W * .86, vy = H * .08 + 7;
  const finish = () => {
    add('bigsun'); box.classList.add('shine');
    const card = add('msg');
    el('h4', card, 'Happy Birthday, Mheloves');
    el('p', card, 'The sun is going to shine on you now, always, and forever. I super love you super much.');
    const b = el('button', card, 'Close');
    b.onclick = () => { box.remove(); $('#wish').focus(); };
    b.focus({preventScroll: true});
  };
  if (calm) return finish();
  add('comet').animate([
    {transform: `translate(${W / 2}px,${H * .8}px) scale(1.6)`},
    {transform: `translate(${W * .3}px,${H * .35}px) scale(1.2)`},
    {transform: `translate(${vx}px,${vy}px) scale(.3)`}
  ], {duration: 1800, easing: 'ease-in', fill: 'forwards'}).onfinish = e => { box.querySelector('.comet').remove(); finish(); };
};
