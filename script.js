/* =========================================================
   0. અહીં તમારું ગીત અને ૬ ફોટા (1 Couple + 5 Gallery) સેટ કરો
   ========================================================= */
const WEDDING_SONG = 'Aaj_Sajeya_.mp3';

const COUPLE_PHOTO = 'media/photos/couple.jpeg';

const GALLERY_PHOTOS = [
  'media/photos/1.jpeg',
  'media/photos/2.jpeg',
  'media/photos/3.jpeg',
  'media/photos/4.jpeg',
  'media/photos/5.jpeg'
];

const coupleImgEl = document.getElementById('coupleImg');
if (coupleImgEl && COUPLE_PHOTO) {
  coupleImgEl.src = COUPLE_PHOTO;
}

/* =========================================================
   1. માંગલિક પ્રસંગો (કન્યા પક્ષ — તા. ૧૨-૧૨-૨૦૨૬, શનિવાર)
   ========================================================= */
const events = [
  ['media/events/ganesha.webp', '॥ ગણેશ સ્થાપના - મંડપ મુહૂર્ત ॥', 'તા. ૧૨-૧૨-૨૦૨૬, શનિવાર', 'સવારે ૯:૩૦ કલાકે'],
  ['media/events/kalash.webp', '॥ ગ્રહશાંતિ ॥', 'તા. ૧૨-૧૨-૨૦૨૬, શનિવાર', 'બપોરે ૨:૩૦ કલાકે'],
  ['media/events/baraat.webp', '॥ જાન આગમન ॥', 'તા. ૧૨-૧૨-૨૦૨૬, શનિવાર', 'સાંજે ૫:૩૦ કલાકે'],
  ['media/events/mandap.webp', '॥ હસ્ત મેળાપ ॥', 'તા. ૧૨-૧૨-૨૦૨૬, શનિવાર', 'સાંજે ૬:૩૦ કલાકે'],
  ['media/events/haldi.webp', '॥ મામેરું ॥', 'તા. ૧૨-૧૨-૨૦૨૬, શનિવાર', 'સાંજે ૭:૩૦ કલાકે'],
  ['media/events/sangeet.webp', '॥ ભોજન સમારંભ ॥', 'તા. ૧૨-૧૨-૨૦૨૬, શનિવાર', 'સાંજે ૭:૩૦ કલાકે'],
  ['media/events/mandap.webp', '॥ કન્યા વિદાય ॥', 'તા. ૧૨-૧૨-૨૦૨૬, શનિવાર', 'રાત્રે ૮:૩૦ કલાકે']
];

document.getElementById('events').innerHTML = events.map((e) => `
  <article class="scroll-card">
    <div class="scroll-rod-bar">
      <img class="knob" src="media/photos/scroll_knob_left.svg" alt="">
      <img class="rod" src="media/photos/scroll_roll.svg" alt="">
      <img class="knob" src="media/photos/scroll_knob_right.svg" alt="">
    </div>
    <div class="scroll-paper">
      <img class="scroll-side-border left" src="media/photos/scroll_border.svg" alt="">
      <img class="scroll-side-border right" src="media/photos/scroll_border.svg" alt="">
      <img class="event-img" src="${e[0]}" alt="${e[1]}">
      <h3>${e[1]}</h3>
      <p>${e[2]}</p>
      <p>${e[3]}</p>
      ${e[4] ? `<p>${e[4]}</p>` : ''}
    </div>
    <div class="scroll-rod-bar">
      <img class="knob" src="media/photos/scroll_knob_left.svg" alt="">
      <img class="rod" src="media/photos/scroll_roll.svg" alt="">
      <img class="knob" src="media/photos/scroll_knob_right.svg" alt="">
    </div>
  </article>
`).join('');

/* =========================================================
   2. SCROLL REVEAL & SCROLL UNROLLING
   ========================================================= */
const scrollObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('unrolled', 'in-view');
    }
  });
}, { threshold: 0.25 });

document.querySelectorAll('.scroll-card').forEach(el => scrollObserver.observe(el));
document.querySelectorAll('.reveal-up').forEach(el => scrollObserver.observe(el));

/* =========================================================
   3. SCROLL-DRIVEN SKY -> COURTYARD REVEAL & HAST MELAP HANDSHAKE
   ========================================================= */
