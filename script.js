const pages = [...document.querySelectorAll('.page')];
const dotsWrap = document.getElementById('pageDots');
const navPrev = document.getElementById('navPrev');
const navNext = document.getElementById('navNext');
const startBtn = document.getElementById('start');
const loading = document.getElementById('loading');
const music = document.getElementById('music');
const musicBtn = document.getElementById('musicBtn');
const loveBtn = document.getElementById('love');
const petals = document.getElementById('petals');
const letterPetals = document.getElementById('letterPetals');
const fallingLayer = document.getElementById('fallingLayer');
const lightbox = document.getElementById('lightbox');
const lightboxBackdrop = document.getElementById('lightboxBackdrop');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxCaption = document.getElementById('lightboxCaption');
const lightboxPrev = document.getElementById('lightboxPrev');
const lightboxNext = document.getElementById('lightboxNext');
const lightboxClose = document.getElementById('lightboxClose');
const cDay = document.getElementById('cDay');
const cHour = document.getElementById('cHour');
const cMin = document.getElementById('cMin');
const cSec = document.getElementById('cSec');
const birthdayYear = document.getElementById('birthdayYear');
const countdownText = document.getElementById('countdownText');
const polaroidGrid = document.getElementById('polaroidGrid');

// Ganti masing-masing nama di bawah ini sesuai kebutuhan (boleh beda-beda)
const namaHero = 'JULITA SINTIA SARI';   // nama di halaman depan
const namaSurat = 'jelitaaaaa';  // nama di halaman surat
const namaAkhir = 'jujulitaaaa';  // nama di halaman terakhir

document.getElementById('nama').textContent = namaHero;
document.getElementById('nama2').textContent = namaSurat;
document.getElementById('nama3').textContent = namaAkhir;

// ---- Caption singkat & menarik untuk tiap foto (ganti sesuai kebutuhan) ----
const captions = [
  'Senyum Terbaik', 'Momen Manis', 'Hari Ceria', 'Kenangan Indah', 'Tawa Bahagia',
  'Sahabat Sejati', 'Cerita Kita', 'Vibes Positif', 'Selalu Bersinar', 'Hari Bahagia',
  'Mood Booster', 'Bestie Goals', 'Penuh Cinta', 'Story Time', 'Hangat & Ceria',
  'Soulmate Mode', 'Detik Berharga', 'Always Smiling', 'Kisah Hangat', 'Bahagia Selalu',
  'Sweet Memory', 'Tetap Bersinar', 'Hari Spesial', 'Kisah Manis', 'Penuh Tawa',
  'Cerita Seru', 'Momen Emas', 'Selalu Ceria', 'Hati Bahagia', 'Kenangan Berkesan'
];

// Dekorasi sudut polaroid: kombinasi selotip + ikon kecil
const tapeColors = ['#D8B7DD', '#D9C28B', '#697D58', '#E8A0B0', '#B3D9F0'];
const cornerIcons = ['✨','🌸','♡','✦','🌷','⭐','💫','🎀'];

function buildPolaroidGrid() {
  for (let i = 1; i <= 62; i++) {
    const wrap = document.createElement('div');
    wrap.className = 'polaroid';

    const tape = document.createElement('div');
    tape.className = 'polaroid-tape';
    tape.style.background = tapeColors[i % tapeColors.length];
    wrap.appendChild(tape);

    const corner = document.createElement('div');
    corner.className = 'polaroid-corner';
    corner.textContent = cornerIcons[i % cornerIcons.length];
    wrap.appendChild(corner);

    const photo = document.createElement('div');
    photo.className = 'polaroid-photo';
    const img = document.createElement('img');
    img.src = `foto${i}.jpg`;
    img.alt = `Foto ${i}`;
    img.loading = 'lazy';
    photo.appendChild(img);
    wrap.appendChild(photo);

    const label = document.createElement('div');
    label.className = 'polaroid-label';
    label.textContent = captions[(i - 1) % captions.length];
    wrap.appendChild(label);

    polaroidGrid.appendChild(wrap);
  }
}
buildPolaroidGrid();

let currentPage = 0;

