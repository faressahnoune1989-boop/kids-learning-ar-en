// ==============================
// Learning Star — Main App Logic
// ==============================

const savedStars = parseInt(localStorage.getItem('learning_star_count') || '0', 10);
const savedName = localStorage.getItem('learning_star_child_name') || '';
const savedTheme = localStorage.getItem('learning_star_theme') || 'sunny';

const state = {
  tab: 'letters',
  langMode: 'both', // 'both' | 'ar' | 'en'
  soundOn: true,
  stars: isNaN(savedStars) ? 0 : savedStars,
  childName: savedName,
  theme: savedTheme,
  letterLang: 'ar',
  selectedLetterIdx: 0,
  selectedNumberIdx: 1,
  selectedColorIdx: 0,
  selectedShapeIdx: 0,
  selectedAnimalIdx: 0,
  traceMode: 'ar',
  traceIdx: 0,
  brushColor: BRUSH_COLORS[1],
  brushSize: 16,
  traceStrokes: [],
  quizCategory: 'all',
  quizLang: 'ar',
  currentQuiz: null,
  quizLocked: false,
  quizFeedback: '',
  quizFeedbackType: '',
  exploredKeys: new Set()
};

// ==============================
// 1. AUDIO & SPEECH ENGINE
// ==============================
let audioCtx = null;
function getAudioCtx() {
  if (!audioCtx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) audioCtx = new AC();
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(freq, duration = 0.14, type = 'sine', delay = 0, vol = 0.12, slideTo = null) {
  if (!state.soundOn) return;
  const ctx = getAudioCtx();
  if (!ctx) return;
  const now = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  if (slideTo) {
    osc.frequency.exponentialRampToValueAtTime(slideTo, now + duration);
  }
  gain.gain.setValueAtTime(0.001, now);
  gain.gain.exponentialRampToValueAtTime(vol, now + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + duration + 0.03);
}

function sfxPop() { playTone(520, 0.09, 'triangle', 0, 0.1); }
function sfxCorrect() {
  playTone(523.25, 0.14, 'triangle', 0, 0.13);
  playTone(659.25, 0.14, 'triangle', 0.1, 0.13);
  playTone(783.99, 0.25, 'triangle', 0.2, 0.14);
}
function sfxStar() {
  playTone(659.25, 0.12, 'sine', 0, 0.12);
  playTone(783.99, 0.12, 'sine', 0.08, 0.12);
  playTone(1046.5, 0.28, 'sine', 0.16, 0.14);
}
function sfxTryAgain() {
  playTone(300, 0.14, 'sine', 0, 0.09);
  playTone(260, 0.18, 'sine', 0.1, 0.08);
}

function playAnimalSound(animal) {
  if (!state.soundOn) return;
  switch (animal.sfx) {
    case 'meow':
      playTone(650, 0.28, 'triangle', 0, 0.12, 920);
      playTone(900, 0.28, 'triangle', 0.26, 0.1, 520);
      break;
    case 'bark':
      playTone(300, 0.1, 'sawtooth', 0, 0.09, 170);
      playTone(340, 0.12, 'sawtooth', 0.17, 0.09, 180);
      break;
    case 'moo':
      playTone(150, 0.55, 'sawtooth', 0, 0.07, 110);
      break;
    case 'baa':
      playTone(430, 0.12, 'triangle', 0, 0.1, 390);
      playTone(430, 0.12, 'triangle', 0.13, 0.1, 380);
      playTone(420, 0.14, 'triangle', 0.26, 0.09, 360);
      break;
    case 'roar':
      playTone(140, 0.5, 'sawtooth', 0, 0.09, 70);
      break;
    case 'quack':
      playTone(540, 0.11, 'square', 0, 0.07, 360);
      playTone(520, 0.11, 'square', 0.18, 0.07, 340);
      break;
    case 'ribbit':
      playTone(260, 0.09, 'square', 0, 0.07, 420);
      playTone(240, 0.12, 'square', 0.15, 0.07, 380);
      break;
    case 'chirp':
      playTone(1300, 0.08, 'sine', 0, 0.09, 1900);
      playTone(1450, 0.08, 'sine', 0.13, 0.09, 2050);
      playTone(1350, 0.1, 'sine', 0.26, 0.09, 1850);
      break;
    default:
      sfxPop();
  }
  // Follow with playful spoken sound word
  setTimeout(() => {
    const phrase = state.langMode === 'en' ? animal.soundEn : animal.soundAr;
    const lang = state.langMode === 'en' ? 'en' : 'ar';
    speakText(phrase, lang);
  }, 420);
}

let voices = [];
function loadVoices() {
  if ('speechSynthesis' in window) {
    voices = window.speechSynthesis.getVoices() || [];
  }
}
loadVoices();
if ('speechSynthesis' in window && window.speechSynthesis.onvoiceschanged !== undefined) {
  window.speechSynthesis.onvoiceschanged = loadVoices;
}

function speakText(text, lang = 'ar') {
  if (!state.soundOn) return;
  if (!('speechSynthesis' in window)) {
    sfxPop();
    return;
  }
  try {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    const prefix = lang === 'ar' ? 'ar' : 'en';
    utter.lang = lang === 'ar' ? 'ar-SA' : 'en-US';
    utter.rate = 0.85;
    utter.pitch = 1.08;
    const match = voices.find(v => v.lang && v.lang.toLowerCase().startsWith(prefix));
    if (match) utter.voice = match;
    window.speechSynthesis.speak(utter);
  } catch {
    sfxPop();
  }
}

function speakBoth(arText, enText) {
  if (!state.soundOn) return;
  if (state.langMode === 'ar') {
    speakText(arText, 'ar');
  } else if (state.langMode === 'en') {
    speakText(enText, 'en');
  } else {
    speakText(arText, 'ar');
    if ('speechSynthesis' in window) {
      setTimeout(() => {
        if (!state.soundOn) return;
        const utter = new SpeechSynthesisUtterance(enText);
        utter.lang = 'en-US';
        utter.rate = 0.85;
        utter.pitch = 1.08;
        const match = voices.find(v => v.lang && v.lang.toLowerCase().startsWith('en'));
        if (match) utter.voice = match;
        window.speechSynthesis.speak(utter);
      }, 950);
    }
  }
}

// ==============================
// 2. HELPERS, STARS & CONFETTI
// ==============================
function biling(ar, en) {
  if (state.langMode === 'ar') return `<span>${ar}</span>`;
  if (state.langMode === 'en') return `<span class="ltr">${en}</span>`;
  return `<span>${ar} <span style="opacity:0.4">•</span> <span class="ltr">${en}</span></span>`;
}

function markExplored(key) {
  if (!state.exploredKeys.has(key)) {
    state.exploredKeys.add(key);
    if (state.exploredKeys.size % 5 === 0) {
      addStars(1, true);
    }
  }
}

function addStars(amount = 1, burst = true) {
  const prevStickers = STICKERS.filter(s => state.stars >= s.need).length;
  state.stars += amount;
  localStorage.setItem('learning_star_count', String(state.stars));
  const countEl = document.getElementById('star-count');
  const iconEl = document.getElementById('star-icon');
  countEl.textContent = state.stars;
  iconEl.classList.remove('animate-star');
  void iconEl.offsetWidth;
  iconEl.classList.add('animate-star');
  if (burst) launchConfetti();
  sfxStar();
  if (STICKERS.filter(s => state.stars >= s.need).length > prevStickers) {
    renderStickers();
  }
}

function renderStickers() {
  const grid = document.getElementById('sticker-grid');
  grid.innerHTML = STICKERS.map(s => {
    const unlocked = state.stars >= s.need;
    return `
      <div class="sticker-item ${unlocked ? 'unlocked' : 'locked'}">
        <div class="sticker-emoji">${unlocked ? s.emoji : '🔒'}</div>
        <div class="sticker-name">${unlocked ? s.name : `${s.need} ⭐`}</div>
      </div>
    `;
  }).join('');
}

function renderWelcomeAndTheme() {
  document.body.setAttribute('data-theme', state.theme);
  const name = state.childName.trim();
  const titleEl = document.getElementById('welcome-text');
  const subEl = document.getElementById('welcome-sub');
  if (name) {
    titleEl.textContent = `مرحبًا يا ${name}! 🌟`;
    subEl.innerHTML = `هيا نتعلّم معًا اليوم! • <span class="ltr">Welcome, ${escapeHtml(name)}!</span>`;
  } else {
    titleEl.textContent = 'مرحبًا أيها البطل الصغير! 🌟';
    subEl.innerHTML = 'يمكنك إضافة اسم طفلك وتغيير الألوان من الزر المجاور • <span class="ltr">Let’s learn!</span>';
  }

  document.querySelectorAll('.theme-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.theme === state.theme);
  });
}

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, ch => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[ch]));
}

