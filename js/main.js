function main(){
  'use strict';
  var $ = function(s, c){ return (c || document).querySelector(s); };
  var $$ = function(s, c){ return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var mq = window.matchMedia('(prefers-reduced-motion: reduce)');
  var RM = mq.matches;
  if (mq.addEventListener) mq.addEventListener('change', function(e){ RM = e.matches; });
  var EMAIL = 'zubairartani7@gmail.com';
  /* Optional: paste a Formspree URL (https://formspree.io/f/xxxx) to receive form messages by email without opening a mail app */
  var FORM_ENDPOINT = '';
  var esc = function(s){ return String(s).replace(/[&<>"']/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); };

  /* ---------- mobile nav ---------- */
  var menuBtn = $('.menu-btn'), links = $('#nav-links');
  function setMenu(open){ menuBtn.setAttribute('aria-expanded', String(open)); links.classList.toggle('open', open); }
  menuBtn.addEventListener('click', function(){ setMenu(menuBtn.getAttribute('aria-expanded') !== 'true'); });
  links.addEventListener('click', function(e){ if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('click', function(e){ if (!e.target.closest('.nav')) setMenu(false); });
  document.addEventListener('keydown', function(e){
    if (e.key === 'Escape' && menuBtn.getAttribute('aria-expanded') === 'true'){ setMenu(false); menuBtn.focus(); }
  });

  /* ---------- scroll spy ---------- */
  var navLinks = $$('a', links);
  if ('IntersectionObserver' in window){
    var spy = new IntersectionObserver(function(entries){
      entries.forEach(function(en){
        if (!en.isIntersecting) return;
        navLinks.forEach(function(a){
          if (a.getAttribute('href') === '#' + en.target.id) a.setAttribute('aria-current', 'true');
          else a.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    $$('main section[id]').forEach(function(s){ spy.observe(s); });
  }

  /* ---------- hero typing (first load of the session only) ---------- */
  var typed = $('.typed'), tagline = $('.tagline');
  var seen = false;
  try { seen = sessionStorage.getItem('za-typed') === '1'; sessionStorage.setItem('za-typed', '1'); } catch (e) {}
  if (typed && !RM && !seen){
    var full = typed.textContent, i = 0;
    typed.textContent = '';
    tagline.classList.add('typing');
    var tick = function(){
      typed.textContent = full.slice(0, ++i);
      if (i < full.length) setTimeout(tick, 32 + Math.random() * 45);
      else tagline.classList.remove('typing');
    };
    setTimeout(tick, 400);
  }

  /* ---------- stat counters ---------- */
  var counters = $$('[data-count]');
  if (!RM && 'IntersectionObserver' in window){
    counters.forEach(function(el){ el.textContent = '0' + (el.dataset.suffix || ''); });
    var cio = new IntersectionObserver(function(entries){
      entries.forEach(function(en){
        if (!en.isIntersecting) return;
        cio.unobserve(en.target);
        var el = en.target, to = +el.dataset.count, suf = el.dataset.suffix || '', t0 = performance.now(), dur = 1300;
        (function step(t){
          var p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 3);
          el.textContent = Math.round(to * e) + suf;
          if (p < 1) requestAnimationFrame(step);
        })(t0);
      });
    }, { threshold: 0.6 });
    counters.forEach(function(el){ cio.observe(el); });
  }

  /* ---------- 3D services ring ---------- */
  var stage = $('#ring-stage'), ring = $('#ring'), cards = $$('.svc', ring), ringLive = $('#ring-live');
  var N = cards.length, STEP = 360 / N, R = 300;
  var ang = 0, vel = 0, target = null, dragging = false, lastX = 0, lastT = 0, hover = false, front = -1;
  var AUTO = -0.006;            /* degrees per ms, about 6 deg per second */
  var SENS = 0.32;              /* degrees per dragged pixel */
  var running = false, raf = 0, prev = 0;

  function layout(){
    var w = cards[0].offsetWidth || 240;
    R = Math.round((w / 2) / Math.tan(Math.PI / N)) + 36;
    cards.forEach(function(c, i){ c.style.transform = 'rotateY(' + (i * STEP) + 'deg) translateZ(' + R + 'px)'; });
    render();
  }
  function norm(a){ return ((a % 360) + 540) % 360 - 180; }
  function render(){
    ring.style.transform = 'translateZ(' + (-R) + 'px) rotateY(' + ang + 'deg)';
    var best = 0, bestD = 999;
    for (var i = 0; i < N; i++){ var d = Math.abs(norm(i * STEP + ang)); if (d < bestD){ bestD = d; best = i; } }
    if (best !== front){
      if (front > -1) cards[front].classList.remove('front');
      cards[best].classList.add('front');
      front = best;
    }
  }
  function paused(){ return RM || hover || stage.contains(document.activeElement); }
  function frame(t){
    var dt = Math.min(48, t - prev); prev = t;
    if (!dragging){
      if (target !== null){
        var d = target - ang;
        if (Math.abs(d) < 0.05){ ang = target; target = null; }
        else ang += d * Math.min(1, dt * 0.01);
        vel = 0;
      } else {
        var goal = paused() ? 0 : AUTO;
        ang += vel * dt;
        vel += (goal - vel) * (1 - Math.pow(0.965, dt / 16.7));
      }
    }
    render();
    raf = requestAnimationFrame(frame);
  }
  function start(){ if (running) return; running = true; prev = performance.now(); raf = requestAnimationFrame(frame); }
  function stop(){ running = false; cancelAnimationFrame(raf); }

  if ('IntersectionObserver' in window){
    new IntersectionObserver(function(es){ es[0].isIntersecting ? start() : stop(); }).observe(stage);
  } else start();

  stage.addEventListener('pointerdown', function(e){
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    dragging = true; target = null; vel = 0;
    lastX = e.clientX; lastT = performance.now();
    stage.classList.add('dragging');
    try { stage.setPointerCapture(e.pointerId); } catch (err) {}
  });
  stage.addEventListener('pointermove', function(e){
    if (!dragging) return;
    var now = performance.now(), dA = (e.clientX - lastX) * SENS, dtm = Math.max(1, now - lastT);
    ang += dA;
    vel = vel * 0.4 + (dA / dtm) * 0.6;
    lastX = e.clientX; lastT = now;
    if (!running) render();
  });
  function endDrag(){
    if (!dragging) return;
    dragging = false; stage.classList.remove('dragging');
    if (RM || performance.now() - lastT > 90) vel = 0;
    vel = Math.max(-1.2, Math.min(1.2, vel));
  }
  ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(function(ev){ stage.addEventListener(ev, endDrag); });
  stage.addEventListener('pointerenter', function(e){ if (e.pointerType === 'mouse') hover = true; });
  stage.addEventListener('pointerleave', function(){ hover = false; });
  stage.addEventListener('dragstart', function(e){ e.preventDefault(); });

  function snap(dir){
    var base = target !== null ? target : ang;
    target = Math.round(base / STEP) * STEP - dir * STEP;
    if (RM || !running){ ang = target; target = null; render(); }
    var idx = ((Math.round(-target / STEP) % N) + N) % N;
    ringLive.textContent = 'Service ' + (idx + 1) + ' of ' + N + ': ' + $('h3', cards[idx]).textContent;
  }
  $('#ring-next').addEventListener('click', function(){ snap(1); });
  $('#ring-prev').addEventListener('click', function(){ snap(-1); });
  stage.addEventListener('keydown', function(e){
    if (e.key === 'ArrowRight'){ e.preventDefault(); snap(1); }
    else if (e.key === 'ArrowLeft'){ e.preventDefault(); snap(-1); }
  });
  var rt; window.addEventListener('resize', function(){ clearTimeout(rt); rt = setTimeout(layout, 120); });
  layout();

  /* ---------- projects + filter tabs ---------- */
  var grid = $('#project-grid'), tabs = $('#project-tabs'), pLive = $('#project-live');
  var cats = ['All'].concat(PROJECTS.map(function(p){ return p.category; }).filter(function(c, i, a){ return c && a.indexOf(c) === i; }));
  tabs.innerHTML = cats.map(function(c, i){
    var n = c === 'All' ? PROJECTS.length : PROJECTS.filter(function(p){ return p.category === c; }).length;
    return '<button type="button" class="tab" data-cat="' + esc(c) + '" aria-pressed="' + (i === 0) + '">' + esc(c) + '<span class="count" aria-hidden="true">' + n + '</span><span class="sr-only"> (' + n + ')</span></button>';
  }).join('');

  var isTodo = function(s){ return /^add\b/i.test(String(s || '').trim()); };
  grid.innerHTML = PROJECTS.length ? PROJECTS.map(function(p){
    var link = p.url
      ? '<a class="live" href="' + esc(p.url) + '" target="_blank" rel="noopener noreferrer">Open live site <span aria-hidden="true">↗</span><span class="sr-only"> for ' + esc(p.title) + ' (opens in a new tab)</span></a>'
      : '<span class="live missing">Open live site · add URL in PROJECTS</span>';
    return '<article class="window project" data-cat="' + esc(p.category) + '">' +
      '<div class="bar"><span class="dots" aria-hidden="true"><i></i><i></i><i></i></span><span class="fname">' + esc(p.file || 'project.php') + '</span>' +
      (p.sample ? '<span class="badge">Sample</span>' : '') + '</div>' +
      '<div class="p-body">' +
        '<p class="p-cat">' + esc(p.category) + '</p>' +
        '<h3>' + esc(p.title) + '</h3>' +
        '<p class="p-desc">' + esc(p.description) + '</p>' +
        '<dl class="pr">' +
          '<div><dt>Problem</dt><dd' + (isTodo(p.problem) ? ' class="todo"' : '') + '>' + esc(p.problem) + '</dd></div>' +
          '<div><dt>Result</dt><dd' + (isTodo(p.result) ? ' class="todo"' : '') + '>' + esc(p.result) + '</dd></div>' +
        '</dl>' +
        '<ul class="tags" aria-label="Tech used">' + (p.tags || []).map(function(t){ return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>' +
        link +
      '</div></article>';
  }).join('') : '<p class="empty">No projects yet. Add them to the PROJECTS array.</p>';

  var projectCards = $$('.project', grid);
  tabs.addEventListener('click', function(e){
    var b = e.target.closest('.tab'); if (!b) return;
    var cat = b.dataset.cat, shown = 0;
    $$('.tab', tabs).forEach(function(t){ t.setAttribute('aria-pressed', String(t === b)); });
    projectCards.forEach(function(c){
      var on = cat === 'All' || c.dataset.cat === cat;
      c.hidden = !on;
      c.classList.remove('show');
      if (on){ shown++; void c.offsetWidth; c.classList.add('show'); }
    });
    pLive.textContent = 'Showing ' + shown + (shown === 1 ? ' project' : ' projects') + (cat === 'All' ? '' : ' in ' + cat) + '.';
  });

  /* ---------- contact form (static hosting: form service or mailto fallback) ---------- */
  var form = $('#contact-form'), ok = $('#f-ok'), err = $('#f-err'), submit = $('#f-submit');
  function showErr(html){ err.innerHTML = html; err.classList.add('visible'); err.focus(); }
  form.addEventListener('submit', function(e){
    e.preventDefault();
    ok.classList.remove('visible'); err.classList.remove('visible');
    var bad = $$('input[required], textarea[required]', form).filter(function(f){ return !f.checkValidity(); });
    $$('input, textarea', form).forEach(function(f){ f.removeAttribute('aria-invalid'); });
    if (bad.length){
      bad.forEach(function(f){ f.setAttribute('aria-invalid', 'true'); });
      var first = bad[0];
      var msg = first.validity.valueMissing ? 'Please fill in your ' + first.name + '.' : 'Please enter a valid email address.';
      showErr('✗ ' + esc(msg));
      first.focus();
      return;
    }
    var data = new FormData(form);
    if (!FORM_ENDPOINT){
      /* No form service configured: open the visitor's mail app with the message pre-filled */
      var body = data.get('message') + '\n\n' + data.get('name') + '\n' + data.get('email');
      window.location.href = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent('Project enquiry from ' + data.get('name')) + '&body=' + encodeURIComponent(body);
      form.reset(); ok.classList.add('visible'); ok.focus();
      return;
    }
    submit.disabled = true;
    var label = submit.innerHTML; submit.textContent = 'Sending…';
    fetch(FORM_ENDPOINT, {
      method: 'POST',
      headers: { 'Accept': 'application/json' },
      body: data
    }).then(function(res){
      if (!res.ok) throw new Error('HTTP ' + res.status);
      form.reset();
      ok.classList.add('visible'); ok.focus();
    }).catch(function(){
      showErr('✗ Something went wrong and the message was not sent. Please try again, or email me directly at <a href="mailto:' + EMAIL + '">' + EMAIL + '</a>.');
    }).then(function(){ submit.disabled = false; submit.innerHTML = label; });
  });
}


main();
