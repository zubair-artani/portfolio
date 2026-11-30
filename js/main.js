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

  /* ---------- Interactive Services Inspector ---------- */
  var SERVICES_DATA = [
    {
      file: 'shop.liquid',
      kicker: '// module 01 · e-commerce engineering',
      title: 'E-commerce stores',
      desc: 'Shopify and WooCommerce stores engineered for fast product discovery, custom product configurations, and frictionless mobile checkout.',
      deliverables: [
        'Custom Liquid themes, metafield attributes & collection filtering',
        'Checkout carry-over logic, custom shipping & tax rules',
        'Payment gateway, ERP & fulfillment webhook integrations'
      ],
      code: '<span class="cm">// Carry custom metafield specs into line-item checkout</span>\n<span class="kw">const</span> lineItem = { <span class="fn">variantId</span>, <span class="fn">properties</span>: product.metafields.specs };'
    },
    {
      file: 'saas.php',
      kicker: '// module 02 · multi-tenant architecture',
      title: 'SaaS platforms',
      desc: 'Multi-tenant Laravel applications built from the schema up with isolated tenant data, role-based access, and recurring subscription billing.',
      deliverables: [
        'Tenant-aware database architecture & granular permissions',
        'Stripe & PayPal subscriptions with idempotent webhooks',
        'Queued background jobs, audit logs & clean modular codebase'
      ],
      code: '<span class="cm">// Idempotent subscription webhook handler</span>\n<span class="kw">Route</span>::<span class="fn">post</span>(<span class="str">\'/webhooks/billing\'</span>, [<span class="fn">BillingWebhookController</span>::class, <span class="str">\'handle\'</span>]);'
    },
    {
      file: 'erp.php',
      kicker: '// module 03 · back-office systems',
      title: 'ERP and admin panels',
      desc: 'Internal operations software for orders, inventory, staff workflows, and live reporting—replacing brittle spreadsheets with structured data.',
      deliverables: [
        'Custom Livewire / Laravel dashboards & approval pipelines',
        'Real-time stock tracking, invoicing & automated CSV/PDF reports',
        'Role-restricted staff portals with full activity history'
      ],
      code: '<span class="cm">// Atomic stock reservation inside DB transaction</span>\n<span class="kw">DB</span>::<span class="fn">transaction</span>(<span class="kw">fn</span> () => $inventory-><span class="fn">allocate</span>($order->items));'
    },
    {
      file: 'company.php',
      kicker: '// module 04 · web presence & cms',
      title: 'Company websites',
      desc: 'Fast, cleanly structured WordPress or custom-built marketing websites your team can edit safely without breaking layouts or page speed.',
      deliverables: [
        'Custom WordPress themes, ACF blocks & lightweight plugins',
        'Technical SEO structure, Core Web Vitals & asset optimization',
        'Lead capture forms wired directly into your CRM or inbox'
      ],
      code: '<span class="cm">// Clean custom shortcode & structured block output</span>\n<span class="fn">add_shortcode</span>(<span class="str">\'case_study_grid\'</span>, [<span class="fn">PortfolioBlocks</span>::class, <span class="str">\'render\'</span>]);'
    },
    {
      file: 'app.php',
      kicker: '// module 05 · bespoke web software',
      title: 'Custom web applications',
      desc: 'Tailored portals for bookings, client onboarding, quoting engines, and practice management built around how your team actually operates.',
      deliverables: [
        'Custom database modeling & multi-step business workflows',
        'Client portals with document uploads, status tracking & alerts',
        'Shared backend architecture ready for web and mobile clients'
      ],
      code: '<span class="cm">// Unified portal & mobile client service layer</span>\n<span class="kw">return</span> $this-><span class="fn">appointmentService</span>-><span class="fn">schedule</span>($request-><span class="fn">validated</span>());'
    },
    {
      file: 'api.php',
      kicker: '// module 06 · systems & automation',
      title: 'API development & integration',
      desc: 'REST APIs and automated data pipelines connecting your website, CRM, phone/booking tools, and internal reporting into one reliable flow.',
      deliverables: [
        'Versioned Laravel REST APIs with token / OAuth authentication',
        'Bi-directional sync with Zoho, Calendly, Zoom, Slack & webhooks',
        'Retry queues, rate-limit handling & structured error logging'
      ],
      code: '<span class="cm">// Dispatch lead attribution sync to CRM queue</span>\n<span class="fn">SyncLeadToCrmJob</span>::<span class="fn">dispatch</span>($leadPayload)-><span class="fn">onQueue</span>(<span class="str">\'integrations\'</span>);'
    }
  ];

  var svcTabs = $$('.svc-tab');
  var svcDetail = $('#svc-detail');
  var svcFname = $('#svc-fname');

  function renderService(idx) {
    var item = SERVICES_DATA[idx];
    if (!item || !svcDetail) return;

    svcTabs.forEach(function (t, i) {
      t.setAttribute('aria-selected', String(i === idx));
    });

    if (svcFname) svcFname.textContent = item.file;

    svcDetail.innerHTML =
      '<div class="svc-detail-head">' +
        '<span class="svc-detail-kicker">' + esc(item.kicker) + '</span>' +
        '<h3>' + esc(item.title) + '</h3>' +
        '<p>' + esc(item.desc) + '</p>' +
      '</div>' +
      '<ul class="svc-deliverables">' +
        item.deliverables.map(function (d) { return '<li>' + esc(d) + '</li>'; }).join('') +
      '</ul>' +
      '<pre class="svc-code"><code>' + item.code + '</code></pre>' +
      '<div class="svc-cta-row">' +
        '<a class="btn btn-primary" href="#contact">Discuss ' + esc(item.title.toLowerCase()) + ' <span class="arr" aria-hidden="true">→</span></a>' +
      '</div>';

    /* Re-trigger subtle fade animation */
    svcDetail.style.animation = 'none';
    void svcDetail.offsetWidth;
    svcDetail.style.animation = '';
  }

  if (svcTabs.length) {
    svcTabs.forEach(function (tab, idx) {
      tab.addEventListener('click', function () {
        renderService(idx);
      });
      tab.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
          e.preventDefault();
          var next = (idx + 1) % svcTabs.length;
          svcTabs[next].focus();
          renderService(next);
        } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
          e.preventDefault();
          var prev = (idx - 1 + svcTabs.length) % svcTabs.length;
          svcTabs[prev].focus();
          renderService(prev);
        }
      });
    });
    renderService(0);
  }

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
      : '<span class="live missing">Private / Client build · Architecture details on request</span>';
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