function launchConfetti() {
  const canvas = document.getElementById('confetti-canvas');
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  const palette = ['#FACC15', '#EF4444', '#3B82F6', '#22C55E', '#EC4899', '#A855F7', '#F97316'];
  const particles = Array.from({ length: 55 }, () => ({
    x: canvas.width * (0.25 + Math.random() * 0.5),
    y: canvas.height * 0.22,
    vx: (Math.random() - 0.5) * 12,
    vy: -Math.random() * 9 - 3,
    size: 6 + Math.random() * 7,
    color: palette[Math.floor(Math.random() * palette.length)],
    rot: Math.random() * Math.PI * 2,
    vrot: (Math.random() - 0.5) * 0.25,
    life: 65 + Math.random() * 35
  }));

  let frame = 0;
  function step() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    let alive = false;
    for (const p of particles) {
      if (p.life <= 0) continue;
      alive = true;
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.36;
      p.rot += p.vrot;
      p.life -= 1;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      ctx.globalAlpha = Math.max(0, Math.min(1, p.life / 25));
      ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
      ctx.restore();
    }
    frame++;
    if (alive && frame < 120) requestAnimationFrame(step);
    else ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
  requestAnimationFrame(step);
}

// ==============================
// 3. HEADER / TABS / STAGE
// ==============================
function updateHeaderAndTabs() {
  document.getElementById('star-count').textContent = state.stars;
  document.getElementById('sound-toggle').textContent = state.soundOn ? '🔊 الصوت' : '🔇 صامت';
  const langLabels = { both: 'عربي + EN', ar: 'عربي فقط', en: 'EN only' };
  document.getElementById('lang-toggle').textContent = langLabels[state.langMode];

  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.tab === state.tab);
  });
}

function renderStage() {
  updateHeaderAndTabs();
  const stage = document.getElementById('app-stage');
  if (state.tab === 'letters') renderLetters(stage);
  else if (state.tab === 'numbers') renderNumbers(stage);
  else if (state.tab === 'colors') renderColors(stage);
  else if (state.tab === 'shapes') renderShapes(stage);
  else if (state.tab === 'animals') renderAnimals(stage);
  else if (state.tab === 'trace') renderTrace(stage);
  else if (state.tab === 'quiz') renderQuiz(stage);
}

