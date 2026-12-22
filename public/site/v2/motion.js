/* Motion: the glass block that opens as you scroll, screens that tilt up into place, clips that play in view.
   The page is complete without this file; nothing here runs when the visitor asks for reduced motion. */
(function () {
  var root = document.documentElement;
  if (!root.classList.contains('motion')) return;

  // Left corner of each glass layer in every frame: x, y for storage, index, services, interface (0 to 1).
  // Exported from the Blender scene, so the labels stay attached to the glass.
  var TRACK = [[0.131,0.585,0.127,0.537,0.122,0.496,0.116,0.434],[0.132,0.583,0.127,0.535,0.123,0.494,0.116,0.432],[0.132,0.582,0.127,0.534,0.123,0.493,0.117,0.43],[0.132,0.581,0.128,0.533,0.123,0.492,0.117,0.428],[0.133,0.58,0.128,0.532,0.124,0.491,0.117,0.426],[0.133,0.579,0.128,0.531,0.124,0.49,0.118,0.422],[0.134,0.578,0.129,0.53,0.125,0.489,0.118,0.418],[0.134,0.578,0.13,0.53,0.126,0.489,0.118,0.414],[0.135,0.578,0.13,0.53,0.126,0.489,0.118,0.408],[0.135,0.578,0.131,0.53,0.127,0.488,0.118,0.402],[0.136,0.579,0.131,0.531,0.127,0.488,0.118,0.394],[0.137,0.58,0.132,0.532,0.128,0.487,0.118,0.386],[0.137,0.581,0.133,0.533,0.129,0.486,0.118,0.377],[0.138,0.583,0.134,0.535,0.129,0.485,0.117,0.367],[0.139,0.585,0.135,0.537,0.13,0.483,0.117,0.356],[0.14,0.587,0.136,0.539,0.13,0.481,0.117,0.345],[0.141,0.589,0.137,0.541,0.131,0.478,0.116,0.334],[0.142,0.592,0.137,0.543,0.131,0.475,0.116,0.322],[0.143,0.595,0.138,0.545,0.132,0.471,0.115,0.309],[0.144,0.599,0.139,0.547,0.132,0.467,0.115,0.297],[0.145,0.602,0.14,0.548,0.132,0.463,0.115,0.284],[0.146,0.606,0.141,0.55,0.133,0.458,0.114,0.272],[0.147,0.61,0.142,0.552,0.133,0.452,0.114,0.26],[0.148,0.614,0.143,0.553,0.133,0.447,0.114,0.248],[0.15,0.619,0.144,0.554,0.134,0.441,0.113,0.237],[0.151,0.623,0.145,0.555,0.134,0.435,0.113,0.226],[0.152,0.628,0.146,0.555,0.135,0.43,0.113,0.216],[0.154,0.632,0.147,0.556,0.135,0.424,0.113,0.207],[0.155,0.637,0.148,0.556,0.135,0.418,0.114,0.2],[0.157,0.641,0.149,0.556,0.136,0.413,0.114,0.193],[0.158,0.646,0.15,0.556,0.136,0.407,0.115,0.187],[0.16,0.65,0.151,0.555,0.137,0.402,0.115,0.182],[0.161,0.654,0.153,0.555,0.138,0.398,0.116,0.179],[0.163,0.658,0.154,0.554,0.138,0.393,0.117,0.177],[0.164,0.662,0.155,0.554,0.139,0.389,0.118,0.176],[0.166,0.666,0.156,0.553,0.14,0.386,0.119,0.176],[0.167,0.67,0.157,0.552,0.141,0.383,0.12,0.177],[0.169,0.673,0.158,0.551,0.141,0.381,0.121,0.179],[0.17,0.677,0.159,0.55,0.142,0.379,0.123,0.182],[0.172,0.68,0.16,0.549,0.144,0.378,0.124,0.185],[0.173,0.682,0.162,0.548,0.145,0.378,0.126,0.188],[0.175,0.685,0.163,0.547,0.146,0.378,0.128,0.192],[0.177,0.687,0.164,0.547,0.147,0.378,0.129,0.195],[0.178,0.689,0.165,0.546,0.148,0.379,0.131,0.198],[0.18,0.691,0.166,0.545,0.15,0.38,0.132,0.201],[0.181,0.692,0.168,0.545,0.151,0.381,0.134,0.203],[0.183,0.693,0.169,0.544,0.153,0.383,0.135,0.205],[0.184,0.694,0.17,0.544,0.154,0.384,0.137,0.206],[0.186,0.695,0.171,0.544,0.155,0.385,0.138,0.208],[0.187,0.695,0.173,0.543,0.157,0.385,0.14,0.208],[0.189,0.695,0.174,0.543,0.158,0.386,0.141,0.209],[0.19,0.695,0.175,0.543,0.16,0.386,0.142,0.209],[0.191,0.695,0.176,0.543,0.161,0.386,0.144,0.209],[0.193,0.694,0.178,0.542,0.162,0.385,0.145,0.209],[0.194,0.694,0.179,0.542,0.164,0.385,0.147,0.209],[0.195,0.693,0.18,0.541,0.165,0.384,0.148,0.208],[0.197,0.693,0.182,0.54,0.167,0.384,0.15,0.207],[0.198,0.692,0.183,0.54,0.168,0.383,0.151,0.207],[0.199,0.692,0.185,0.539,0.169,0.382,0.153,0.206],[0.201,0.691,0.186,0.539,0.171,0.382,0.154,0.206]];
  var LAST = TRACK.length - 1;
  var SHOW = [12, 38, 45, 52];              // frame at which each label appears
  var phone = matchMedia('(max-width: 860px)');
  var mouse = matchMedia('(hover: hover) and (pointer: fine)').matches;
  var stage = document.getElementById('stage'), canvas = stage.querySelector('canvas'), g = canvas.getContext('2d');
  var text = stage.querySelector('.hero-text'), labels = [].slice.call(stage.querySelectorAll('.layers li'));

  function clamp(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
  function ease(t) { return 1 - Math.pow(1 - t, 3); }

  /* ---- words ---- */
  function split(el, cls) {
    var words = el.textContent.trim().split(/\s+/), n = 0;
    el.textContent = '';
    words.forEach(function (w) {
      var o = document.createElement('span'); o.className = cls;
      if (cls === 'w') { var i = document.createElement('span'); i.textContent = w; i.style.setProperty('--n', n++); o.appendChild(i); }
      else o.textContent = w;
      el.append(o, ' ');
    });
    return [].slice.call(el.children);
  }
  var statement = document.querySelector('.statement'), said = split(statement, 's');

  var seen = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); seen.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -10% 0px' });

  /* ---- frames ---- */
  var small = phone.matches, step = small ? 2 : 1, dir = '/site/v2/block/' + (small ? 'm/' : '');
  var frames = [], drawn = -1, dirty = true;
  if (small) canvas.width = canvas.height = 720;
  function load(i, again) {
    var im = new Image();
    frames[i] = { im: im, ok: false };
    im.src = dir + ('00' + i).slice(-3) + '.webp';
    return im.decode().then(function () { frames[i].ok = true; dirty = true; }, function () {
      if (!again) return new Promise(function (r) { setTimeout(r, 800); }).then(function () { return load(i, true); });
    });
  }
  // Coarse pass first, so scrolling early still has something close to show.
  function loadAll() {
    var order = [];
    [16, 8, 4, 2, 1].forEach(function (s) {
      for (var i = 0; i <= LAST; i += s) { var k = Math.min(LAST, i - i % step); if (order.indexOf(k) < 0) order.push(k); }
    });
    var at = 0;
    function next() { if (at < order.length) { var i = order[at++]; (frames[i] ? Promise.resolve() : load(i)).then(next); } }
    for (var n = 0; n < 5; n++) next();
  }
  function draw(f) {
    var want = Math.round(f), best = -1;
    for (var d = 0; d <= LAST && best < 0; d++) {
      if (frames[want - d] && frames[want - d].ok) best = want - d;
      else if (frames[want + d] && frames[want + d].ok) best = want + d;
    }
    if (best < 0 || best === drawn) return;
    drawn = best;
    g.fillStyle = '#fff'; g.fillRect(0, 0, canvas.width, canvas.height);
    g.drawImage(frames[best].im, 0, 0, canvas.width, canvas.height);
  }

  /* ---- the same block, closing up again at the end of the page ---- */
  var contact = document.getElementById('contact'), closing = contact.querySelector('.closing'), cg = closing.getContext('2d');
  var ends = [], END = 50, endStep = small ? 4 : 2, endFrame = END, endDrawn = -1, endAsked = false;
  function loadEnd() {
    if (endAsked) return;
    endAsked = true;
    for (var i = 0; i <= END; i += endStep) (function (i) {
      var im = new Image(); im.src = '/site/v2/block/end/' + (small ? 'm/' : '') + ('00' + i).slice(-3) + '.webp';
      im.decode().then(function () { ends[i] = im; endDrawn = -1; dirty = true; wake(); }, function () {});
    })(i);
  }
  function drawEnd() {
    var want = Math.round(endFrame / endStep) * endStep, best = -1;
    for (var d = 0; d <= END && best < 0; d += endStep) { if (ends[want - d]) best = want - d; else if (ends[want + d]) best = want + d; }
    if (best < 0 || best === endDrawn) return;
    endDrawn = best; cg.clearRect(0, 0, 800, 800); cg.drawImage(ends[best], 0, 0, 800, 800);
  }

  /* ---- layout, measured only on resize ---- */
  var box = {}, cards = [], pile = document.getElementById('projects');
  function measure() {
    var y = window.scrollY;
    box = { h: innerHeight, w: innerWidth, s: canvas.offsetWidth, left: canvas.offsetLeft, top: canvas.offsetTop,
      stage: stage.offsetHeight - innerHeight, text: text.offsetTop + text.offsetHeight };
    // Pile the sheets up only if every one fits on the screen; otherwise they simply follow each other.
    pile.classList.add('piled');
    box.piled = cards.every(function (c) { return c.sheet.scrollHeight <= c.sheet.clientHeight + 1; });
    pile.classList.toggle('piled', box.piled);
    var top = pile.getBoundingClientRect().top + y, gap = parseFloat(getComputedStyle(pile).rowGap) || 0;
    cards.forEach(function (c, n) {
      c.h = c.el.offsetHeight;
      c.top = box.piled ? top + n * (c.h + gap) : c.el.getBoundingClientRect().top + y;
      c.pin = c.top - (box.piled ? parseFloat(getComputedStyle(c.el).top) : box.h * .3);
    });
    box.pileEnd = top + pile.offsetHeight;
    box.contact = contact.getBoundingClientRect().top + y; box.max = root.scrollHeight - box.h;
    dirty = true;
  }

  /* ---- project sheets ---- */
  var thrifty = navigator.connection && navigator.connection.saveData;
  function play(c, on) {
    var v = c.video;
    if (!v || c.on === on) return;
    c.on = on;
    if (!on) v.pause();
    else if (!v.held) { if (!v.src) v.src = v.dataset.src; v.play().catch(function () {}); }
  }
  function bind() {
    document.querySelectorAll('.rise').forEach(function (el) { if (!el.split) { el.split = true; split(el, 'w'); } });
    cards = [].map.call(pile.children, function (p) {
      if (p.card) return p.card;
      var c = p.card = { el: p, sheet: p.querySelector('.sheet'), screen: p.querySelector('.screen'), title: p.querySelector('h3'), now: 0, rx: 0, ry: 0, tx: 0, ty: 0 };
      var v = p.querySelector('video'), b = p.querySelector('.pause');
      if (v && !thrifty) {
        c.video = v; v.muted = true;
        v.addEventListener('playing', function () { v.classList.add('playing'); b.hidden = false; });
        b.addEventListener('click', function () {
          v.held = !v.held; b.classList.toggle('stopped', v.held);
          b.setAttribute('aria-label', b.getAttribute('aria-label').replace(/^\w+/, v.held ? 'Play' : 'Pause'));
          if (v.held) v.pause(); else v.play();
        });
      }
      if (mouse) {
        c.sheet.addEventListener('pointermove', function (e) {
          c.ty = (e.clientX / innerWidth - .5) * 9; c.tx = (.5 - e.clientY / innerHeight) * 7; wake();
        });
        c.sheet.addEventListener('pointerleave', function () { c.tx = c.ty = 0; wake(); });
      }
      // Tabbing to a link on a sheet that is covered, or still to come, brings that sheet to the front.
      p.addEventListener('focusin', function (e) {
        if (box.piled && e.target.matches(':focus-visible') && !c.front) setTimeout(function () { go(c.pin + 2); }, 0);
      });
      return c;
    });
    document.querySelectorAll('.rise:not(.in), .rows > li:not(.in)').forEach(function (el) { if (!el.closest('.project')) seen.observe(el); });
    measure();
  }

  /* ---- screenshot that follows the pointer over the project list ---- */
  var peek, peekAt = { x: 0, y: 0, tx: 0, ty: 0 }, more = document.getElementById('more-projects');
  if (mouse) {
    peek = document.createElement('div'); peek.className = 'peek'; peek.setAttribute('aria-hidden', 'true');
    peek.innerHTML = '<img alt="">'; document.body.appendChild(peek);
    more.addEventListener('pointermove', function (e) {
      var li = e.target.closest('li'), img = peek.firstChild;
      if (!li || !li.dataset.image) return;
      if (img.getAttribute('src') !== li.dataset.image) img.src = li.dataset.image;
      peekAt.tx = Math.min(innerWidth - 380, e.clientX + 28); peekAt.ty = Math.max(90, Math.min(innerHeight - 220, e.clientY - 230));
      if (!peek.classList.contains('on')) { peekAt.x = peekAt.tx; peekAt.y = peekAt.ty + 30; peek.classList.add('on'); }
      wake();
    });
    more.addEventListener('pointerleave', function () { peek.classList.remove('on'); });
    addEventListener('scroll', function () { peek.classList.remove('on'); }, { passive: true });
  }

  /* ---- one loop, asleep when nothing moves ---- */
  var frame = 0, intro = 0, introFrom = 0, px = 0, py = 0, mx = 0, my = 0, awake = false, last = 0;
  var portrait = document.querySelector('.portrait');
  if (mouse) stage.addEventListener('pointermove', function (e) { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; wake(); });

  // A little glide on the mouse wheel. Touch screens and trackpads on phones keep their own.
  var lenis = mouse && window.Lenis ? new window.Lenis({ lerp: .14, wheelMultiplier: 1.1 }) : null;
  function go(y) { if (lenis) lenis.scrollTo(y); else scrollTo({ top: y, behavior: 'smooth' }); wake(); }

  // Menu links: measure from where the page really is, then glide there.
  if (lenis) document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href^="#"]'), to = a && document.querySelector(a.getAttribute('href'));
    if (!to || e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault(); history.pushState(null, '', a.getAttribute('href'));
    to.tabIndex = -1; to.focus({ preventScroll: true });
    go(to.getBoundingClientRect().top + scrollY - parseFloat(getComputedStyle(root).scrollPaddingTop));
  });

  function tick(now) {
    var dt = Math.min(50, now - last || 16), k = 1 - Math.pow(.86, dt / 16.7), moving = false, y;
    if (lenis) { if (!last) lenis.time = now - 16; lenis.raf(now); if (lenis.isScrolling === 'smooth') moving = true; }
    y = scrollY; last = now;
    function near(a, b, eps) { var v = a + (b - a) * k; if (Math.abs(b - v) > eps) moving = true; else v = b; return v; }

    if (y < box.stage + box.h) {
      var p = clamp(y / box.stage), goal = LAST * clamp((p - .03) / .82);
      if (introFrom) {                                      // on arrival the block closes up
        intro = 26 * (1 - ease(clamp((now - introFrom) / 1500)));
        if (intro > .01) moving = true; else { introFrom = 0; intro = 0; }
      }
      frame = near(frame, goal, .02); if (lenis) frame = near(frame, goal, .02);
      px = near(px, mx, .001); py = near(py, my, .001);
      var f = Math.max(frame, intro); draw(f);
      var gone = clamp((frame - 1) / (phone.matches ? 4 : 9)), lift = 0;
      text.style.opacity = 1 - gone; text.style.transform = 'translateY(' + (-70 * gone) + 'px)';
      text.style.visibility = gone === 1 ? 'hidden' : '';
      if (phone.matches) lift = Math.max(box.h - box.top - .82 * box.s, box.text - box.top - .25 * box.s) * (1 - ease(clamp((frame - 3) / 15)));
      var bob = Math.sin(now / 1100) * 7 * (1 - gone);        // it floats until you scroll
      if (gone < 1) moving = true;
      canvas.style.transform = 'translate3d(' + (px * -18) + 'px,' + (py * -14 + lift + bob) + 'px,0)';
      var rule = box.h <= 800 || box.w <= 1300 ? 11 : 15;     // where the line sits inside a label
      var i = Math.min(LAST, Math.floor(frame)), j = Math.min(LAST, i + 1), u = frame - i, top = -1;
      labels.forEach(function (li, n) {
        var on = frame >= SHOW[n];
        if (on) top = n;
        li.classList.toggle('on', on);
        if (phone.matches) return;
        var x = TRACK[i][n * 2] * (1 - u) + TRACK[j][n * 2] * u, h = TRACK[i][n * 2 + 1] * (1 - u) + TRACK[j][n * 2 + 1] * u;
        li.style.setProperty('--to', (box.left + x * box.s + px * -18) + 'px');
        li.style.transform = 'translateY(' + (box.top + h * box.s + py * -14 - rule) + 'px)';
      });
      labels.forEach(function (li, n) { li.classList.toggle('now', n === top); });
    }

    if (cards.length && y > cards[0].top - box.h * 1.3 && y < box.pileEnd + 200) {
      var depth = 0, over = 0;
      for (var n = cards.length - 1; n >= 0; n--) {          // from the top sheet down, counting what lies on each
        var c = cards[n], cover = clamp((y - (c.top - box.h)) / (c.pin - c.top + box.h));
        c.now = near(c.now, ease(clamp((cover - .2) / .75)), .001); c.rx = near(c.rx, c.tx, .01); c.ry = near(c.ry, c.ty, .01);
        c.screen.style.setProperty('--in', c.now); c.screen.style.setProperty('--rx', c.rx); c.screen.style.setProperty('--ry', c.ry);
        if (box.piled) { c.sheet.style.setProperty('--depth', depth); c.sheet.style.setProperty('--shade', over); }
        if (cover > .34 && !c.shown) { c.shown = true; c.el.classList.add('here'); c.title.classList.add('in'); }
        c.front = cover > .98 && over < .1;
        play(c, cover > .55 && (box.piled ? over < .7 && y < box.pileEnd - box.h * .3 : y < c.top + c.h * .7));
        depth += cover; over = cover;
      }
    } else cards.forEach(function (c) { play(c, false); });

    var r = statement.getBoundingClientRect();
    if (r.top < box.h && r.bottom > -200) {
      var t = clamp((box.h * .88 - r.top) / (box.h * .22 + r.height)) * said.length;
      said.forEach(function (s, n) { s.style.opacity = .22 + .78 * clamp(t - n); });
    }
    r = portrait.getBoundingClientRect();
    if (r.top < box.h && r.bottom > 0) portrait.style.setProperty('--drift', clamp((box.h - r.top) / (box.h + r.height)));
    r = contact.getBoundingClientRect();
    if (r.top < box.h * 3) loadEnd();
    if (r.top < box.h) {
      contact.style.setProperty('--open', ease(clamp((box.h - r.top) / (box.h * .6))));
      var from = box.contact - box.h * (phone.matches ? 1 : .55);
      endFrame = near(endFrame, END * (1 - clamp((y - from) / (box.max - from) * 1.04)), .05); drawEnd();
    }

    if (peek && peek.classList.contains('on')) {
      peekAt.x = near(peekAt.x, peekAt.tx, .2); peekAt.y = near(peekAt.y, peekAt.ty, .2);
      peek.style.transform = 'translate3d(' + peekAt.x + 'px,' + peekAt.y + 'px,0) rotate(' + Math.max(-5, Math.min(5, (peekAt.tx - peekAt.x) * .05)) + 'deg)';
    }
    if (moving || dirty) { dirty = false; requestAnimationFrame(tick); } else awake = false;
  }
  function wake() { if (!awake) { awake = true; last = 0; requestAnimationFrame(tick); } }

  ['scroll', 'wheel', 'click', 'keydown'].forEach(function (e) { addEventListener(e, wake, { passive: true }); });
  addEventListener('resize', function () { measure(); wake(); });
  addEventListener('load', function () { measure(); wake(); });
  document.addEventListener('portfolio:refresh', function () { bind(); wake(); });
  new ResizeObserver(function () { measure(); wake(); }).observe(document.body);

  bind(); wake();
  var first = [];
  if (scrollY < 40) for (var i = 0; i <= 26; i += 2) first.push(load(i));
  Promise.race([Promise.all(first), new Promise(function (r) { setTimeout(r, 1600); })]).then(function () {
    if (scrollY < 40 && frames[26] && frames[26].ok) { introFrom = performance.now(); intro = 26; }
    canvas.classList.add('ready'); dirty = true; wake(); loadAll();
  });
})();
