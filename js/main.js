// Loader
document.body.classList.add('loading');
window.addEventListener('load', function () {
  setTimeout(function () {
    document.getElementById('loader').classList.add('done');
    document.body.classList.remove('loading');
    // reveal hero right away
    document.querySelectorAll('.hero .reveal').forEach(function (el, i) {
      setTimeout(function () { el.classList.add('in'); }, i * 120);
    });
  }, 1400);
});

// Nav background on scroll
var nav = document.querySelector('.nav');
window.addEventListener('scroll', function () {
  nav.classList.toggle('scrolled', window.scrollY > 40);
});

// Reveal elements as they scroll into view
var io = new IntersectionObserver(function (entries) {
  entries.forEach(function (e) {
    if (e.isIntersecting && !e.target.closest('.hero')) {
      e.target.classList.add('in');
      io.unobserve(e.target);
    }
  });
}, { threshold: 0.15 });
document.querySelectorAll('.reveal').forEach(function (el) { io.observe(el); });

// Count-up numbers
var counted = false;
var statsIo = new IntersectionObserver(function (entries) {
  if (!entries[0].isIntersecting || counted) return;
  counted = true;
  document.querySelectorAll('[data-count]').forEach(function (el) {
    var end = +el.dataset.count, suffix = el.dataset.suffix || '', start = null;
    function step(t) {
      if (!start) start = t;
      var p = Math.min((t - start) / 1400, 1);
      el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))) + suffix;
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  });
}, { threshold: 0.4 });
statsIo.observe(document.querySelector('.stats'));

document.getElementById('year').textContent = new Date().getFullYear();

// ---------- v2 extras ----------
var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Scroll progress bar
var bar = document.getElementById('progress');
window.addEventListener('scroll', function () {
  var h = document.documentElement.scrollHeight - innerHeight;
  bar.style.width = (h > 0 ? (scrollY / h) * 100 : 0) + '%';
}, { passive: true });

// Cursor spotlight
var spot = document.getElementById('spotlight');
window.addEventListener('pointermove', function (e) {
  spot.style.setProperty('--x', e.clientX + 'px');
  spot.style.setProperty('--y', e.clientY + 'px');
}, { passive: true });

// Typewriter roles
(function () {
  var words = ['backend services that scale.', 'full-stack tools people use.', 'AI systems that ship.', 'robots that move precisely.'];
  var el = document.getElementById('typed'), w = 0, i = 0, del = false;
  if (reduce) { el.textContent = words[0]; return; }
  (function tick() {
    var word = words[w];
    el.textContent = word.slice(0, i);
    if (!del && i === word.length) { del = true; return setTimeout(tick, 1600); }
    if (del && i === 0) { del = false; w = (w + 1) % words.length; }
    i += del ? -1 : 1;
    setTimeout(tick, del ? 30 : 60);
  })();
})();

// 3D tilt on project cards
if (!reduce && matchMedia('(hover: hover)').matches) {
  document.querySelectorAll('.project').forEach(function (card) {
    card.addEventListener('pointermove', function (e) {
      var r = card.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      card.classList.add('tilting');
      card.style.transform = 'perspective(1000px) rotateY(' + x * 6 + 'deg) rotateX(' + -y * 6 + 'deg) translateY(-4px)';
    });
    card.addEventListener('pointerleave', function () {
      card.classList.remove('tilting');
      card.style.transform = '';
    });
  });

  // Magnetic buttons
  document.querySelectorAll('.btn').forEach(function (b) {
    b.classList.add('magnetic');
    b.addEventListener('pointermove', function (e) {
      var r = b.getBoundingClientRect();
      b.style.transform = 'translate(' + (e.clientX - r.left - r.width / 2) * 0.2 + 'px,' + (e.clientY - r.top - r.height / 2) * 0.3 + 'px)';
    });
    b.addEventListener('pointerleave', function () { b.style.transform = ''; });
  });
}

// Toast helper
function toast(msg) {
  var t = document.createElement('div');
  t.className = 'toast'; t.textContent = msg; document.body.appendChild(t);
  requestAnimationFrame(function () { t.classList.add('show'); });
  setTimeout(function () { t.classList.remove('show'); setTimeout(function () { t.remove(); }, 300); }, 1800);
}

// Command palette
(function () {
  var pal = document.getElementById('palette'), input = document.getElementById('palette-input'), list = document.getElementById('palette-list');
  var cmds = [
    { t: 'Go to Experience', k: 'section', run: function () { go('#experience'); } },
    { t: 'Go to Selected work', k: 'section', run: function () { go('#work'); } },
    { t: 'Go to Skills', k: 'section', run: function () { go('#skills'); } },
    { t: 'Go to Impact', k: 'section', run: function () { go('#numbers'); } },
    { t: 'Copy email address', k: 'action', run: function () { navigator.clipboard && navigator.clipboard.writeText('punjabiz@mcmaster.ca'); toast('Email copied ✓'); } },
    { t: 'Send me an email', k: 'link', run: function () { location.href = 'mailto:punjabiz@mcmaster.ca'; } },
    { t: 'Open GitHub', k: 'link', run: function () { open('https://github.com/Zeel134', '_blank'); } },
    { t: 'Back to top', k: 'action', run: function () { go('#top'); } }
  ];
  var shown = cmds, sel = 0;
  function go(h) { document.querySelector(h).scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }); }
  function render() {
    list.innerHTML = '';
    shown.forEach(function (c, i) {
      var li = document.createElement('li');
      li.className = i === sel ? 'on' : '';
      li.innerHTML = '<span></span><small></small>';
      li.firstChild.textContent = c.t; li.lastChild.textContent = c.k;
      li.addEventListener('click', function () { pick(i); });
      list.appendChild(li);
    });
  }
  function openP() { pal.hidden = false; input.value = ''; shown = cmds; sel = 0; render(); input.focus(); }
  function closeP() { pal.hidden = true; }
  function pick(i) { var c = shown[i]; closeP(); if (c) c.run(); }
  input.addEventListener('input', function () {
    var q = input.value.toLowerCase();
    shown = cmds.filter(function (c) { return c.t.toLowerCase().indexOf(q) > -1; }); sel = 0; render();
  });
  document.addEventListener('keydown', function (e) {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); pal.hidden ? openP() : closeP(); return; }
    if (pal.hidden) return;
    if (e.key === 'Escape') closeP();
    else if (e.key === 'ArrowDown') { sel = Math.min(sel + 1, shown.length - 1); render(); e.preventDefault(); }
    else if (e.key === 'ArrowUp') { sel = Math.max(sel - 1, 0); render(); e.preventDefault(); }
    else if (e.key === 'Enter') pick(sel);
  });
  pal.addEventListener('click', function (e) { if (e.target === pal) closeP(); });
  document.getElementById('open-palette').addEventListener('click', openP);
})();