// ---------- LETTERS ----------
function renderLetters(stage) {
  const list = state.letterLang === 'ar' ? ARABIC_LETTERS : ENGLISH_LETTERS;
  if (state.selectedLetterIdx >= list.length) state.selectedLetterIdx = 0;
  const item = list[state.selectedLetterIdx];
  const isAr = state.letterLang === 'ar';

  stage.innerHTML = `
    <div class="subbar">
      <div class="subbar-group">
        <button id="let-ar-btn" class="toggle-btn kid-btn ${isAr ? 'active' : ''}">حروف عربية (أ–ي)</button>
        <button id="let-en-btn" class="toggle-btn kid-btn ltr ${!isAr ? 'active' : ''}">English (A–Z)</button>
      </div>
      <span class="counter-badge">${state.selectedLetterIdx + 1} / ${list.length}</span>
    </div>

    <section class="hero-card animate-pop" style="background:${item.color}; color:${item.text};">
      <div class="hero-split">
        <div class="hero-visual">
          <div class="hero-glyph ${!isAr ? 'ltr' : ''}">${item.ch}</div>
          <div class="hero-emoji">${item.emoji}</div>
        </div>
        <div class="hero-info align-start">
          ${state.langMode !== 'en' ? `<div class="hero-word-main">${item.ar}</div>` : ''}
          ${state.langMode !== 'ar' ? `<div class="${state.langMode === 'en' ? 'hero-word-main' : 'hero-word-sub'} ltr">${item.en}</div>` : ''}
          <div class="hero-actions">
            <button id="speak-ar-let" class="kid-btn action-white">🔊 استمع بالعربية</button>
            <button id="speak-en-let" class="kid-btn action-white ltr">🔊 Listen (EN)</button>
            <button id="jump-trace-let" class="kid-btn action-purple">✏️ اكتب الحرف</button>
          </div>
        </div>
      </div>
      <div class="hero-nav">
        <button id="prev-let" class="kid-btn nav-arrow">◀ السابق</button>
        <button id="next-let" class="kid-btn nav-arrow">التالي ▶</button>
      </div>
    </section>

    <section class="picker-card">
      <div class="grid-letters ${!isAr ? 'ltr' : ''}">
        ${list.map((l, i) => `
          <button data-lidx="${i}" class="let-pick kid-btn letter-tile ${i === state.selectedLetterIdx ? 'selected' : ''}" style="background:${l.color}; color:${l.text};">
            ${l.ch}
          </button>
        `).join('')}
      </div>
    </section>
  `;

  document.getElementById('let-ar-btn').onclick = () => { sfxPop(); state.letterLang = 'ar'; state.selectedLetterIdx = 0; renderStage(); };
  document.getElementById('let-en-btn').onclick = () => { sfxPop(); state.letterLang = 'en'; state.selectedLetterIdx = 0; renderStage(); };
  document.getElementById('speak-ar-let').onclick = () => speakText(isAr ? (item.speakAr || item.ar) : item.ar, 'ar');
  document.getElementById('speak-en-let').onclick = () => speakText(isAr ? item.en : `${item.ch}. ${item.en}`, 'en');
  document.getElementById('jump-trace-let').onclick = () => {
    sfxPop();
    state.traceMode = isAr ? 'ar' : 'en';
    state.traceIdx = state.selectedLetterIdx;
    state.traceStrokes = [];
    state.tab = 'trace';
    renderStage();
  };
  const pickLet = (idx) => {
    sfxPop();
    state.selectedLetterIdx = idx;
    const cur = list[idx];
    markExplored(`let-${state.letterLang}-${idx}`);
    renderStage();
    speakBoth(isAr ? (cur.speakAr || cur.ar) : cur.ar, isAr ? cur.en : `${cur.ch}. ${cur.en}`);
  };
  document.getElementById('prev-let').onclick = () => pickLet((state.selectedLetterIdx - 1 + list.length) % list.length);
  document.getElementById('next-let').onclick = () => pickLet((state.selectedLetterIdx + 1) % list.length);
  document.querySelectorAll('.let-pick').forEach(b => { b.onclick = () => pickLet(Number(b.dataset.lidx)); });
}

// ---------- NUMBERS ----------
function renderNumbers(stage) {
  const item = NUMBERS[state.selectedNumberIdx];
  const objectsHtml = item.n === 0
    ? '<span style="font-size:0.95rem; font-weight:800; opacity:0.75;">لا توجد أشياء • Nothing (0)</span>'
    : Array(item.n).fill(item.emoji).map(e => `<span>${e}</span>`).join('');

  stage.innerHTML = `
    <section class="hero-card animate-pop" style="background:${item.color}; color:${item.text};">
      <div class="hero-info">
        <div style="display:flex; align-items:center; gap:26px;">
          <span class="hero-glyph ltr">${item.n}</span>
          <span style="font-size:4rem; font-weight:900; opacity:0.55;">${item.arNum}</span>
        </div>
        <div class="hero-word-main">${biling(item.ar, item.en)}</div>
        <div class="count-box">${objectsHtml}</div>
        <div class="hero-actions">
          <button id="speak-ar-num" class="kid-btn action-white">🔊 بالعربية (${item.ar})</button>
          <button id="speak-en-num" class="kid-btn action-white ltr">🔊 English (${item.en})</button>
          <button id="jump-trace-num" class="kid-btn action-purple">✏️ اكتب الرقم</button>
        </div>
      </div>
      <div class="hero-nav">
        <button id="prev-num" class="kid-btn nav-arrow">◀ السابق</button>
        <button id="next-num" class="kid-btn nav-arrow">التالي ▶</button>
      </div>
    </section>

    <section class="picker-card">
      <div class="grid-numbers ltr">
        ${NUMBERS.map((num, i) => `
          <button data-nidx="${i}" class="num-pick kid-btn num-tile ${i === state.selectedNumberIdx ? 'selected' : ''}" style="background:${num.color}; color:${num.text};">
            <span class="num-tile-big">${num.n}</span>
            <span class="num-tile-lbl">${state.langMode === 'en' ? num.en : num.ar}</span>
          </button>
        `).join('')}
      </div>
    </section>
  `;

  document.getElementById('speak-ar-num').onclick = () => speakText(item.ar, 'ar');
  document.getElementById('speak-en-num').onclick = () => speakText(item.en, 'en');
  document.getElementById('jump-trace-num').onclick = () => {
    sfxPop();
    state.traceMode = 'num';
    state.traceIdx = state.selectedNumberIdx;
    state.traceStrokes = [];
    state.tab = 'trace';
    renderStage();
  };
  const pickNum = (idx) => {
    sfxPop();
    state.selectedNumberIdx = idx;
    markExplored(`num-${idx}`);
    renderStage();
    speakBoth(NUMBERS[idx].ar, NUMBERS[idx].en);
  };
  document.getElementById('prev-num').onclick = () => pickNum((state.selectedNumberIdx - 1 + NUMBERS.length) % NUMBERS.length);
  document.getElementById('next-num').onclick = () => pickNum((state.selectedNumberIdx + 1) % NUMBERS.length);
  document.querySelectorAll('.num-pick').forEach(b => { b.onclick = () => pickNum(Number(b.dataset.nidx)); });
}