function createDots() {
  pages.forEach((_, i) => {
    const d = document.createElement('div');
    d.className = 'dot' + (i === 0 ? ' active' : '');
    d.addEventListener('click', () => goToPage(i));
    dotsWrap.appendChild(d);
  });
}
function updateDots() {
  [...dotsWrap.children].forEach((d, i) => d.classList.toggle('active', i === currentPage));
}
function showPage(index) {
  pages.forEach((p, i) => {
    p.classList.toggle('active', i === index);
    p.classList.toggle('exit-up', i < index);
  });
  navPrev.disabled = index === 0;
  navNext.disabled = index === pages.length - 1;
  currentPage = index;
  updateDots();
}
function goToPage(index) {
  if (index < 0 || index >= pages.length) return;
  showPage(index);
}
navPrev.addEventListener('click', () => goToPage(currentPage - 1));
navNext.addEventListener('click', () => goToPage(currentPage + 1));
startBtn.addEventListener('click', () => goToPage(1));

window.addEventListener('wheel', (e) => {
  if (Math.abs(e.deltaY) < 40) return;
  if (e.deltaY > 0) goToPage(currentPage + 1);
  else goToPage(currentPage - 1);
}, { passive: true });

window.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowRight') goToPage(currentPage + 1);
  if (e.key === 'ArrowLeft') goToPage(currentPage - 1);
});

setTimeout(() => loading.classList.add('gone'), 1400);

function createFalling(container, count, items, cls, durationRange = [6, 14]) {
  for (let i = 0; i < count; i++) {
    const p = document.createElement('div');
    p.className = cls;
    p.textContent = items[Math.floor(Math.random() * items.length)];
    p.style.left = Math.random() * 100 + 'vw';
    p.style.animationDuration = (durationRange[0] + Math.random() * (durationRange[1] - durationRange[0])) + 's';
    p.style.animationDelay = (-Math.random() * 10) + 's';
    p.style.fontSize = (12 + Math.random() * 16) + 'px';
    p.style.opacity = (0.3 + Math.random() * 0.6).toFixed(2);
    container.appendChild(p);
  }
}
createFalling(petals, 22, ['❀', '✿', '🌸'], 'petal');
createFalling(letterPetals, 18, ['✦', '♡', '❀'], 'letter-petal');
createFalling(fallingLayer, 26, ['✨', '♡', '✦', '❀', '🌷'], 'falling-item');

musicBtn.addEventListener('click', async () => {
  if (music.paused) {
    try {
      await music.play();
      musicBtn.classList.add('playing');
    } catch (e) {}
  } else {
    music.pause();
    musicBtn.classList.remove('playing');
  }
});
music.addEventListener('ended', () => musicBtn.classList.remove('playing'));

loveBtn.addEventListener('click', () => {
  for (let i = 0; i < 18; i++) {
    setTimeout(() => {
      const el = document.createElement('div');
      el.textContent = ['❤️', '✨', '🎉', '🌷', '💖'][Math.floor(Math.random() * 5)];
      el.style.position = 'fixed';
      el.style.left = Math.random() * 100 + 'vw';
      el.style.top = '110vh';
      el.style.fontSize = (18 + Math.random() * 18) + 'px';
      el.style.zIndex = 9999;
      el.style.pointerEvents = 'none';
      el.style.transition = 'transform 3s linear, opacity 3s linear';
      document.body.appendChild(el);
      requestAnimationFrame(() => {
        el.style.transform = `translateY(-125vh) rotate(${Math.random() * 360}deg)`;
        el.style.opacity = '0';
      });
      setTimeout(() => el.remove(), 3200);
    }, i * 120);
  }
});

const items = [...document.querySelectorAll('.polaroid')];
const imageData = items.map((el, i) => ({
  src: el.querySelector('img').src,
  caption: el.querySelector('.polaroid-label')?.textContent || `Foto ${i + 1}`
}));
let currentImageIndex = 0;

