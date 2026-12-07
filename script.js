const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];

$('#beginBtn').addEventListener('click', () => {
  $('#letter').scrollIntoView({ behavior: 'smooth' });
  setTimeout(() => $('#envelope').focus(), 550);
});

$('#envelope').addEventListener('click', () => {
  $('#envelope').classList.add('open');
  $('#letterCard').classList.add('show');
  $('#letterCard').setAttribute('aria-hidden', 'false');
});
$('#closeLetter').addEventListener('click', () => {
  $('#letterCard').classList.remove('show');
  $('#letterCard').setAttribute('aria-hidden', 'true');
  $('#envelope').classList.remove('open');
});

$$('.candle').forEach((candle) => {
  candle.addEventListener('click', () => {
    candle.classList.add('blown');
    const remaining = $$('.candle:not(.blown)').length;
    $('#wishMessage').textContent = remaining
      ? `A little more magic… ${remaining} candle${remaining === 1 ? '' : 's'} to go!`
      : 'Wish made! May all your dreams find their way to you. ♡';
    if (!remaining) launchFireworks(100);
  });
});

$('#celebrateBtn').addEventListener('click', () => {
  $('#cake').scrollIntoView({ behavior: 'smooth' });
  launchFireworks(150);
  toast('Sending you the biggest birthday hug! ♡');
});
$('#fireworksBtn').addEventListener('click', () => {
  launchFireworks(220);
  toast('You deserve a sky full of magic. ✨');
});

$$('.reason-card-1').forEach((card) => {
  card.addEventListener('click', () => {
    card.classList.toggle('revealed');
    const hint = card.querySelector('small');
    hint.textContent = card.classList.contains('revealed')
      ? 'You care for me in ways that sometimes even words cannot explain. Your concern, your little efforts, and the way you look after me make me feel safe, loved, and protected. Its the little things you do that mean the most to me. ♡. '
      : card.dataset.original;
  });
  card.dataset.original = card.querySelector('small').textContent;
});
$$('.reason-card-2').forEach((card) => {
  card.addEventListener('click', () => {
    card.classList.toggle('revealed');
    const hint = card.querySelector('small');
    hint.textContent = card.classList.contains('revealed')
      ? 'You have this beautiful way of making me feel important and different from everyone else. Your attention, your efforts, and the way you treat me make me feel like I hold a special place in your heart. You make ordinary moments feel extraordinary.♡. '
      : card.dataset.original;
  });
  card.dataset.original = card.querySelector('small').textContent;
});
$$('.reason-card-3').forEach((card) => {
  card.addEventListener('click', () => {
    card.classList.toggle('revealed');
    const hint = card.querySelector('small');
    hint.textContent = card.classList.contains('revealed')
      ? 'Your kindness is one of the things I admire the most about you. The way you understand, help, respect, and treat people says so much about the person you are. Your good heart is one of the many reasons I feel lucky to have you in my life. ♡. '
      : card.dataset.original;
  });
  card.dataset.original = card.querySelector('small').textContent;
});
$$('.reason-card-4').forEach((card) => {
  card.addEventListener('click', () => {
    card.classList.toggle('revealed');
    const hint = card.querySelector('small');
    hint.textContent = card.classList.contains('revealed')
      ? 'Yes, even your anger is one of the reasons you are special to me! Because behind that anger, I see how closely you observe me. You notice even the smallest changes in my behaviour, and when I do something wrong, you get upset and make me realise how even a little change in my actions can hurt you. It shows me how deeply you notice me and how much our little things matter to you. And honestly, even your little scoldings have a special place in my heart. ♡. '
      : card.dataset.original;
  });
  card.dataset.original = card.querySelector('small').textContent;
});

$$('.photo-slot input').forEach((input) => {
  input.addEventListener('change', (event) => {
    const file = event.target.files && event.target.files[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) return toast('Please choose an image file.');
    const slot = input.closest('.photo-slot');
    const img = slot.querySelector('img');
    img.src = URL.createObjectURL(file);
    img.hidden = false;
    slot.classList.add('has-image');
  });
});

let audioContext = null, oscillator = null, gain = null, musicOn = false;
$('#musicToggle').addEventListener('click', async () => {
  try {
    if (!audioContext) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return toast('Ambient sound is not supported in this browser.');
      audioContext = new AudioCtx();
      oscillator = audioContext.createOscillator();
      gain = audioContext.createGain();
      oscillator.type = 'sine';
      oscillator.frequency.value = 220;
      gain.gain.value = 0;
      oscillator.connect(gain).connect(audioContext.destination);
      oscillator.start();
    }
    if (audioContext.state === 'suspended') await audioContext.resume();
    musicOn = !musicOn;
    gain.gain.setTargetAtTime(musicOn ? 0.018 : 0, audioContext.currentTime, 0.15);
    $('#musicToggle span').textContent = musicOn ? 'Music on' : 'Music off';
  } catch {
    toast('Could not start sound. Please try again.');
  }
});

function toast(message) {
  const el = $('#toast');
  el.textContent = message;
  el.classList.add('show');
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => el.classList.remove('show'), 2600);
}

// Lightweight canvas fireworks; no external animation library required.
const canvas = $('#fireworks');
const ctx = canvas.getContext('2d');
let particles = [], animationFrame = null;
function resizeCanvas() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = innerWidth * dpr;
  canvas.height = innerHeight * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

function burst(x, y) {
  const colors = ['#ffd1df', '#f3a9c4', '#f8d9ad', '#ffffff', '#c7a6e8'];
  for (let i = 0; i < 65; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = 1.2 + Math.random() * 4.2;
    particles.push({
      x, y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed,
      life: 1, decay: .009 + Math.random() * .012,
      size: 1.5 + Math.random() * 2.2,
      color: colors[Math.floor(Math.random() * colors.length)]
    });
  }
}
function launchFireworks(count = 120) {
  const bursts = Math.max(2, Math.floor(count / 45));
  for (let i = 0; i < bursts; i++) {
    setTimeout(() => burst(innerWidth * (.18 + Math.random() * .64), innerHeight * (.18 + Math.random() * .48)), i * 230);
  }
  if (!animationFrame) animateFireworks();
}
function animateFireworks() {
  ctx.clearRect(0, 0, innerWidth, innerHeight);
  particles = particles.filter(p => p.life > 0);
  particles.forEach(p => {
    p.x += p.vx; p.y += p.vy; p.vy += .025; p.vx *= .992; p.life -= p.decay;
    ctx.globalAlpha = Math.max(0, p.life);
    ctx.fillStyle = p.color;
    ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2); ctx.fill();
  });
  ctx.globalAlpha = 1;
  if (particles.length) animationFrame = requestAnimationFrame(animateFireworks);
  else { cancelAnimationFrame(animationFrame); animationFrame = null; ctx.clearRect(0, 0, innerWidth, innerHeight); }
}

// Gentle entrance reveal as sections enter the viewport.
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in-view');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
$$('.section-heading, .reason-card, .photo-slot').forEach(el => observer.observe(el));