const heroSection = document.getElementById('hero');
const courtyardLayer = document.getElementById('courtyardLayer');
const heroContent = document.getElementById('heroContent');
const scrollHint = document.getElementById('scrollHint');
const openingEl = document.getElementById('opening');

const handsSection = document.getElementById('hands');
const leftHand = document.getElementById('leftHand');
const rightHand = document.getElementById('rightHand');
const handsGlow = document.getElementById('handsGlow');
const handsMaroonBg = document.getElementById('handsMaroonBg');

function updateScrollAnimations() {
  const vh = window.innerHeight;

  const heroRect = heroSection.getBoundingClientRect();
  const scrollableHero = Math.max(1, heroRect.height - vh);
  const heroProgress = Math.min(1, Math.max(0, -heroRect.top / scrollableHero));

  const palaceY = -4 - (28 * heroProgress);
  courtyardLayer.style.transform = `translateY(${palaceY.toFixed(2)}%)`;

  heroContent.style.transform = `translateY(${(-heroProgress * 185).toFixed(1)}px)`;
  heroContent.style.opacity = Math.max(0, 1 - heroProgress * 1.65).toFixed(2);

  if (openingEl.classList.contains('opened')) {
    scrollHint.style.opacity = Math.max(0, 1 - heroProgress * 4).toFixed(2);
  }

  const handsRect = handsSection.getBoundingClientRect();
  const startY = vh * 0.92;
  const endY = vh * 0.56;
  const handProgress = Math.min(1, Math.max(0, (startY - handsRect.top) / (startY - endY)));

  const leftOffset = -52 + (60 * handProgress);
  const rightOffset = 52 - (60 * handProgress);

  leftHand.style.transform = `translate(${leftOffset.toFixed(2)}%, -50%)`;
  rightHand.style.transform = `translate(${rightOffset.toFixed(2)}%, -50%)`;

  const bgScale = 0.15 + (0.85 * handProgress);
  handsMaroonBg.style.transform = `scaleY(${bgScale.toFixed(3)})`;

  if (handProgress >= 0.94) {
    handsSection.classList.add('clasped');
    const glowFactor = (handProgress - 0.94) / 0.06;
    handsGlow.style.opacity = Math.min(1, glowFactor).toFixed(2);
    handsGlow.style.transform = `translate(-50%, -50%) scale(${(0.7 + glowFactor * 0.4).toFixed(2)})`;
  } else {
    handsSection.classList.remove('clasped');
    handsGlow.style.opacity = '0';
  }
}

window.addEventListener('scroll', updateScrollAnimations, { passive: true });
window.addEventListener('resize', updateScrollAnimations);
updateScrollAnimations();

/* =========================================================
   4. LARGE ROSE PETALS FALLING FROM PARVATI & SHIVJI HANDS
   ========================================================= */
document.querySelectorAll('.petal-shower').forEach((box) => {
  for (let i = 0; i < 8; i++) {
    const img = document.createElement('img');
    img.src = `media/photos/rose_petal-${i % 6}.webp`;
    img.className = 'falling-mini-petal';
    img.style.left = `${10 + (i % 4) * 14}px`;
    img.style.top = `${(i % 3) * 8}px`;
    img.style.animationDelay = `${i * 0.42}s`;
    box.appendChild(img);
  }
});

/* =========================================================
   5. OPENING CURTAIN & CUSTOM MP3 / SANTOOR MUSIC
   ========================================================= */
let customAudio = WEDDING_SONG ? new Audio(WEDDING_SONG) : null;
if (customAudio) customAudio.loop = true;

let audioCtx = null;
let musicPlaying = false;
let chimeTimer = null;
const musicBtn = document.getElementById('music');

function playSoftNote() {
  if (!audioCtx || !musicPlaying) return;
  const notes = [261.63, 293.66, 329.63, 392.00, 440.00, 523.25];
  const freq = notes[Math.floor(Math.random() * notes.length)];
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
  gain.gain.setValueAtTime(0.001, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.025, audioCtx.currentTime + 0.08);
  gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 1.4);
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.start();
  osc.stop(audioCtx.currentTime + 1.45);
}