// ---------- COLORS ----------
function renderColors(stage) {
  const item = COLORS[state.selectedColorIdx];
  stage.innerHTML = `
    <section class="hero-card animate-pop" style="background:${item.hex}; color:${item.text};">
      <div class="hero-info">
        <div class="color-circle">${item.itemEmoji}</div>
        ${state.langMode !== 'en' ? `<div class="hero-word-main">${item.ar}</div>` : ''}
        ${state.langMode !== 'ar' ? `<div class="${state.langMode === 'en' ? 'hero-word-main' : 'hero-word-sub'} ltr">${item.en}</div>` : ''}
        <div class="hero-desc">${state.langMode === 'ar' ? item.itemAr : state.langMode === 'en' ? `<span class="ltr">${item.itemEn}</span>` : `${item.itemAr} • <span class="ltr">${item.itemEn}</span>`}</div>
        <div class="hero-actions">
          <button id="speak-ar-col" class="kid-btn action-white">🔊 استمع بالعربية</button>
          <button id="speak-en-col" class="kid-btn action-white ltr">🔊 Listen (EN)</button>
        </div>
      </div>
    </section>

    <section class="picker-card">
      <div class="grid-colors">
        ${COLORS.map((c, i) => `
          <button data-cidx="${i}" class="col-pick kid-btn big-tile ${i === state.selectedColorIdx ? 'selected' : ''}" style="background:${c.hex}; color:${c.text};">
            <span class="big-tile-emoji">${c.itemEmoji}</span>
            ${state.langMode !== 'en' ? `<span class="big-tile-ar">${c.ar}</span>` : ''}
            ${state.langMode !== 'ar' ? `<span class="big-tile-en ltr">${c.en}</span>` : ''}
          </button>
        `).join('')}
      </div>
    </section>
  `;

  document.getElementById('speak-ar-col').onclick = () => speakText(`${item.ar}. ${item.itemAr}`, 'ar');
  document.getElementById('speak-en-col').onclick = () => speakText(`${item.en}. ${item.itemEn}`, 'en');
  document.querySelectorAll('.col-pick').forEach(b => {
    b.onclick = () => {
      sfxPop();
      const idx = Number(b.dataset.cidx);
      state.selectedColorIdx = idx;
      markExplored(`col-${idx}`);
      renderStage();
      speakBoth(COLORS[idx].ar, COLORS[idx].en);
    };
  });
}

// ---------- SHAPES ----------
function renderShapes(stage) {
  const item = SHAPES[state.selectedShapeIdx];
  stage.innerHTML = `
    <section class="hero-card animate-pop" style="background:${item.bg}; color:${item.text};">
      <div class="hero-split">
        <div class="hero-visual">
          <div class="shape-preview-wrap">${item.svg(122, item.color)}</div>
        </div>
        <div class="hero-info align-start">
          ${state.langMode !== 'en' ? `<div class="hero-word-main">${item.ar}</div>` : ''}
          ${state.langMode !== 'ar' ? `<div class="${state.langMode === 'en' ? 'hero-word-main' : 'hero-word-sub'} ltr">${item.en}</div>` : ''}
          <div class="hero-desc">${state.langMode === 'ar' ? item.exampleAr : state.langMode === 'en' ? `<span class="ltr">${item.exampleEn}</span>` : `${item.exampleAr} • <span class="ltr">${item.exampleEn}</span>`}</div>
          <div class="hero-actions">
            <button id="speak-ar-shp" class="kid-btn action-white">🔊 استمع بالعربية</button>
            <button id="speak-en-shp" class="kid-btn action-white ltr">🔊 Listen (EN)</button>
          </div>
        </div>
      </div>
      <div class="hero-nav">
        <button id="prev-shp" class="kid-btn nav-arrow">◀ السابق</button>
        <button id="next-shp" class="kid-btn nav-arrow">التالي ▶</button>
      </div>
    </section>

    <section class="picker-card">
      <div class="grid-shapes">
        ${SHAPES.map((s, i) => `
          <button data-sidx="${i}" class="shp-pick kid-btn big-tile ${i === state.selectedShapeIdx ? 'selected' : ''}" style="background:${s.bg}; color:${s.text}; border-color:${i === state.selectedShapeIdx ? s.color : 'rgba(0,0,0,0.06)'};">
            ${s.svg(56, s.color)}
            ${state.langMode !== 'en' ? `<span class="big-tile-ar">${s.ar}</span>` : ''}
            ${state.langMode !== 'ar' ? `<span class="big-tile-en ltr">${s.en}</span>` : ''}
          </button>
        `).join('')}
      </div>
    </section>
  `;

  document.getElementById('speak-ar-shp').onclick = () => speakText(`${item.ar}. ${item.exampleAr}`, 'ar');
  document.getElementById('speak-en-shp').onclick = () => speakText(`${item.en}. ${item.exampleEn}`, 'en');
  const pickShape = (idx) => {
    sfxPop();
    state.selectedShapeIdx = idx;
    markExplored(`shp-${idx}`);
    renderStage();
    speakBoth(SHAPES[idx].ar, SHAPES[idx].en);
  };
  document.getElementById('prev-shp').onclick = () => pickShape((state.selectedShapeIdx - 1 + SHAPES.length) % SHAPES.length);
  document.getElementById('next-shp').onclick = () => pickShape((state.selectedShapeIdx + 1) % SHAPES.length);
  document.querySelectorAll('.shp-pick').forEach(b => { b.onclick = () => pickShape(Number(b.dataset.sidx)); });
}