function openLightbox(index) {
  currentImageIndex = index;
  lightboxImg.src = imageData[index].src;
  lightboxCaption.textContent = imageData[index].caption;
  lightbox.classList.add('open');
}
function closeLightbox() { lightbox.classList.remove('open'); }
function showPrev() {
  currentImageIndex = (currentImageIndex - 1 + imageData.length) % imageData.length;
  openLightbox(currentImageIndex);
}
function showNext() {
  currentImageIndex = (currentImageIndex + 1) % imageData.length;
  openLightbox(currentImageIndex);
}
items.forEach((el, i) => el.addEventListener('click', () => openLightbox(i)));
lightboxBackdrop.addEventListener('click', closeLightbox);
lightboxClose.addEventListener('click', closeLightbox);
lightboxPrev.addEventListener('click', showPrev);
lightboxNext.addEventListener('click', showNext);

window.addEventListener('keydown', (e) => {
  if (!lightbox.classList.contains('open')) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowLeft') showPrev();
  if (e.key === 'ArrowRight') showNext();
});

// ---------------- Gift Box: Slideshow + Quiz ----------------
const giftBox = document.getElementById('giftBox');
const giftModal = document.getElementById('giftModal');
const giftModalBackdrop = document.getElementById('giftModalBackdrop');
const giftModalClose = document.getElementById('giftModalClose');
const stageSlideshow = document.getElementById('stageSlideshow');
const stageQuiz = document.getElementById('stageQuiz');
const stageReveal = document.getElementById('stageReveal');
const giftSlideImg = document.getElementById('giftSlideImg');
const giftSlideCaption = document.getElementById('giftSlideCaption');
const giftSlideDots = document.getElementById('giftSlideDots');
const toQuizBtn = document.getElementById('toQuizBtn');
const quizProgress = document.getElementById('quizProgress');
const quizQuestion = document.getElementById('quizQuestion');
const quizOptions = document.getElementById('quizOptions');
const quizFeedback = document.getElementById('quizFeedback');
const revealText = document.getElementById('revealText');
const closeRevealBtn = document.getElementById('closeRevealBtn');

let slideInterval = null;
let slideIndex = 0;
const slideCount = Math.min(imageData.length, 10);

function renderSlideDots() {
  giftSlideDots.innerHTML = '';
  for (let i = 0; i < slideCount; i++) {
    const d = document.createElement('span');
    d.className = 'gift-dot' + (i === slideIndex ? ' active' : '');
    giftSlideDots.appendChild(d);
  }
}
function showSlide(i) {
  if (!imageData.length) return;
  slideIndex = i % slideCount;
  giftSlideImg.src = imageData[slideIndex].src;
  giftSlideCaption.textContent = imageData[slideIndex].caption;
  renderSlideDots();
}
function startSlideshow() {
  showSlide(0);
  clearInterval(slideInterval);
  slideInterval = setInterval(() => showSlide(slideIndex + 1), 1800);
}
function stopSlideshow() { clearInterval(slideInterval); }

// Pertanyaan teka-teki (silakan sesuaikan jawabannya)
const quizQuestions = [
  {
    q: 'Tanggal berapa hari spesial ini? 🎂',
    options: ['1 Juli', '2 Juli', '12 Juli', '20 Juli'],
    answer: '2 Juli'
  },
  {
    q: 'Apa yang paling cocok menggambarkan hari ini? 🌸',
    options: ['Hari Biasa', 'Hari Bahagia', 'Hari Sedih', 'Hari Sibuk'],
    answer: 'Hari Bahagia'
  },
  {
    q: 'Hadiah terbaik hari ini adalah... 🎁',
    options: ['Uang', 'Kado Mahal', 'Doa & Cinta Tulus', 'Kue Saja'],
    answer: 'Doa & Cinta Tulus'
  }
];
let quizIndex = 0;
let quizScore = 0;