function startMusic() {
  if (customAudio) {
    customAudio.play().then(() => {
      musicPlaying = true;
      musicBtn.classList.add('active');
    }).catch(() => {});
    return;
  }
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  if (audioCtx.state === 'suspended') audioCtx.resume();
  if (!musicPlaying) {
    musicPlaying = true;
    musicBtn.classList.add('active');
    playSoftNote();
    chimeTimer = setInterval(playSoftNote, 950);
  }
}

function stopMusic() {
  musicPlaying = false;
  musicBtn.classList.remove('active');
  if (customAudio) {
    customAudio.pause();
  }
  clearInterval(chimeTimer);
}

musicBtn.onclick = () => {
  if (musicPlaying) stopMusic();
  else startMusic();
};

document.getElementById('curtainSheet').onclick = () => {
  openingEl.classList.add('opened');
  scrollHint.classList.add('visible');
  startMusic();
  setTimeout(() => {
    openingEl.style.display = 'none';
  }, 1300);
};

/* =========================================================
   6. AUTO-SCROLL CONTROL
   ========================================================= */
let autoScroll = false;
let autoTimer = null;
const autoBtn = document.getElementById('auto');

autoBtn.onclick = () => {
  autoScroll = !autoScroll;
  autoBtn.classList.toggle('active', autoScroll);

  if (autoScroll) {
    autoTimer = setInterval(() => {
      if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) {
        clearInterval(autoTimer);
        autoScroll = false;
        autoBtn.classList.remove('active');
        return;
      }
      window.scrollBy({ top: 1.3, behavior: 'auto' });
    }, 24);
  } else {
    clearInterval(autoTimer);
  }
};

/* =========================================================
   7. INDIVIDUAL PHYSICS PETAL SCATTERING (WHOLE PETALS PART WAYS)
   ========================================================= */
const canvas = document.getElementById('petals');
const ctx = canvas.getContext('2d');

const petalSources = [
  'media/photos/rose_petal-0.webp',
  'media/photos/rose_petal-1.webp',
  'media/photos/rose_petal-2.webp',
  'media/photos/rose_petal-3.webp',
  'media/photos/rose_petal-4.webp',
  'media/photos/rose_petal-5.webp'
];

const loadedPetals = [];
let petalParticles = [];
let canvasW = 0;
let canvasH = 0;
let isPointerDown = false;
let lastPointer = null;

function createPetalPile() {
  const rect = canvas.getBoundingClientRect();
  const dpr = window.devicePixelRatio || 1;
  canvasW = rect.width;
  canvasH = rect.height;
  canvas.width = canvasW * dpr;
  canvas.height = canvasH * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const cx = canvasW / 2;
  const cy = canvasH / 2;
  const rx = canvasW * 0.40;
  const ry = canvasH * 0.36;

  petalParticles = [];
  const count = 190;

  for (let i = 0; i < count; i++) {
    const r = Math.pow(Math.random(), 0.52);
    const theta = Math.random() * Math.PI * 2;
    petalParticles.push({
      x: cx + Math.cos(theta) * rx * r,
      y: cy + Math.sin(theta) * ry * r,
      vx: 0,
      vy: 0,
      angle: Math.random() * Math.PI * 2,
      vAngle: 0,
      size: 26 + Math.random() * 14,
      imgIndex: i % petalSources.length,
      alpha: 1,
      scattered: false
    });
  }
}

