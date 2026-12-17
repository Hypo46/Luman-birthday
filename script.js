(() => {
  const $ = s => document.querySelector(s);
  const $$ = s => [...document.querySelectorAll(s)];

  /* ---------- Confetti ---------- */
  const cv = $('#fx'), cx = cv.getContext('2d');
  let bits = [], running = false;
  const fit = () => { cv.width = innerWidth; cv.height = innerHeight; };
  fit(); addEventListener('resize', fit);
  const colors = ['#9b5cff', '#3ea0ff', '#ff3b5c', '#ffc857', '#ffffff'];
  function confetti(n = 160, x = innerWidth / 2, y = innerHeight / 2) {
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2, s = 4 + Math.random() * 9;
      bits.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 4, w: 6 + Math.random() * 6, h: 4 + Math.random() * 5, r: Math.random() * 6, vr: (Math.random() - .5) * .4, c: colors[i % 5], life: 140 + Math.random() * 60 });
    }
    if (!running) { running = true; loop(); }
  }
  function loop() {
    cx.clearRect(0, 0, cv.width, cv.height);
    bits = bits.filter(p => p.life-- > 0 && p.y < cv.height + 20);
    for (const p of bits) {
      p.vy += .22; p.vx *= .99; p.x += p.vx; p.y += p.vy; p.r += p.vr;
      cx.save(); cx.translate(p.x, p.y); cx.rotate(p.r); cx.fillStyle = p.c;
      cx.globalAlpha = Math.min(1, p.life / 40); cx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); cx.restore();
    }
    bits.length ? requestAnimationFrame(loop) : (running = false, cx.clearRect(0, 0, cv.width, cv.height));
  }

  /* ---------- Floating hearts & gaming icons ---------- */
  const icons = ['❤️', '💜', '💙', '🎮', '🕹️', '👾', '✨', '🎧'];
  let heartTimer;
  function hearts() {
    heartTimer = setInterval(() => {
      if (document.hidden) return;
      const h = document.createElement('span');
      h.className = 'h'; h.textContent = icons[Math.random() * icons.length | 0];
      h.style.left = Math.random() * 100 + '%';
      h.style.fontSize = 16 + Math.random() * 22 + 'px';
      h.style.animationDuration = 7 + Math.random() * 6 + 's';
      $('#hearts').appendChild(h);
      setTimeout(() => h.remove(), 14000);
    }, 650);
  }

  /* ---------- Memory cards ---------- */
  const mem = [
    ['🎮', 'Gaming', 'Endless gaming sessions. Zero sleep, maximum noise.'],
    ['📺', 'Streaming', 'Sharing our streaming interests, one more episode at a time.'],
    ['🎵', 'Music', 'Our shared love for music and the playlists that never end.'],
    ['🎬', 'Movies', 'Discussing, judging and enjoying movies together.'],
    ['🍗', 'Food', 'All those delicious meals and food memories.'],
    ['😂', 'Bakchodi', 'Unlimited nonsense, laughter and unforgettable conversations.'],
    ['🏫', 'College Life', 'Memories that made college special.']
  ];
  $('#cards').innerHTML = mem.map(m => `<div class="card rv" tabindex="0"><div><div class="f"><span>${m[0]}</span><b>${m[1]}</b></div><div class="k">${m[2]}</div></div></div>`).join('');
  $$('.card').forEach(c => {
    const t = () => c.classList.toggle('flip');
    c.onclick = t; c.onkeydown = e => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), t());
  });

  /* ---------- Reveal on scroll ---------- */
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { threshold: .15 });
  const observe = () => $$('.rv').forEach(el => io.observe(el));

  /* ---------- Music (synthesised Happy Birthday, no audio file needed) ---------- */
  const tune = [[392,.75],[392,.25],[440,1],[392,1],[523,1],[494,2],[392,.75],[392,.25],[440,1],[392,1],[587,1],[523,2],[392,.75],[392,.25],[784,1],[659,1],[523,1],[494,1],[440,2],[698,.75],[698,.25],[659,1],[523,1],[587,1],[523,2]];
  let ac, playing = false, token = 0;
  const mbtn = $('#music');
  function note(f, d) {
    const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime;
    o.type = 'triangle'; o.frequency.value = f;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.12, t + .03); g.gain.exponentialRampToValueAtTime(.001, t + d);
    o.connect(g); g.connect(ac.destination); o.start(t); o.stop(t + d + .05);
  }
  function play() {
    ac = ac || new (window.AudioContext || window.webkitAudioContext)();
    ac.resume(); playing = true; const my = ++token;
    mbtn.textContent = '🎵'; mbtn.classList.add('on');
    (function step(i) {
      if (!playing || my !== token) return;
      if (i >= tune.length) return setTimeout(() => step(0), 1500);
      const d = tune[i][1] * .5;
      note(tune[i][0], d * .95);
      setTimeout(() => step(i + 1), d * 1000);
    })(0);
  }
  function pause() { playing = false; token++; mbtn.textContent = '🔇'; mbtn.classList.remove('on'); }
  mbtn.onclick = () => playing ? pause() : play();

  /* ---------- Open surprise ---------- */
  $('#open').onclick = () => {
    $('#welcome').classList.add('out');
    setTimeout(() => $('#welcome').hidden = true, 900);
    $('#app').hidden = false; mbtn.hidden = false;
    scrollTo(0, 0); observe(); hearts();
    confetti(220); setTimeout(() => confetti(120, innerWidth * .2, innerHeight * .4), 500);
    setTimeout(() => confetti(120, innerWidth * .8, innerHeight * .4), 800);
    try { play(); } catch (e) { /* music stays off if blocked */ }
  };

  /* ---------- Cake ---------- */
  let blown = false;
  $('#blow').onclick = () => {
    if (blown) return;
    blown = true;
    $$('.candles b').forEach((f, i) => setTimeout(() => f.classList.add('out'), i * 260));
    setTimeout(() => {
      confetti(260);
      $('#wish').textContent = 'Wish locked in. It\'s going to come true, brother. 🎉';
      $('#blow').textContent = 'Wish Made ✨';
    }, 1500);
  };

  /* ---------- Final surprise ---------- */
  $('#more').onclick = () => { $('#final').hidden = false; confetti(300); setTimeout(() => confetti(200), 600); };
  $('#close-final').onclick = () => { $('#final').hidden = true; };

  /* ---------- Memory Lane slider ---------- */
  const S = [
    ['college', 'Where It All Began', 'Our college. Where strangers turned into friends, and friends turned into brothers.', '🏫', 'contain'],
    ['portrait-1', 'Aura Mode: ON', 'The face behind every late-night game, every stream and every bakchodi session.', '😎'],
    ['portrait-2', 'Kurta Vibes', 'Dressed up and aura maxed out. Main character energy, no cap.', '👑'],
    ['sandwich', 'The Eat Club Sandwich', 'The first time you fed me. I still remember it like it was yesterday.', '🥪'],
    ['biryani', 'The Biryani Memory', 'The second time you treated me. Some meals are never just food.', '🍗'],
    ['steam', 'The Steam Tools Era', 'You brought Steam tools into my life and taught me to love games.', '🎮'],
    ['portrait-3', 'Calm Under the Bamboo', 'Peaceful shot, easy smile. Pure good vibes, just like you.', '🌿'],
    ['poster-1', 'The Aura Poster', 'Gaming, streaming, music, movies, food, bakchodi. The whole checklist on one poster.', '🎮', 'contain'],
    ['poster-2', 'The Brotherhood Poster', 'From gaming and streaming to endless bakchodi: thank you for being my brother.', '🫂', 'contain']
  ];
  const sl = $('#slide'), dots = $('#dots'), done = new Set(); let k = 0;
  dots.innerHTML = S.map((_, i) => `<button aria-label="Memory ${i + 1}"></button>`).join('');
  [...dots.children].forEach((b, i) => b.onclick = () => go(i));
  function draw() {
    const [n, t, m, e, fit] = S[k], u = done.has(k);
    sl.innerHTML = `<div class="frame ${u ? '' : 'locked'} ${fit || ''}" id="frame"><img src="assets/img/${n}.jpg" alt="${t}" onerror="this.parentNode.classList.add('miss')"><div class="emo">${e}</div><div class="lock"><span>🔒</span><small>TAP TO UNLOCK</small></div></div><div class="mem ${u ? '' : 'locked'}"><small>MEMORY ${k + 1}/${S.length}</small><h3>${t}</h3><p>${m}</p><button class="btn ghost" id="zoom">🔍 View big</button></div>`;
    const fr = $('#frame');
    fr.onclick = () => done.has(k) ? 0 : unlock(fr);
    $('#zoom').onclick = () => {
      if (!done.has(k)) return unlock(fr);
      if (fr.classList.contains('miss')) return;
      lb.querySelector('img').src = `assets/img/${n}.jpg`; lb.hidden = false;
    };
    [...dots.children].forEach((b, i) => { b.className = (i === k ? 'on ' : '') + (done.has(i) ? 'done' : ''); });
    $('#xpbar').style.width = done.size / S.length * 100 + '%';
    $('#xptxt').textContent = `${done.size}/${S.length} memories unlocked`;
  }
  function unlock(fr) {
    done.add(k);
    const r = fr.getBoundingClientRect();
    confetti(110, r.left + r.width / 2, r.top + r.height / 2);
    draw();
    if (done.size === S.length) { $('#ach').hidden = false; setTimeout(() => confetti(300), 400); }
  }
  function go(i) { k = (i + S.length) % S.length; draw(); }
  $('#sprev').onclick = () => go(k - 1);
  $('#snext').onclick = () => go(k + 1);
  let x0 = null; const sw = $('#slider');
  sw.addEventListener('touchstart', e => x0 = e.touches[0].clientX, { passive: true });
  sw.addEventListener('touchend', e => { if (x0 === null) return; const d = e.changedTouches[0].clientX - x0; x0 = null; if (Math.abs(d) > 50) go(k + (d < 0 ? 1 : -1)); });
  draw();

  /* ---------- Lightbox ---------- */
  const lb = $('#lb');
  lb.querySelector('.x').onclick = () => lb.hidden = true;
  lb.onclick = e => { if (e.target === lb) lb.hidden = true; };
  addEventListener('keydown', e => {
    if (!lb.hidden) { if (e.key === 'Escape') lb.hidden = true; return; }
    if ($('#app').hidden || !$('#final').hidden) return;
    if (e.key === 'ArrowLeft') go(k - 1);
    if (e.key === 'ArrowRight') go(k + 1);
  });
})();
