(() => {
  const $ = (s, r = document) => r.querySelector(s),
    $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches,
    G = window.gsap,
    small = matchMedia('(max-width:820px)');
  document.documentElement.classList.add('js');

  // ---------- products (claims come from the packaging) ----------
  const P = [
    {
      id: 'retinol',
      name: 'Retinol 2%',
      type: 'Serum, 30 ml',
      c: '#B85C38',
      claims: ['Boosts cell turnover', 'Fades acne scars', 'Controls sebum'],
      say: 'One for the evening. Start with two nights a week and wear sunscreen the next day.',
      tags: ['Acne and marks'],
    },
    {
      id: 'hyaluronic',
      name: 'Hyaluronic Acid 2%',
      type: 'Serum, 30 ml',
      c: '#303FAA',
      claims: ['Locks in moisture', 'Softens skin', 'Protects the skin barrier'],
      say: 'Press it into damp skin, then seal it with a moisturiser.',
      tags: ['Dryness'],
    },
    {
      id: 'arbutin',
      name: 'Alpha Arbutin 2%',
      type: 'Serum, 30 ml',
      c: '#D9A441',
      claims: ['Fades pigmentation', 'Reduces dark spots', 'Detans'],
      say: 'For the marks that stay after a breakout has gone. Pair it with daily sunscreen.',
      tags: ['Dark spots', 'Acne and marks'],
    },
    {
      id: 'spf',
      name: 'Sunscreen SPF 50',
      type: 'Water-based gel, 50 ml',
      c: '#8a6a4b',
      claims: ['Shields from UV', 'No white cast', 'Non-comedogenic'],
      say: 'The last step every morning. The gel goes on clear, so your skin still looks like your skin.',
      tags: ['Sun', 'Dark spots', 'Acne and marks', 'New to skincare'],
    },
    {
      id: 'essentials',
      name: 'Essentials',
      type: 'Cleanser, toner and moisturiser',
      c: '#5C3D2E',
      claims: ['Cleanser', 'Toner', 'Moisturiser'],
      say: 'The three everyday steps in one box. Add a serum when you want one.',
      tags: ['Dryness', 'New to skincare', 'Sun'],
    },
  ];
  const X = {
    retinol: {
      price: 3400,
      mate: 'spf',
      why: 'Retinol at night, sunscreen in the morning.',
      how: 'Smooth a few drops over clean, dry skin in the evening. Start with two nights a week, then add more nights as your skin gets used to it.',
      inside: 'Retinol 2%, a form of vitamin A.',
      rev: [
        ['oily skin', 'Light, and it sinks in quickly. I use it twice a week.'],
        ['combination skin', 'I like that the box tells me when to use it.'],
      ],
    },
    hyaluronic: {
      price: 3200,
      mate: 'essentials',
      why: 'The serum goes under the moisturiser.',
      how: 'Press two or three drops into damp skin, morning or night. Follow with moisturiser while your skin still feels dewy.',
      inside: 'Hyaluronic acid 2%, which holds water in the skin.',
      rev: [
        ['dry skin', 'No sticky feeling, and my makeup sits well over it.'],
        ['dry skin', 'I use it after every shower now.'],
      ],
    },
    arbutin: {
      price: 3600,
      mate: 'spf',
      why: 'Sunscreen helps stop dark spots coming back.',
      how: 'Use a few drops on clean skin in the evening. Cover the whole face, not only the marks.',
      inside: 'Alpha arbutin 2%, which slows down extra pigment.',
      rev: [
        ['combination skin', 'Simple to add to my routine, and it has no strong smell.'],
        ['sensitive skin', 'Gentle on my skin. I wear it under moisturiser.'],
      ],
    },
    spf: {
      price: 2800,
      mate: 'essentials',
      why: 'A cleanser to take it off at night.',
      how: 'Two finger lengths for your face and neck, every morning. Top up every two hours when you are outside.',
      inside: 'A water-based SPF 50 gel that goes on clear.',
      rev: [
        ['oily skin', 'No grey or purple cast on me. Finally.'],
        ['normal skin', 'Feels like a gel moisturiser.'],
      ],
    },
    essentials: {
      price: 6400,
      mate: 'spf',
      why: 'Sunscreen finishes the morning routine.',
      how: 'Cleanse, then tone, then moisturise. Do it morning and night.',
      inside: 'One cleanser, one toner and one moisturiser.',
      rev: [
        ['normal skin', 'I had no routine before this. Now I have one.'],
        ['dry skin', 'The moisturiser is my favourite of the three.'],
      ],
    },
  };
  P.forEach((p) => Object.assign(p, X[p.id])); // prices and reviews are samples
  const C = [
    {
      t: 'Dark spots',
      pair: ['arbutin', 'spf'],
      when: ['Evening', 'Morning'],
      line: 'Fade the marks you have, and stop the sun making them darker.',
    },
    {
      t: 'Acne and marks',
      pair: ['retinol', 'spf'],
      when: ['Evening', 'Morning'],
      line: 'Retinol works overnight. Sunscreen looks after your skin by day.',
    },
    {
      t: 'Dryness',
      pair: ['hyaluronic', 'essentials'],
      when: ['Before moisturiser', 'Every day'],
      line: 'Hold water in the skin, then seal it in.',
    },
    {
      t: 'Sun',
      pair: ['spf', 'essentials'],
      when: ['Morning', 'Evening'],
      line: 'Sunscreen to start the day, and a cleanser to take it off at night.',
    },
    {
      t: 'New to skincare',
      pair: ['essentials', 'spf'],
      when: ['Every day', 'Morning'],
      line: 'Cleanse, tone, moisturise, then sunscreen. That is the whole routine.',
    },
  ];
  const money = (c) => '$' + (c / 100).toFixed(2),
    SHIP = 800,
    FREE = 6000;
  const ic = (d) => `<svg class="ic" viewBox="0 0 20 20" aria-hidden="true">${d}</svg>`,
    TICK = ic('<path d="m4 10.500 4 4 8-9"/>'),
    LOCK = ic(
      '<rect x="4" y="9" width="12" height="8.500" rx="1.500"/><path d="M6.500 9V6.500a3.500 3.500 0 0 1 7 0V9"/>',
    ),
    SHIELD = ic(
      '<path d="M10 2.500 16.500 5v5c0 4-2.800 6.500-6.500 7.800C6.300 16.500 3.500 14 3.500 10V5z"/><path d="m7 10 2.200 2.200L13 8.300"/>',
    );
  const by = (id) => P.find((p) => p.id === id);
  const pic = (p) =>
    ['spf', 'essentials'].includes(p.id)
      ? `<span class="pic" style="--c:${p.c}"><img class="solo ${p.id}" src="assets/img/${p.id}.webp" alt=""></span>`
      : `<span class="pic" style="--c:${p.c}"><img class="bx" src="assets/img/${p.id}-box.webp" alt=""><img class="bt" src="assets/img/${p.id}-bottle.webp" alt=""></span>`;
  const card = (p, when) =>
    `<button class="card" data-item="${p.id}">${pic(p)}<span class="cap">${typeof when === 'string' ? `<span class="when">${when}</span>` : ''}<b>${p.name}</b><span>${p.type}<br>${money(p.price)}</span></span></button>`;
  const both = (ids) => ids.reduce((s, id) => s + by(id).price, 0);

  // ---------- reel ----------
  const slots = $$('.slot'),
    n = P.length;
  let at = 0;
  slots.forEach((s, k) => (s.innerHTML = P.map((_, i) => card(P[(i + k) % n])).join('')));
  function reel(dir) {
    const old = at;
    at = (at + dir + n) % n;
    slots.forEach((s, k) =>
      $$('.card', s).forEach((c, i) => {
        const on = i === at;
        c.inert = !small.matches && !on;
        if (small.matches) {
          c.style.transform = '';
          return;
        }
        if (!dir || !G || calm) c.style.transform = `translateY(${on ? 0 : 110}%)`;
        else if (on)
          G.fromTo(
            c,
            { yPercent: 110 * dir, y: 0 },
            { yPercent: 0, duration: 0.9, delay: k * 0.09, ease: 'power3.inOut', overwrite: true },
          );
        else if (i === old)
          G.fromTo(
            c,
            { yPercent: 0, y: 0 },
            { yPercent: -110 * dir, duration: 0.9, delay: k * 0.09, ease: 'power3.inOut', overwrite: true },
          );
        else G.set(c, { yPercent: 110, y: 0, overwrite: true });
      }),
    );
    $('#pNum').textContent = at + 1;
    $('#pTot').textContent = n;
    $('#pName').textContent = P[at].name;
  }
  reel(0);
  small.addEventListener('change', () => reel(0));
  $('#next').onclick = () => reel(1);
  $('#prev').onclick = () => reel(-1);

  // ---------- shop by concern ----------
  const tileImg = (id) =>
    ['spf', 'essentials'].includes(id)
      ? `<img class="wide-pic" src="assets/img/${id}.webp" alt="">`
      : `<img src="assets/img/${id}-bottle.webp" alt="">`;
  $('#tiles').innerHTML = C.map((c) => {
    const k = P.filter((p) => p.tags.includes(c.t)).length;
    return `<button class="tile" data-open="catalogue" data-tag="${c.t}"><span class="t-pic" style="--c:${by(c.pair[0]).c}">${tileImg(c.pair[0])}</span><span class="t-cap"><span><b>${c.t}</b><span>${k} products</span></span>${ic('<path d="M4 10h12M11 5l5 5-5 5"/>')}</span></button>`;
  }).join('');

  // ---------- dialogs ----------
  let lenis;
  const dlg = (id) => document.getElementById(id);
  function open(id, focus, tag) {
    $$('dialog[open]').forEach((d) => d.close());
    if (id === 'bag') drawBag();
    if (id === 'quiz') startQuiz();
    if (id === 'checkout') drawCheckout();
    if (id === 'catalogue') {
      concern = tag || '';
      $('#q').value = '';
      drawCat();
    }
    dlg(id).showModal();
    dlg(id).scrollTop = 0;
    lenis && lenis.stop();
    if (focus === 'concern') $('#chips button').focus();
  }
  $$('dialog').forEach((d) => {
    d.addEventListener('close', () => {
      if (!$('dialog[open]') && lenis) lenis.start();
    });
    d.addEventListener('click', (e) => {
      if (e.target === d) {
        const r = d.getBoundingClientRect();
        if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) d.close();
      }
    });
    d.setAttribute('data-lenis-prevent', '');
  });
  const go = (h) => {
    const t = $(h);
    if (!t) return;
    const s = small.matches ? t : h === '#science' || h === '#who' ? $('#melt') : t;
    const y =
      h === '#top'
        ? 0
        : s.getBoundingClientRect().top + scrollY - (h === '#products' || h === '#concerns' ? 0 : 72);
    lenis ? lenis.scrollTo(y, { duration: 1.3, force: true }) : scrollTo(0, y);
  };
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-open],[data-close],[data-item],[data-add],[data-q],a[href^="#"]');
    if (!b) return;
    if (b.dataset.open) open(b.dataset.open, b.dataset.focus, b.dataset.tag);
    else if ('close' in b.dataset) b.closest('dialog').close();
    else if (b.dataset.item) showItem(b.dataset.item);
    else if (b.dataset.add) add(b.dataset.add);
    else if (b.dataset.q) {
      const [id, d] = b.dataset.q.split(':'),
        q = (bag.get(id) || 0) + +d;
      q > 0 ? bag.set(id, q) : bag.delete(id);
      count();
      drawBag();
      const f = $(`[data-q="${id}:${d}"]`) || $('#bagBody button');
      f && f.focus();
    } else {
      e.preventDefault();
      const d = b.closest('dialog');
      d && d.close();
      setTimeout(() => go(b.getAttribute('href')), d ? 60 : 0);
    }
  });
  $('#burger').onclick = () => open('menu');

  function showItem(id) {
    const p = by(id),
      m = by(p.mate),
      two = p.price + m.price,
      c = C.filter((x) => p.tags.includes(x.t)).map((x) => x.t.toLowerCase());
    $('#itemBody').innerHTML =
      `<div class="it">${pic(p)}<div class="it-c"><p class="for">For ${c.slice(0, 2).join(', ')}</p><h2 id="iName">${p.name}</h2><p>${p.type}</p>
  <ul>${p.claims.map((x) => `<li>${TICK}${x}</li>`).join('')}</ul>
  <fieldset class="pick"><legend class="sr">Choose an option</legend><label><input type="radio" name="opt" value="${p.id}" checked><b>On its own</b><span>${p.name}</span><span class="pr">${money(p.price)}</span></label><label><input type="radio" name="opt" value="${p.id},${m.id}"><b>With ${m.name}</b><span>${p.why}</span><span class="pr">${money(two)}</span></label></fieldset>
  <p class="sure">${SHIELD}<span>Secure checkout. Free returns for 30 days.</span></p>
  <button class="btn wide" id="buy" data-add="${p.id}">Add to bag, ${money(p.price)}</button>
  <p class="fine">Shipping is ${money(SHIP)}, or free over $${FREE / 100}. Arrives in 2 to 5 business days.</p>
  <div class="tabs" role="tablist" aria-label="Product details">${['How to use it', 'What is inside', 'Returns', 'Reviews'].map((t, i) => `<button role="tab" id="tb${i}" aria-controls="tp${i}" aria-selected="${!i}" tabindex="${i ? -1 : 0}">${t}</button>`).join('')}</div>
  ${[`<p>${p.how}</p>`, `<p>${p.inside}</p>`, '<p>We ship across Australia. If it does not suit your skin, send it back within 30 days and return postage is free.</p>', `<div class="revs">${p.rev.map((r) => `<div class="rev"><p>“${r[1]}”</p><p class="who-is">Sample review, ${r[0]}</p></div>`).join('')}</div>`].map((t, i) => `<div class="tp" role="tabpanel" id="tp${i}" aria-labelledby="tb${i}" ${i ? 'hidden' : ''}>${t}</div>`).join('')}</div></div>`;
    const tb = $$('#itemBody [role=tab]'),
      show = (i) =>
        tb.forEach((b, k) => {
          b.setAttribute('aria-selected', k === i);
          b.tabIndex = k === i ? 0 : -1;
          $('#tp' + k).hidden = k !== i;
        });
    tb.forEach((b, i) => {
      b.onclick = () => show(i);
      b.onkeydown = (e) => {
        const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
        if (d) {
          const k = (i + d + 4) % 4;
          show(k);
          tb[k].focus();
        }
      };
    });
    $$('#itemBody [name=opt]').forEach(
      (r) =>
        (r.onchange = () => {
          const ids = r.value.split(',');
          $('#buy').dataset.add = r.value;
          $('#buy').textContent = `Add ${ids.length > 1 ? 'both ' : ''}to bag, ${money(both(ids))}`;
        }),
    );
    open('item');
  }
  const bag = new Map();
  const count = () => {
    const t = [...bag.values()].reduce((a, b) => a + b, 0),
      b = $('#bagCount');
    b.textContent = t;
    b.hidden = !t;
    $('.bag').setAttribute('aria-label', `Open bag, ${t} item${t === 1 ? '' : 's'}`);
  };
  function add(ids) {
    ids.split(',').forEach((id) => bag.set(id, (bag.get(id) || 0) + 1));
    count();
    open('bag');
    G && !calm && G.fromTo('#bagCount', { scale: 1.9 }, { scale: 1, duration: 0.6, ease: 'back.out(3)' });
  }
  const sums = () => {
    const sub = [...bag].reduce((s, [id, q]) => s + by(id).price * q, 0),
      ship = sub >= FREE ? 0 : SHIP;
    return { sub, ship, tot: sub + ship };
  };
  const thumb = (id) =>
    `<span class="th"><img src="assets/img/${id}${['spf', 'essentials'].includes(id) ? '' : '-bottle'}.webp" alt=""></span>`;
  const totals = () => {
    const s = sums();
    return `<div class="sum"><p><span>Subtotal</span><span>${money(s.sub)}</span></p><p><span>Shipping</span><span>${s.ship ? money(s.ship) : 'Free'}</span></p><p class="tot"><span>Total, AUD</span><span>${money(s.tot)}</span></p></div>`;
  };
  const lines = () =>
    [...bag]
      .map(
        ([id, q]) =>
          `<div class="row">${thumb(id)}<b>${by(id).name}${q > 1 ? ` x ${q}` : ''}</b><span class="pr">${money(by(id).price * q)}</span></div>`,
      )
      .join('');
  function drawBag() {
    $('#bagBody').innerHTML = bag.size
      ? `<div class="bagg"><div>${[...bag]
          .map(([id, q]) => {
            const p = by(id);
            return `<div class="row">${thumb(id)}<span><b>${p.name}</b>${p.type}</span><span class="step"><button data-q="${id}:-1" aria-label="${q > 1 ? 'One less' : 'Remove'} ${p.name}">−</button><span aria-label="Quantity">${q}</span><button data-q="${id}:1" aria-label="One more ${p.name}">+</button></span><span class="pr">${money(p.price * q)}</span></div>`;
          })
          .join(
            '',
          )}</div><div>${totals()}<button class="btn go" data-open="checkout">Check out</button><p class="sure">${SHIELD}<span>Secure checkout. No account needed. Free returns for 30 days.</span></p></div></div>`
      : '<p>Nothing in here yet.</p><button class="btn" data-open="catalogue">Browse the catalogue</button>';
  }

  // ---------- checkout (prototype: nothing is sent, stored or charged) ----------
  const stateOf = (p) => {
    const n = +p;
    return !/^\d{4}$/.test(p)
      ? ''
      : (n >= 2600 && n <= 2618) || (n >= 2900 && n <= 2920) || (n >= 200 && n < 300)
        ? 'ACT'
        : n >= 1000 && n < 3000
          ? 'NSW'
          : (n >= 3000 && n < 4000) || (n >= 8000 && n < 9000)
            ? 'VIC'
            : (n >= 4000 && n < 5000) || n >= 9000
              ? 'QLD'
              : n >= 5000 && n < 6000
                ? 'SA'
                : n >= 6000 && n < 7000
                  ? 'WA'
                  : n >= 7000 && n < 8000
                    ? 'TAS'
                    : n >= 800 && n < 1000
                      ? 'NT'
                      : '';
  };
  const F = [
    {
      n: 'email',
      l: 'Email',
      a: 'email',
      ty: 'email',
      bad: (v) => !/^\S+@\S+\.\S+$/.test(v) && 'Use name@example.com',
      ex: 'sample@example.com',
    },
    { n: 'name', l: 'Full name', a: 'name', bad: (v) => !v && 'Enter your name', ex: 'Sample Customer' },
    {
      n: 'street',
      l: 'Street address',
      a: 'street-address',
      bad: (v) => !v && 'Enter your address',
      ex: '1 Example Street',
    },
    {
      n: 'suburb',
      l: 'Suburb',
      a: 'address-level2',
      c: 't',
      bad: (v) => !v && 'Add a suburb',
      ex: 'Brisbane',
    },
    {
      n: 'post',
      l: 'Postcode',
      a: 'postal-code',
      c: 's',
      im: 'numeric',
      bad: (v) => !stateOf(v) && '4 digits',
      ex: '4000',
    },
  ];
  function drawCheckout() {
    const s = sums();
    $('#coBody').innerHTML =
      `<form class="co" id="coForm" novalidate><div class="co-head"><h2 id="coh">Checkout</h2><p class="proto">This is a design prototype. Nothing you type is sent, and no payment is taken. <button type="button" class="link" id="fill">Fill in sample details</button></p></div>
  <div class="co-grid"><div><h3>1. Delivery</h3><div class="fs">${F.map((f) => `<label class="f ${f.c || ''}"><span class="lb">${f.l}<em id="e-${f.n}"></em></span><input name="${f.n}" type="${f.ty || 'text'}" autocomplete="${f.a}" ${f.im ? `inputmode="${f.im}" maxlength="4"` : ''} aria-describedby="e-${f.n}"></label>`).join('')}</div></div>
  <div><div class="pay"><div class="hd"><h3>${LOCK}2. Payment</h3><span>Visa, Mastercard, Amex</span></div><div class="fs"><label class="f">Card number<input value="4242 4242 4242 4242" readonly aria-describedby="cardnote"></label><label class="f h">Expiry<input value="12 / 30" readonly></label><label class="f h">Security code<input value="123" readonly></label></div><p class="fine" id="cardnote" style="margin-bottom:0">A test card is filled in for you and cannot be changed.</p></div>
  <button class="btn wide">Pay ${money(s.tot)}</button><p class="sure" style="margin-top:14px">${SHIELD}<span>Free returns for 30 days. You will get an email receipt.</span></p></div>
  <aside class="box" aria-label="Your order"><div class="hd2"><h3>Your order</h3><button type="button" class="link" data-open="bag">Edit bag</button></div>${lines()}${totals()}</aside></div></form>`;
    const fm = $('#coForm');
    const check = (f) => {
      const el = fm.elements[f.n],
        m = f.bad(el.value.trim()) || '';
      $('#e-' + f.n).textContent = m;
      m ? el.setAttribute('aria-invalid', 'true') : el.removeAttribute('aria-invalid');
      return !m;
    };
    F.forEach((f) => {
      const el = fm.elements[f.n];
      el.onblur = () => el.value && check(f);
      el.oninput = () => {
        if (el.getAttribute('aria-invalid')) check(f);
      };
    });
    $('#fill').onclick = () => {
      F.forEach((f) => {
        fm.elements[f.n].value = f.ex;
        check(f);
      });
    };
    fm.onsubmit = (e) => {
      e.preventDefault();
      const wrong = F.filter((f) => !check(f));
      if (wrong.length) {
        fm.elements[wrong[0].n].focus();
        return;
      }
      paid(fm.elements.name.value.trim().split(' ')[0], fm.elements.email.value.trim());
    };
  }
  function paid(name, mail) {
    $('#coBody').innerHTML =
      `<div class="done"><div>${TICK.replace('class="ic"', 'class="ic tick"')}<h2 id="coh" tabindex="-1"></h2><p id="coMail"></p><p class="sure">${LOCK}<span>Prototype only. Nothing was charged or sent.</span></p><button type="button" class="btn dark" data-close>Back to the shop</button></div><div class="box"><div class="hd2"><h3>Sample order</h3></div>${lines()}${totals()}</div></div>`;
    $('#coh').textContent = `Thank you, ${name}`;
    $('#coMail').textContent = `On a live site, your receipt would now go to ${mail}.`;
    bag.clear();
    count();
    dlg('checkout').scrollTop = 0;
    $('#coh').focus();
  }

  // ---------- catalogue ----------
  let concern = '';
  const tags = C.map((c) => c.t);
  $('#chips').innerHTML = tags.map((t) => `<button aria-pressed="false">${t}</button>`).join('');
  $('#chips').onclick = (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    concern = concern === b.textContent ? '' : b.textContent;
    drawCat();
  };
  $('#q').oninput = () => drawCat();
  function drawCat() {
    const q = $('#q').value.trim().toLowerCase();
    const r = P.filter(
      (p) =>
        (!concern || p.tags.includes(concern)) &&
        (!q || [p.name, p.type, ...p.claims, ...p.tags].join(' ').toLowerCase().includes(q)),
    );
    $('#grid').innerHTML = r.map((p) => card(p)).join('');
    $('#none').hidden = !!r.length;
    $$('#chips button').forEach((b) => b.setAttribute('aria-pressed', b.textContent === concern));
  }

  // ---------- quiz ----------
  const Q = [
    {
      q: 'Which active speeds up how quickly skin renews itself?',
      a: ['Hyaluronic acid', 'Retinol', 'Alpha arbutin', 'Sunscreen'],
      ok: 1,
      w: 'Retinol is a form of vitamin A. It speeds up cell turnover, which helps old acne marks fade.',
    },
    {
      q: 'What does hyaluronic acid do?',
      a: ['Holds water in the skin', 'Exfoliates', 'Blocks UV', 'Dries out spots'],
      ok: 0,
      w: 'It draws in water and holds it, so skin feels softer and less tight.',
    },
    {
      q: 'A breakout heals but leaves a dark mark. Which serum is made for it?',
      a: ['Hyaluronic acid', 'Any cleanser', 'Alpha arbutin', 'Toner'],
      ok: 2,
      w: 'Alpha arbutin slows the enzyme that makes extra pigment, so dark spots fade over time.',
    },
    {
      q: 'Does darker skin need sunscreen?',
      a: ['No, melanin is enough', 'Only at the beach', 'Only in summer', 'Yes, every day'],
      ok: 3,
      w: 'Melanin gives some protection, but not enough. Daily sunscreen also stops dark spots getting darker.',
    },
    {
      q: 'When should you use retinol?',
      a: ['In the evening', 'Before a swim', 'At midday', 'Straight after shaving'],
      ok: 0,
      w: 'Sunlight breaks retinol down, and it can make skin more sensitive to the sun. Use it at night, with sunscreen in the morning.',
    },
  ];
  let qi, sc;
  function startQuiz() {
    qi = 0;
    sc = 0;
    ask();
  }
  function ask() {
    const x = Q[qi];
    dlg('quiz').classList.remove('fin');
    $('#quizBody').innerHTML =
      `<div class="prog" role="img" aria-label="Question ${qi + 1} of ${Q.length}">${Q.map((_, i) => `<i class="${i <= qi ? 'd' : ''}"></i>`).join('')}</div><h2 id="qh" tabindex="-1">${x.q}</h2><div class="ans">${x.a.map((t) => `<button>${t}</button>`).join('')}</div><div class="why" aria-live="polite"></div>`;
    const bs = $$('#quizBody .ans button');
    bs.forEach(
      (b, i) =>
        (b.onclick = () => {
          const good = i === x.ok;
          sc += good;
          bs.forEach((c, j) => {
            c.disabled = true;
            if (j === x.ok) c.classList.add('ok');
          });
          if (!good) b.classList.add('no');
          $('#quizBody .why').innerHTML =
            `<p><b>${good ? 'Yes.' : 'Not quite.'}</b> ${x.w}</p><button class="btn">${qi < Q.length - 1 ? 'Next question' : 'See your score'}</button>`;
          const nx = $('#quizBody .why .btn');
          nx.onclick = () => {
            qi++;
            qi < Q.length ? ask() : done();
            $('#qh').focus();
          };
          nx.focus();
        }),
    );
    G &&
      !calm &&
      G.from('#quizBody h2,#quizBody .ans button', {
        y: 18,
        opacity: 0,
        duration: 0.5,
        stagger: 0.05,
        ease: 'power3.out',
        clearProps: 'all',
      });
  }
  function done() {
    dlg('quiz').classList.add('fin');
    $('#quizBody').innerHTML =
      `<p class="score">${sc}/${Q.length}</p><h2 id="qh" tabindex="-1">${sc === Q.length ? 'You know your actives.' : sc > 2 ? 'Nearly there.' : 'Now you know more than you did.'}</h2><p style="margin-bottom:18px">What would you like help with? We will show you two products to start with.</p><div class="ans">${C.map((c, i) => `<button data-r="${i}">${c.t}</button>`).join('')}</div>`;
    $$('#quizBody [data-r]').forEach(
      (b) =>
        (b.onclick = () => {
          const c = C[+b.dataset.r];
          $('#quizBody').innerHTML =
            `<h2 id="qh" tabindex="-1">Your pair for ${c.t === 'New to skincare' ? 'getting started' : c.t.toLowerCase()}</h2><p>${c.line}</p><div class="res">${c.pair.map((id, k) => card(by(id), c.when[k])).join('')}</div><div class="acts"><button class="btn" data-open="catalogue" data-tag="${c.t}">See all for this concern</button><button class="btn" id="again">Play again</button></div>`;
          dlg('quiz').scrollTop = 0;
          $('#again').onclick = () => {
            startQuiz();
            $('#qh').focus();
          };
          $('#qh').focus();
        }),
    );
  }

  // ---------- rock wall, lit by the cursor ----------
  const hero = $('#hero'),
    glow = $('.glow'),
    model = $('#model'),
    cur = { x: 0.62, y: 0.4 },
    aim = { x: 0.62, y: 0.4 };
  (function rock() {
    const cv = $('#rock'),
      gl = cv.getContext('webgl', { antialias: false, alpha: false });
    const fall = () => {
      hero.style.background =
        'linear-gradient(rgb(42 28 24/.88),rgb(42 28 24/.88)),url(assets/img/rock.jpg) center/cover';
      cv.remove();
    };
    let draw = () => {};
    if (!gl) fall();
    else {
      const sh = (t, s) => {
          const o = gl.createShader(t);
          gl.shaderSource(o, s);
          gl.compileShader(o);
          return o;
        },
        pr = gl.createProgram();
      gl.attachShader(
        pr,
        sh(
          gl.VERTEX_SHADER,
          'attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0.,1.);}',
        ),
      );
      gl.attachShader(
        pr,
        sh(
          gl.FRAGMENT_SHADER,
          `precision highp float;varying vec2 v;uniform sampler2D t;uniform vec2 r,m;uniform float s;
      float L(vec2 u){return dot(texture2D(t,u).rgb,vec3(.35,.5,.15));}
      float n(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
      void main(){float a=r.x/r.y;vec2 u=vec2(v.x,1.-v.y);vec2 c=a>1.5?vec2(1.,1.5/a):vec2(a/1.5,1.);vec2 q=(u-.5)*c*.92+.5+vec2(0.,s*.06);
      float e=.0034;float h=L(q);vec3 N=normalize(vec3((L(q-vec2(e,0.))-L(q+vec2(e,0.)))*1.5,(L(q-vec2(0.,e))-L(q+vec2(0.,e)))*1.5,1.));
      vec2 d=(m-u)*vec2(a,1.);float D=length(d);vec3 l=normalize(vec3(d,.42));float lit=max(dot(N,l),0.);
      vec3 base=mix(vec3(.105,.070,.062),vec3(.235,.150,.120),smoothstep(.15,.85,h));
      vec3 k=base*(.62+lit*.55)+vec3(.72,.40,.22)*pow(lit,3.)*exp(-D*D*3.4)*(.06+h*.24)*min(1.,.35+a*.45);
      k*=1.-.35*smoothstep(.45,1.1,length((u-.5)*vec2(1.1,1.)));k+=(n(gl_FragCoord.xy)-.5)*.018;gl_FragColor=vec4(k,1.);}`,
        ),
      );
      gl.linkProgram(pr);
      if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) fall();
      else {
        gl.useProgram(pr);
        gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
        gl.enableVertexAttribArray(0);
        gl.bindAttribLocation(pr, 0, 'p');
        const loc = gl.getAttribLocation(pr, 'p');
        gl.enableVertexAttribArray(loc);
        gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
        const U = (k) => gl.getUniformLocation(pr, k),
          ur = U('r'),
          um = U('m'),
          us = U('s');
        let ready = false;
        const im = new Image();
        im.onload = () => {
          gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
          gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, im);
          [
            [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE],
            [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE],
            [gl.TEXTURE_MIN_FILTER, gl.LINEAR],
          ].forEach((a) => gl.texParameteri(gl.TEXTURE_2D, ...a));
          ready = true;
          size();
          draw();
        };
        im.src = 'assets/img/rock.jpg';
        const size = () => {
          const d = Math.min(devicePixelRatio || 1, 1.5);
          cv.width = hero.clientWidth * d;
          cv.height = hero.clientHeight * d;
          gl.viewport(0, 0, cv.width, cv.height);
          draw();
        };
        draw = () => {
          if (!ready) return;
          gl.uniform2f(ur, cv.width, cv.height);
          gl.uniform2f(um, cur.x, cur.y);
          gl.uniform1f(us, Math.min(scrollY / hero.clientHeight, 1));
          gl.drawArrays(gl.TRIANGLES, 0, 3);
        };
        new ResizeObserver(size).observe(hero);
      }
    }
    const light = () => {
      const h = hero.getBoundingClientRect(),
        r = model.getBoundingClientRect();
      glow.style.setProperty('--x', ((cur.x * h.width + h.left - r.left) / r.width) * 100 + '%');
      glow.style.setProperty('--y', ((cur.y * h.height + h.top - r.top) / r.height) * 100 + '%');
    };
    let seen = true,
      last = 0;
    new IntersectionObserver((e) => (seen = e[0].isIntersecting)).observe(hero);
    hero.addEventListener('pointermove', (e) => {
      if (e.pointerType === 'touch') return;
      const h = hero.getBoundingClientRect();
      aim.x = (e.clientX - h.left) / h.width;
      aim.y = (e.clientY - h.top) / h.height;
      last = performance.now();
    });
    if (calm) {
      light();
      return;
    }
    (function tick(t) {
      requestAnimationFrame(tick);
      if (!seen || document.hidden) return;
      if (t - last > 3500) {
        aim.x = 0.62 + Math.sin(t / 2600) * 0.22;
        aim.y = 0.42 + Math.cos(t / 3400) * 0.2;
      }
      cur.x += (aim.x - cur.x) * 0.06;
      cur.y += (aim.y - cur.y) * 0.06;
      draw();
      light();
      model.style.translate = `${(0.5 - cur.x) * 16}px ${(0.5 - cur.y) * 8}px`;
    })(0);
  })();

  // ---------- motion ----------
  const bar = $('#bar'),
    onS = () => bar.classList.toggle('on', scrollY > innerHeight * 0.6);
  addEventListener('scroll', onS, { passive: true });
  onS();
  const intro = $('#intro');
  if (!G || calm) {
    intro.remove();
    return;
  }
  G.registerPlugin(ScrollTrigger);
  if (window.Lenis) {
    lenis = new Lenis({ lerp: 0.11 });
    lenis.on('scroll', ScrollTrigger.update);
    G.ticker.add((t) => lenis.raf(t * 1000));
    G.ticker.lagSmoothing(0);
  }

  if (scrollY > 40) intro.remove();
  else {
    const a = $('#arcDraw'),
      len = a.getTotalLength(),
      logo = $('.bar-logo');
    lenis && lenis.stop();
    const end = () => {
      intro.remove();
      lenis && !$('dialog[open]') && lenis.start();
    };
    const tl = G.timeline({ onComplete: end });
    tl.set(logo, { opacity: 0 })
      .set(a, { strokeDasharray: len, strokeDashoffset: len })
      .from('.intro .lt', { y: 34, opacity: 0, duration: 0.7, stagger: 0.07, ease: 'power3.out' }, 0.55)
      .to(a, { strokeDashoffset: 0, duration: 1.1, ease: 'power2.inOut' }, 0.1)
      .from('.intro .bt', { opacity: 0, duration: 0.5, stagger: 0.05 }, 1)
      .to('.intro .bt', { opacity: 0, duration: 0.25 }, 1.95)
      .to(
        '.intro svg',
        {
          x: () => {
            const s = $('.intro svg').getBoundingClientRect(),
              r = logo.getBoundingClientRect();
            return r.left - s.left;
          },
          y: () => {
            const s = $('.intro svg').getBoundingClientRect(),
              r = logo.getBoundingClientRect();
            return r.top - s.top;
          },
          scale: () => logo.getBoundingClientRect().width / $('.intro svg').getBoundingClientRect().width,
          transformOrigin: '0 0',
          duration: 0.95,
          ease: 'power3.inOut',
        },
        2,
      )
      .to(intro, { backgroundColor: 'rgba(45,36,36,0)', duration: 0.8, ease: 'power1.inOut' }, 2.1)
      .set(logo, { opacity: 1 })
      .from('.model img,.glow', { yPercent: 7, scale: 1.05, duration: 1.4, ease: 'power3.out' }, 2.15)
      .from('.big i', { yPercent: 60, opacity: 0, duration: 0.9, stagger: 0.05, ease: 'power3.out' }, 2.35)
      .from('.l1,.l3,.scroll', { opacity: 0, y: 14, duration: 0.8, stagger: 0.12, ease: 'power2.out' }, 2.75);
    addEventListener('pointerdown', () => tl.timeScale(4), { once: true });
  }
  const scrub = (t, s = 'top bottom', e = 'bottom top') => ({ trigger: t, start: s, end: e, scrub: 0.6 });
  // on phones the last line sits in front of her hair, so the heading must not become its own layer
  if (!small.matches) G.to('.hero-copy', { y: 120, ease: 'none', scrollTrigger: scrub(hero, 'top top') });
  G.to('#model img,.glow', { y: 40, ease: 'none', scrollTrigger: scrub(hero, 'top top') });
  // drips swell, then let their droplets go
  G.from('.d1 .body', {
    scaleY: 0.12,
    svgOrigin: '0 122',
    ease: 'none',
    scrollTrigger: scrub('#science', 'top 105%', 'top 45%'),
  });
  G.from('.d1 .b1', {
    y: 150,
    scale: 0.55,
    transformOrigin: '50% 50%',
    ease: 'power1.out',
    scrollTrigger: scrub('#science', 'top 85%', 'top 35%'),
  });
  G.from('.d1 .b2', {
    y: 140,
    scale: 0.5,
    transformOrigin: '50% 50%',
    ease: 'power1.out',
    scrollTrigger: scrub('#science', 'top 72%', 'top 25%'),
  });
  G.from('.d2 .body', {
    scaleY: 0.12,
    svgOrigin: '0 14',
    ease: 'none',
    scrollTrigger: scrub('#who', 'top 100%', 'top 40%'),
  });
  G.from('.d2 .b3', {
    y: -80,
    scale: 0.6,
    transformOrigin: '50% 50%',
    ease: 'power1.in',
    scrollTrigger: scrub('#who', 'top 75%', 'top 25%'),
  });
  $$('.b1 path,.b2 path,.b3 path').forEach((b, i) =>
    G.to(b, { y: '+=7', x: '+=3', duration: 2.4 + i * 0.5, yoyo: true, repeat: -1, ease: 'sine.inOut' }),
  );
  G.fromTo(
    '.pair-box',
    { rotate: -12, y: 90 },
    { rotate: 5, y: -50, ease: 'none', scrollTrigger: scrub('#melt') },
  );
  G.fromTo(
    '.pair-bottle',
    { rotate: 13, y: 170 },
    { rotate: -7, y: -110, ease: 'none', scrollTrigger: scrub('#melt') },
  );
  G.fromTo(
    '.boat',
    { rotate: -3, svgOrigin: '225 -60' },
    { rotate: 3, svgOrigin: '225 -60', duration: 3.2, yoyo: true, repeat: -1, ease: 'sine.inOut' },
  );
  addEventListener('load', () => ScrollTrigger.refresh());
})();