function renderPetalParticles() {
  ctx.clearRect(0, 0, canvasW, canvasH);

  for (let i = 0; i < petalParticles.length; i++) {
    const p = petalParticles[i];
    if (p.alpha <= 0.02) continue;

    p.x += p.vx;
    p.y += p.vy;
    p.angle += p.vAngle;

    p.vx *= 0.92;
    p.vy *= 0.92;
    p.vAngle *= 0.92;

    if (p.scattered) {
      p.alpha -= 0.014;
    }

    ctx.save();
    ctx.globalAlpha = Math.max(0, p.alpha);
    ctx.translate(p.x, p.y);
    ctx.rotate(p.angle);
    ctx.shadowColor = 'rgba(55, 12, 20, 0.24)';
    ctx.shadowBlur = 4;

    const img = loadedPetals[p.imgIndex];
    if (img && img.complete && img.naturalWidth > 0) {
      ctx.drawImage(img, -p.size / 2, -p.size / 2, p.size, p.size);
    } else {
      ctx.fillStyle = ['#9d1428', '#d83a6f', '#f08ca2', '#f3b23c', '#c62828'][p.imgIndex % 5];
      ctx.beginPath();
      ctx.ellipse(0, 0, 11, 7, 0.4, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  requestAnimationFrame(renderPetalParticles);
}

function scatterPetalsAt(clientX, clientY) {
  const rect = canvas.getBoundingClientRect();
  const px = clientX - rect.left;
  const py = clientY - rect.top;

  const moveDx = lastPointer ? (px - lastPointer.x) * 0.25 : 0;
  const moveDy = lastPointer ? (py - lastPointer.y) * 0.25 : 0;
  lastPointer = { x: px, y: py };

  const pushRadius = 72;

  for (let i = 0; i < petalParticles.length; i++) {
    const p = petalParticles[i];
    if (p.alpha <= 0.05) continue;

    const dx = p.x - px;
    const dy = p.y - py;
    const dist = Math.hypot(dx, dy);

    if (dist < pushRadius) {
      const strength = (1 - dist / pushRadius) * 8.5;
      const nx = dist > 0.1 ? dx / dist : (Math.random() - 0.5);
      const ny = dist > 0.1 ? dy / dist : (Math.random() - 0.5);

      p.vx += nx * strength + moveDx;
      p.vy += ny * strength + moveDy;
      p.vAngle += (Math.random() - 0.5) * 0.35;
      p.scattered = true;
    }
  }
}

petalSources.forEach((src) => {
  const img = new Image();
  img.src = src;
  loadedPetals.push(img);
});

createPetalPile();
renderPetalParticles();

canvas.addEventListener('pointerdown', (e) => {
  isPointerDown = true;
  lastPointer = null;
  canvas.setPointerCapture(e.pointerId);
  scatterPetalsAt(e.clientX, e.clientY);
});

canvas.addEventListener('pointermove', (e) => {
  if (!isPointerDown && e.pointerType === 'touch') return;
  scatterPetalsAt(e.clientX, e.clientY);
});

canvas.addEventListener('pointerup', () => {
  isPointerDown = false;
  lastPointer = null;
});

canvas.addEventListener('pointercancel', () => {
  isPointerDown = false;
  lastPointer = null;
});

/* =========================================================
   8. ASHIKA & VISHAL KATHPUTLI PULL CORD & TAP DANCE
   ========================================================= */
const puppetStage = document.getElementById('puppetStage');
let danceTimeout = null;

function triggerKathputliDance() {
  puppetStage.classList.remove('dancing');
  void puppetStage.offsetWidth;
  puppetStage.classList.add('dancing');
  clearTimeout(danceTimeout);
  danceTimeout = setTimeout(() => {
    puppetStage.classList.remove('dancing');
  }, 3400);
}

document.getElementById('pull').onclick = triggerKathputliDance;
document.getElementById('brideUnit').onclick = triggerKathputliDance;
document.getElementById('groomUnit').onclick = triggerKathputliDance;

/* =========================================================
   9. 3-ROW POLAROID CLOTHESPIN GALLERY (PERMANENT PHOTOS)
   ========================================================= */
const photosContainer = document.getElementById('photos');
const labels = ['ફોટો ૧', 'ફોટો ૨', 'ફોટો ૩', 'ફોટો ૪', 'ફોટો ૫'];

const rowCounts = [2, 2, 1];
let photoIdx = 0;

rowCounts.forEach((count) => {
  const row = document.createElement('div');
  row.className = 'string-row';
  for (let c = 0; c < count; c++) {
    const currentIdx = photoIdx;
    const card = document.createElement('div');
    card.className = count === 1 ? 'polaroid single' : 'polaroid';

    const holder = document.createElement('div');
    holder.className = 'photo-placeholder';

    const src = GALLERY_PHOTOS[currentIdx];
    if (src) {
      const img = document.createElement('img');
      img.src = src;
      img.alt = `આશિકા અને વિશાલ - યાદ ${currentIdx + 1}`;
      img.onerror = () => {
        holder.textContent = labels[currentIdx];
      };
      holder.appendChild(img);
    } else {
      holder.textContent = labels[currentIdx];
    }

    card.appendChild(holder);
    row.appendChild(card);
    photoIdx++;
  }
  photosContainer.appendChild(row);
});