// ---------- ANIMALS ----------
function renderAnimals(stage) {
  const item = ANIMALS[state.selectedAnimalIdx];
  stage.innerHTML = `
    <section class="hero-card animate-pop" style="background:${item.bg}; color:${item.text};">
      <div class="hero-split">
        <div class="hero-visual">
          <div style="font-size:6.2rem; line-height:1.1;" class="animate-float">${item.emoji}</div>
        </div>
        <div class="hero-info align-start">
          ${state.langMode !== 'en' ? `<div class="hero-word-main">${item.ar}</div>` : ''}
          ${state.langMode !== 'ar' ? `<div class="${state.langMode === 'en' ? 'hero-word-main' : 'hero-word-sub'} ltr">${item.en}</div>` : ''}
          <div class="hero-desc">صوته: ${state.langMode === 'en' ? `<span class="ltr">${item.soundEn}</span>` : item.soundAr}</div>
          <div class="hero-actions">
            <button id="play-ani-sfx" class="kid-btn action-orange">🎵 صوت الحيوان!</button>
            <button id="speak-ar-ani" class="kid-btn action-white">🔊 بالعربية</button>
            <button id="speak-en-ani" class="kid-btn action-white ltr">🔊 English</button>
          </div>
        </div>
      </div>
      <div class="hero-nav">
        <button id="prev-ani" class="kid-btn nav-arrow">◀ السابق</button>
        <button id="next-ani" class="kid-btn nav-arrow">التالي ▶</button>
      </div>
    </section>

    <section class="picker-card">
      <div class="grid-animals">
        ${ANIMALS.map((a, i) => `
          <button data-aidx="${i}" class="ani-pick kid-btn big-tile ${i === state.selectedAnimalIdx ? 'selected' : ''}" style="background:${a.bg}; color:${a.text}; border-color:${i === state.selectedAnimalIdx ? a.text : 'rgba(0,0,0,0.06)'};">
            <span class="big-tile-emoji">${a.emoji}</span>
            ${state.langMode !== 'en' ? `<span class="big-tile-ar">${a.ar}</span>` : ''}
            ${state.langMode !== 'ar' ? `<span class="big-tile-en ltr">${a.en}</span>` : ''}
          </button>
        `).join('')}
      </div>
    </section>
  `;

  document.getElementById('play-ani-sfx').onclick = () => playAnimalSound(item);
  document.getElementById('speak-ar-ani').onclick = () => speakText(item.ar, 'ar');
  document.getElementById('speak-en-ani').onclick = () => speakText(item.en, 'en');
  const pickAni = (idx) => {
    sfxPop();
    state.selectedAnimalIdx = idx;
    markExplored(`ani-${idx}`);
    renderStage();
    playAnimalSound(ANIMALS[idx]);
  };
  document.getElementById('prev-ani').onclick = () => pickAni((state.selectedAnimalIdx - 1 + ANIMALS.length) % ANIMALS.length);
  document.getElementById('next-ani').onclick = () => pickAni((state.selectedAnimalIdx + 1) % ANIMALS.length);
  document.querySelectorAll('.ani-pick').forEach(b => { b.onclick = () => pickAni(Number(b.dataset.aidx)); });
}

// ---------- TRACING PAD ----------
function getTraceList() {
  if (state.traceMode === 'ar') return ARABIC_LETTERS.map(x => ({ glyph: x.traceCh || x.ch, display: x.ch, ar: x.ar, en: x.en }));
  if (state.traceMode === 'en') return ENGLISH_LETTERS.map(x => ({ glyph: x.ch, display: x.ch, ar: x.ar, en: x.en }));
  return NUMBERS.map(x => ({ glyph: String(x.n), display: String(x.n), ar: x.ar, en: x.en }));
}