function renderQuiz() {
  if (quizIndex >= quizQuestions.length) {
    showReveal();
    return;
  }
  const current = quizQuestions[quizIndex];
  quizProgress.textContent = `Pertanyaan ${quizIndex + 1} dari ${quizQuestions.length}`;
  quizQuestion.textContent = current.q;
  quizFeedback.textContent = '';
  quizFeedback.className = 'quiz-feedback';
  quizOptions.innerHTML = '';
  current.options.forEach((opt) => {
    const btn = document.createElement('button');
    btn.className = 'quiz-option';
    btn.textContent = opt;
    btn.addEventListener('click', () => handleAnswer(opt, current.answer, btn));
    quizOptions.appendChild(btn);
  });
}
function handleAnswer(selected, correct, btnEl) {
  const allBtns = [...quizOptions.querySelectorAll('.quiz-option')];
  allBtns.forEach((b) => (b.disabled = true));
  if (selected === correct) {
    btnEl.classList.add('correct');
    quizFeedback.textContent = 'Betul! Lanjut yuk ✨';
    quizFeedback.className = 'quiz-feedback ok';
    quizScore++;
  } else {
    btnEl.classList.add('wrong');
    allBtns.forEach((b) => { if (b.textContent === correct) b.classList.add('correct'); });
    quizFeedback.textContent = 'Belum tepat, tapi gapapa~';
    quizFeedback.className = 'quiz-feedback no';
  }
  setTimeout(() => {
    quizIndex++;
    renderQuiz();
  }, 1100);
}
function showReveal() {
  stageQuiz.style.display = 'none';
  stageReveal.style.display = 'block';
  revealText.textContent = `Skor teka-tekimu: ${quizScore} dari ${quizQuestions.length}. Apapun hasilnya, hari ini tetap tentang merayakan kamu — semoga selalu bahagia dan dikelilingi orang-orang baik. 🎉💖`;
  for (let i = 0; i < 14; i++) {
    setTimeout(() => {
      const el = document.createElement('div');
      el.textContent = ['🎊', '✨', '🎉', '💖'][Math.floor(Math.random() * 4)];
      el.style.position = 'fixed';
      el.style.left = Math.random() * 100 + 'vw';
      el.style.top = '-5vh';
      el.style.fontSize = (16 + Math.random() * 16) + 'px';
      el.style.zIndex = 10001;
      el.style.pointerEvents = 'none';
      el.style.transition = 'transform 2.6s linear, opacity 2.6s linear';
      document.body.appendChild(el);
      requestAnimationFrame(() => {
        el.style.transform = `translateY(105vh) rotate(${Math.random() * 360}deg)`;
        el.style.opacity = '0';
      });
      setTimeout(() => el.remove(), 2800);
    }, i * 90);
  }
}

function openGiftModal() {
  giftModal.classList.add('open');
  stageSlideshow.style.display = 'block';
  stageQuiz.style.display = 'none';
  stageReveal.style.display = 'none';
  quizIndex = 0;
  quizScore = 0;
  startSlideshow();
}
function closeGiftModal() {
  giftModal.classList.remove('open');
  stopSlideshow();
}

giftBox?.addEventListener('click', () => {
  giftBox.classList.add('opened');
  setTimeout(() => { openGiftModal(); }, 350);
});
giftModalBackdrop.addEventListener('click', closeGiftModal);
giftModalClose.addEventListener('click', closeGiftModal);
toQuizBtn.addEventListener('click', () => {
  stopSlideshow();
  stageSlideshow.style.display = 'none';
  stageQuiz.style.display = 'block';
  renderQuiz();
});
closeRevealBtn.addEventListener('click', () => {
  closeGiftModal();
  giftBox.classList.remove('opened');
});

function nextBirthday2July() {
  const now = new Date();
  let year = now.getFullYear();
  let target = new Date(year, 6, 2, 0, 0, 0);
  if (now > target) target = new Date(year + 1, 6, 2, 0, 0, 0);
  return target;
}

function updateCountdown() {
  const target = nextBirthday2July();
  birthdayYear.textContent = target.getFullYear();
  countdownText.textContent = `Menuju 2 Juli ${target.getFullYear()} 🎉`;
  const diff = target - new Date();
  const day = 1000 * 60 * 60 * 24;
  const hour = 1000 * 60 * 60;
  const minute = 1000 * 60;
  const d = Math.floor(diff / day);
  const h = Math.floor((diff % day) / hour);
  const m = Math.floor((diff % hour) / minute);
  const s = Math.floor((diff % minute) / 1000);
  cDay.textContent = String(Math.max(d, 0)).padStart(2, '0');
  cHour.textContent = String(Math.max(h, 0)).padStart(2, '0');
  cMin.textContent = String(Math.max(m, 0)).padStart(2, '0');
  cSec.textContent = String(Math.max(s, 0)).padStart(2, '0');
}
updateCountdown();
setInterval(updateCountdown, 1000);
createDots();
showPage(0);