function renderTrace(stage) {
  const list = getTraceList();
  if (state.traceIdx >= list.length) state.traceIdx = 0;
  const cur = list[state.traceIdx];

  stage.innerHTML = `
    <div class="subbar">
      <div class="subbar-group">
        <button data-tmode="ar" class="tmode-btn toggle-btn kid-btn ${state.traceMode === 'ar' ? 'active' : ''}">حروف عربية</button>
        <button data-tmode="en" class="tmode-btn toggle-btn kid-btn ltr ${state.traceMode === 'en' ? 'active' : ''}">English ABC</button>
        <button data-tmode="num" class="tmode-btn toggle-btn kid-btn ${state.traceMode === 'num' ? 'active' : ''}">أرقام 0–10</button>
      </div>
      <span class="counter-badge">تتبّع الشكل بإصبعك أو الماوس</span>
    </div>

    <div class="trace-strip ${state.traceMode === 'ar' ? '' : 'ltr'}">
      ${list.map((it, i) => `
        <button data-tidx="${i}" class="tidx-btn kid-btn trace-char-btn ${i === state.traceIdx ? 'selected' : ''}">
          ${it.display}
        </button>
      `).join('')}
    </div>

    <section class="panel-card">
      <div class="panel-header">
        <div style="font-weight:900; font-size:1rem;">
          اكتب: <span style="color:var(--primary); font-size:1.3rem; padding:0 4px;">${cur.display}</span>
          <span style="font-size:0.82rem; color:var(--muted);">(${cur.ar} • <span class="ltr">${cur.en}</span>)</span>
        </div>
        <button id="trace-speak" class="kid-btn pill-btn">🔊 نطق</button>
      </div>

      <div class="canvas-wrap">
        <canvas id="trace-canvas"></canvas>
      </div>

      <div class="brush-row">
        <div class="brush-colors">
          ${BRUSH_COLORS.map(c => `
            <button data-bcolor="${c}" class="bcolor-btn kid-btn ${state.brushColor === c ? 'selected' : ''}" style="background:${c};" aria-label="لون القلم"></button>
          `).join('')}
        </div>
        <div class="subbar-group">
          <button id="trace-undo" class="kid-btn pill-btn">↩️ تراجع</button>
          <button id="trace-clear" class="kid-btn pill-btn">🧹 مسح</button>
          <button id="trace-done" class="kid-btn action-green">أحسنت! ⭐</button>
        </div>
      </div>
      <p id="trace-msg" class="trace-feedback"></p>
    </section>
  `;

  document.querySelectorAll('.tmode-btn').forEach(btn => {
    btn.onclick = () => {
      sfxPop();
      state.traceMode = btn.dataset.tmode;
      state.traceIdx = 0;
      state.traceStrokes = [];
      renderStage();
    };
  });
  document.querySelectorAll('.tidx-btn').forEach(btn => {
    btn.onclick = () => {
      sfxPop();
      state.traceIdx = Number(btn.dataset.tidx);
      state.traceStrokes = [];
      renderStage();
      const c = getTraceList()[state.traceIdx];
      speakBoth(c.ar, c.en);
    };
  });
  document.getElementById('trace-speak').onclick = () => speakBoth(cur.ar, cur.en);
  document.querySelectorAll('.bcolor-btn').forEach(btn => {
    btn.onclick = () => {
      sfxPop();
      state.brushColor = btn.dataset.bcolor;
      document.querySelectorAll('.bcolor-btn').forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
    };
  });

  const canvas = document.getElementById('trace-canvas');
  setupTraceCanvas(canvas, cur.glyph);

  document.getElementById('trace-undo').onclick = () => { sfxPop(); state.traceStrokes.pop(); drawTraceCanvas(canvas, cur.glyph); };
  document.getElementById('trace-clear').onclick = () => {
    sfxPop(); state.traceStrokes = []; drawTraceCanvas(canvas, cur.glyph);
    document.getElementById('trace-msg').textContent = '';
  };
  document.getElementById('trace-done').onclick = () => {
    const msgEl = document.getElementById('trace-msg');
    if (state.traceStrokes.length === 0) {
      sfxTryAgain();
      msgEl.style.color = '#d97706';
      msgEl.textContent = 'جرّب رسم الشكل أولًا! • Try drawing first!';
      return;
    }
    addStars(1, true);
    msgEl.style.color = '#16a34a';
    const child = state.childName.trim() ? ` يا ${state.childName.trim()}` : '';
    msgEl.textContent = `رائع جدًا${child}! حصلت على نجمة ⭐ Great job!`;
    speakBoth(`أحسنت${child}! رائع جدًا`, 'Great job!');
    setTimeout(() => {
      if (state.tab !== 'trace') return;
      state.traceIdx = (state.traceIdx + 1) % list.length;
      state.traceStrokes = [];
      renderStage();
    }, 1450);
  };
}

function drawTraceCanvas(canvas, glyph) {
  const rect = canvas.getBoundingClientRect();
  const dpr = window.devicePixelRatio || 1;
  if (canvas.width !== Math.round(rect.width * dpr) || canvas.height !== Math.round(rect.height * dpr)) {
    canvas.width = Math.round(rect.width * dpr);
    canvas.height = Math.round(rect.height * dpr);
  }
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const w = rect.width, h = rect.height;

  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, w, h);

  ctx.save();
  ctx.strokeStyle = 'rgba(100,116,139,0.24)';
  ctx.lineWidth = 2;
  ctx.setLineDash([8, 8]);
  ctx.beginPath();
  ctx.moveTo(16, h * 0.5); ctx.lineTo(w - 16, h * 0.5);
  ctx.moveTo(16, h * 0.8); ctx.lineTo(w - 16, h * 0.8);
  ctx.stroke();
  ctx.restore();

  ctx.save();
  const fontSize = Math.min(w * 0.54, h * 0.72);
  ctx.font = `900 ${fontSize}px "Tajawal", "Cairo", "Segoe UI", system-ui, sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = 'rgba(124,58,237,0.12)';
  ctx.strokeStyle = 'rgba(124,58,237,0.45)';
  ctx.lineWidth = 3;
  ctx.setLineDash([8, 8]);
  ctx.fillText(glyph, w / 2, h / 2 + 8);
  ctx.strokeText(glyph, w / 2, h / 2 + 8);
  ctx.restore();

  for (const stroke of state.traceStrokes) {
    if (!stroke.pts.length) continue;
    ctx.save();
    ctx.strokeStyle = stroke.color;
    ctx.fillStyle = stroke.color;
    ctx.lineWidth = stroke.size;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    if (stroke.pts.length === 1) {
      ctx.beginPath();
      ctx.arc(stroke.pts[0].x, stroke.pts[0].y, stroke.size / 2, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.beginPath();
      ctx.moveTo(stroke.pts[0].x, stroke.pts[0].y);
      for (let i = 1; i < stroke.pts.length; i++) ctx.lineTo(stroke.pts[i].x, stroke.pts[i].y);
      ctx.stroke();
    }
    ctx.restore();
  }
}

function setupTraceCanvas(canvas, glyph) {
  let drawing = false;
  let currentStroke = null;
  const getPos = (e) => {
    const r = canvas.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  };
  canvas.onpointerdown = (e) => {
    e.preventDefault();
    canvas.setPointerCapture(e.pointerId);
    drawing = true;
    currentStroke = { color: state.brushColor, size: state.brushSize, pts: [getPos(e)] };
    state.traceStrokes.push(currentStroke);
    drawTraceCanvas(canvas, glyph);
  };
  canvas.onpointermove = (e) => {
    if (!drawing || !currentStroke) return;
    e.preventDefault();
    currentStroke.pts.push(getPos(e));
    drawTraceCanvas(canvas, glyph);
  };
  canvas.onpointerup = canvas.onpointercancel = () => { drawing = false; currentStroke = null; };
  requestAnimationFrame(() => drawTraceCanvas(canvas, glyph));
}

window.addEventListener('resize', () => {
  const c = document.getElementById('trace-canvas');
  if (c && state.tab === 'trace') drawTraceCanvas(c, getTraceList()[state.traceIdx].glyph);
});

// ---------- QUIZ GAME ----------
function pickRandom(arr, count) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.slice(0, count);
}

function generateQuiz() {
  let cat = state.quizCategory;
  if (cat === 'all') {
    const cats = ['letters_ar', 'letters_en', 'numbers', 'colors', 'shapes', 'animals'];
    cat = cats[Math.floor(Math.random() * cats.length)];
  } else if (cat === 'letters') {
    cat = state.quizLang === 'ar' ? 'letters_ar' : 'letters_en';
  }

  if (cat === 'letters_ar') {
    const picks = pickRandom(ARABIC_LETTERS, 3);
    const ans = picks[Math.floor(Math.random() * picks.length)];
    return {
      answerId: ans.ch,
      promptAr: `أين حرف «${ans.ch}»؟`,
      promptEn: `Find Arabic letter ${ans.ar}`,
      speakText: state.quizLang === 'ar' ? `أين حرف ${ans.ch}؟` : `Where is ${ans.en}?`,
      speakLang: state.quizLang,
      options: picks.map(p => ({ id: p.ch, main: p.ch, sub: p.emoji, bg: p.color, text: p.text }))
    };
  }
  if (cat === 'letters_en') {
    const picks = pickRandom(ENGLISH_LETTERS, 3);
    const ans = picks[Math.floor(Math.random() * picks.length)];
    return {
      answerId: ans.ch,
      promptAr: `أين الحرف ${ans.ch}؟`,
      promptEn: `Where is letter ${ans.ch}?`,
      speakText: state.quizLang === 'ar' ? `أين حرف ${ans.ch}، ${ans.ar}؟` : `Where is the letter ${ans.ch}?`,
      speakLang: state.quizLang,
      options: picks.map(p => ({ id: p.ch, main: p.ch, sub: p.emoji, bg: p.color, text: p.text }))
    };
  }
  if (cat === 'numbers') {
    const picks = pickRandom(NUMBERS.slice(1), 3);
    const ans = picks[Math.floor(Math.random() * picks.length)];
    return {
      answerId: String(ans.n),
      promptAr: `أين الرقم ${ans.ar} (${ans.n})؟`,
      promptEn: `Find number ${ans.en} (${ans.n})`,
      speakText: state.quizLang === 'ar' ? `أين الرقم ${ans.ar}؟` : `Where is number ${ans.en}?`,
      speakLang: state.quizLang,
      options: picks.map(p => ({ id: String(p.n), main: String(p.n), sub: p.emoji.repeat(Math.min(p.n, 3)), bg: p.color, text: p.text }))
    };
  }
  if (cat === 'shapes') {
    const picks = pickRandom(SHAPES, 3);
    const ans = picks[Math.floor(Math.random() * picks.length)];
    return {
      answerId: ans.id,
      promptAr: `أين شكل ${ans.ar}؟`,
      promptEn: `Where is the ${ans.en}?`,
      speakText: state.quizLang === 'ar' ? `أين شكل ${ans.ar}؟` : `Where is the ${ans.en}?`,
      speakLang: state.quizLang,
      options: picks.map(p => ({ id: p.id, main: p.svg(78, p.color), isSvg: true, sub: `${p.ar} • ${p.en}`, bg: p.bg, text: p.text }))
    };
  }
  if (cat === 'animals') {
    const picks = pickRandom(ANIMALS, 3);
    const ans = picks[Math.floor(Math.random() * picks.length)];
    return {
      answerId: ans.id,
      promptAr: `أين ${ans.ar}؟`,
      promptEn: `Where is the ${ans.en}?`,
      speakText: state.quizLang === 'ar' ? `أين ${ans.ar}؟` : `Where is the ${ans.en}?`,
      speakLang: state.quizLang,
      options: picks.map(p => ({ id: p.id, main: p.emoji, sub: `${p.ar} • ${p.en}`, bg: p.bg, text: p.text }))
    };
  }
  const picks = pickRandom(COLORS, 3);
  const ans = picks[Math.floor(Math.random() * picks.length)];
  return {
    answerId: ans.id,
    promptAr: `أين اللون ${ans.ar}؟`,
    promptEn: `Where is ${ans.en}?`,
    speakText: state.quizLang === 'ar' ? `أين اللون ${ans.ar}؟` : `Where is ${ans.en}?`,
    speakLang: state.quizLang,
    options: picks.map(p => ({ id: p.id, main: p.itemEmoji, sub: `${p.ar} • ${p.en}`, bg: p.hex, text: p.text }))
  };
}

function renderQuiz(stage) {
  if (!state.currentQuiz) state.currentQuiz = generateQuiz();
  const q = state.currentQuiz;
  const child = state.childName.trim();

  stage.innerHTML = `
    <div class="subbar">
      <div class="subbar-group">
        ${[
          ['all', 'الكل'],
          ['letters', 'الحروف'],
          ['numbers', 'الأرقام'],
          ['colors', 'الألوان'],
          ['shapes', 'الأشكال'],
          ['animals', 'الحيوانات']
        ].map(([val, lbl]) => `
          <button data-qcat="${val}" class="qcat-btn toggle-btn kid-btn ${state.quizCategory === val ? 'active' : ''}">${lbl}</button>
        `).join('')}
      </div>
      <button id="qlang-btn" class="kid-btn pill-btn">لغة السؤال: ${state.quizLang === 'ar' ? 'العربية' : 'English'}</button>
    </div>

    <section class="quiz-card animate-pop">
      <div>
        <div class="quiz-prompt-main">${state.quizLang === 'ar' ? q.promptAr : `<span class="ltr">${q.promptEn}</span>`}</div>
        <div class="quiz-prompt-sub">${state.quizLang === 'ar' ? `<span class="ltr">${q.promptEn}</span>` : q.promptAr}</div>
        <button id="quiz-speak" class="kid-btn save-btn" style="margin-top:10px;">🔊 اسمع السؤال • Listen</button>
      </div>

      <div class="quiz-options">
        ${q.options.map(opt => `
          <button data-oid="${opt.id}" class="qopt-btn kid-btn quiz-opt" style="background:${opt.bg}; color:${opt.text};">
            <span class="${opt.isSvg ? '' : 'quiz-opt-main'}">${opt.main}</span>
            <span class="quiz-opt-sub">${opt.sub}</span>
          </button>
        `).join('')}
      </div>

      <div class="quiz-footer">
        <span id="quiz-feedback" class="quiz-feedback" style="color:${state.quizFeedbackType === 'ok' ? '#16a34a' : '#d97706'};">${state.quizFeedback}</span>
        ${state.quizLocked ? `<button id="quiz-next" class="kid-btn action-green">السؤال التالي ▶</button>` : ''}
      </div>
    </section>
  `;

  document.querySelectorAll('.qcat-btn').forEach(btn => {
    btn.onclick = () => {
      sfxPop();
      state.quizCategory = btn.dataset.qcat;
      state.currentQuiz = generateQuiz();
      state.quizLocked = false;
      state.quizFeedback = '';
      renderStage();
      speakText(state.currentQuiz.speakText, state.currentQuiz.speakLang);
    };
  });
  document.getElementById('qlang-btn').onclick = () => {
    sfxPop();
    state.quizLang = state.quizLang === 'ar' ? 'en' : 'ar';
    state.currentQuiz = generateQuiz();
    state.quizLocked = false;
    state.quizFeedback = '';
    renderStage();
    speakText(state.currentQuiz.speakText, state.currentQuiz.speakLang);
  };
  document.getElementById('quiz-speak').onclick = () => speakText(q.speakText, q.speakLang);

  document.querySelectorAll('.qopt-btn').forEach(btn => {
    btn.onclick = () => {
      if (state.quizLocked) return;
      if (btn.dataset.oid === q.answerId) {
        state.quizLocked = true;
        state.quizFeedback = child ? `أحسنت يا ${child}! ⭐ Great Job!` : 'أحسنت يا بطل! ⭐ Great Job!';
        state.quizFeedbackType = 'ok';
        addStars(1, true);
        sfxCorrect();
        speakText(state.quizLang === 'ar' ? (child ? `أحسنت يا ${child}!` : 'أحسنت يا بطل!') : (child ? `Awesome job, ${child}!` : 'Awesome job!'), state.quizLang);
        renderStage();
      } else {
        sfxTryAgain();
        btn.classList.remove('animate-wobble');
        void btn.offsetWidth;
        btn.classList.add('animate-wobble');
        const fb = document.getElementById('quiz-feedback');
        fb.style.color = '#d97706';
        fb.textContent = 'حاول مرة أخرى! • Try again!';
        speakText(state.quizLang === 'ar' ? 'حاول مرة أخرى' : 'Try again!', state.quizLang);
      }
    };
  });

  const nextBtn = document.getElementById('quiz-next');
  if (nextBtn) {
    nextBtn.onclick = () => {
      sfxPop();
      state.currentQuiz = generateQuiz();
      state.quizLocked = false;
      state.quizFeedback = '';
      renderStage();
      speakText(state.currentQuiz.speakText, state.currentQuiz.speakLang);
    };
  }
}

// ==============================
// 4. INITIALIZATION
// ==============================
document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.onclick = () => {
    sfxPop();
    state.tab = btn.dataset.tab;
    if (state.tab === 'quiz' && !state.currentQuiz) state.currentQuiz = generateQuiz();
    renderStage();
    if (state.tab === 'quiz' && state.currentQuiz) {
      setTimeout(() => speakText(state.currentQuiz.speakText, state.currentQuiz.speakLang), 250);
    }
  };
});

document.getElementById('sound-toggle').onclick = () => {
  state.soundOn = !state.soundOn;
  if (state.soundOn) sfxPop();
  updateHeaderAndTabs();
};

document.getElementById('lang-toggle').onclick = () => {
  sfxPop();
  const order = ['both', 'ar', 'en'];
  state.langMode = order[(order.indexOf(state.langMode) + 1) % order.length];
  renderStage();
};

document.getElementById('stars-btn').onclick = () => {
  sfxPop();
  renderStickers();
  document.getElementById('customize-panel').classList.add('hidden');
  document.getElementById('trophy-panel').classList.toggle('hidden');
};
document.getElementById('close-trophy').onclick = () => {
  document.getElementById('trophy-panel').classList.add('hidden');
};

document.getElementById('customize-btn').onclick = () => {
  sfxPop();
  document.getElementById('trophy-panel').classList.add('hidden');
  const panel = document.getElementById('customize-panel');
  panel.classList.toggle('hidden');
  document.getElementById('child-name-input').value = state.childName;
};
document.getElementById('close-customize').onclick = () => {
  document.getElementById('customize-panel').classList.add('hidden');
};

document.getElementById('save-name-btn').onclick = () => {
  sfxStar();
  state.childName = document.getElementById('child-name-input').value.trim().slice(0, 24);
  localStorage.setItem('learning_star_child_name', state.childName);
  renderWelcomeAndTheme();
  launchConfetti();
  if (state.childName) speakText(`مرحبًا يا ${state.childName}!`, 'ar');
  if (state.tab === 'quiz') renderStage();
};

document.getElementById('child-name-input').addEventListener('keydown', (e) => {
  if (e.key === 'Enter') document.getElementById('save-name-btn').click();
});

const themeContainer = document.getElementById('theme-swatches');
themeContainer.innerHTML = THEMES.map(t => `
  <button type="button" data-theme="${t.id}" class="theme-btn kid-btn">
    <span class="theme-dot" style="background:${t.dot};"></span>
    <span>${t.name}</span>
  </button>
`).join('');
document.querySelectorAll('.theme-btn').forEach(btn => {
  btn.onclick = () => {
    sfxPop();
    state.theme = btn.dataset.theme;
    localStorage.setItem('learning_star_theme', state.theme);
    renderWelcomeAndTheme();
  };
});

renderWelcomeAndTheme();
renderStickers();
renderStage();
