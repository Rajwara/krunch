'use client';

import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { FL, PRICE, CH, HERO_BAGS, CRUMBS, pad, bagHTML } from './data';
import { Bag, Chip, Logo } from './Bag';

const NAV = [
  ['#hero', 'Story'],
  ['#flavors', 'Flavours'],
  ['#shop', 'Shop'],
  ['#pack', '3-Pack'],
  ['#foot', 'Contact'],
];

export default function Krunch() {
  useEffect(() => initKrunch(), []);

  return (
    <>
      {/* ================= INTRO LOADER ================= */}
      <div id="intro" aria-hidden="true">
        <div className="glow"></div>
        <div id="bursts">
          {Array.from({ length: 30 }, (_, i) => (
            <div className="burst" key={i}>
              <Chip />
            </div>
          ))}
        </div>
        <button className="skip" id="skip" type="button">Skip intro ↗</button>
        <div className="ilogo">KRUNCH · heating the fryer</div>
        <div className="cnt" id="cnt">000</div>
      </div>

      {/* ================= HEADER ================= */}
      <header className="hdr" id="hdr">
        <a href="#hero" className="logo" data-go="">
          <Logo>K</Logo>
          <span>KRUNCH<small>Snack co.</small></span>
        </a>
        <nav className="nav" aria-label="Main">
          {NAV.map(([h, t], i) => (
            <a key={h} href={h} data-go="" className={i === 0 ? 'on' : undefined}>{t}</a>
          ))}
        </nav>
        <div className="hr">
          <button className="pill snd" data-snd="" type="button"><i></i><span>Sound off</span></button>
          <button className="pill cartb" type="button" aria-label="Basket" data-go-shop="">🛒<b data-cart="">0</b></button>
          <a href="#shop" data-go="" className="btn-red">Shop now</a>
        </div>
      </header>

      {/* ================= HERO (pinned, 5 chapters) ================= */}
      <section id="hero" data-hdr="dark" aria-label="Our story">
        <div className="ring"></div>
        <div className="ring r2"></div>
        <div className="bignum" id="bignum">01</div>
        {CRUMBS.map((c, i) => (
          <div className="crumb" key={i} style={{ left: c.left, top: c.top }}>
            <Chip style={{ '--s': c.s, ...(c.d ? { '--d': c.d } : {}) }} />
          </div>
        ))}
        <div className="hbag">
          <div className="float" id="hbags">
            {HERO_BAGS.map((b) => <Bag key={b.src} c={b.c} src={b.src} />)}
          </div>
        </div>
        <div className="hcopy">
          <div className="eye hc-a">
            <b id="hcn">01</b> <span className="dash"></span> <span id="hce">Chapter 01 — The bag</span>
          </div>
          <h1 className="disp hc-a" id="hct">Open<br />it loud</h1>
          <p className="hc-a" id="hcp">One tear, one pop, one crunch you can hear across the room. Scroll to see how it gets there.</p>
          <div className="prog">
            <span id="hpn">01</span>
            <span className="tr"><i id="hpf"></i></span>
            <span>05</span>
          </div>
        </div>
        <div className="hside">
          <button className="circ" type="button" id="hup" aria-label="Previous chapter">↑</button>
          <button className="circ" type="button" id="hdn" aria-label="Next chapter">↓</button>
          <div className="hint">Hold the crunch.<br />Scroll to open the bag.</div>
        </div>
        <div className="hbot">
          <span>Scroll to explore ↓</span>
          <span>Bag <b id="hbn">01</b> / 05 — Small batch</span>
        </div>
      </section>

      {/* ================= FLAVOUR ARC CAROUSEL ================= */}
      <section id="flavors" data-hdr="dark" aria-label="Flavours" tabIndex={-1}>
        <div className="ftop">
          <h2 className="disp">Pick your noise</h2>
          <p style={{ margin: 0, maxWidth: 240, textAlign: 'right', opacity: 0.85 }}>Nine flavours, one crunch. Drag, swipe or tap a bag.</p>
        </div>
        <div className="arc" id="arc">
          {FL.map((f, i) => (
            <div className="fc" data-i={i} role="button" tabIndex={0} aria-label={f.n} key={f.id}>
              <Bag c={f.c} src={`bag-${f.id}.png`} />
            </div>
          ))}
        </div>
        <div className="fname disp" id="fname">Flamin&apos; Hot</div>
        <div className="fnum" id="fnum">01</div>
        <div className="fshop">
          <button className="btn-w" type="button" id="fadd">+ Add this bag</button>
          <div className="fdots" id="fdots">{FL.map((f) => <i key={f.id}></i>)}</div>
        </div>
        <div className="fctl">
          <button className="circ" type="button" id="fprev" aria-label="Previous flavour">←</button>
          <button className="circ" type="button" id="fnext" aria-label="Next flavour">→</button>
        </div>
      </section>

      {/* ================= GRAB A BAG GRID ================= */}
      <section id="shop" data-hdr="light" aria-label="Shop">
        <div className="shead">
          <h2 className="disp rv">Grab<br />a bag</h2>
          <div className="sside rv">
            <p>Every flavour, family size. Ships in two days, sealed loud.</p>
            <div className="chips" id="chips">
              <button className="on" data-f="all" type="button">All</button>
              <button data-f="classic" type="button">Classic</button>
              <button data-f="hot" type="button">Hot</button>
              <button data-f="bold" type="button">Bold</button>
            </div>
          </div>
        </div>
        <div className="grid" id="grid">
          {FL.map((f) => (
            <article className="card" style={{ '--c': f.c }} data-t={f.t} key={f.id}>
              <h3 className="disp">{f.n}</h3>
              <div className="bw"><Bag c={f.c} src={`bag-${f.id}.png`} /></div>
              <div className="row">
                <span>${PRICE.toFixed(2)}</span>
                <button className="add" type="button" data-add={f.id} aria-label={`Add ${f.n}`}>+</button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ================= BUILD YOUR 3 PACK ================= */}
      <section id="pack" data-hdr="dark" aria-label="Build a 3-pack">
        <div className="pw">
          <div>
            <h2 className="disp rv">Build your <span className="bx">3</span> pack<br />&amp; save $1.49</h2>
            <div className="mini rv" id="mini">
              {FL.map((f) => (
                <button className="mt" type="button" style={{ '--c': f.c }} data-pick={f.id} key={f.id}>
                  <Bag c={f.c} src={`bag-${f.id}.png`} />
                  <span className="n">{f.n}</span>
                </button>
              ))}
            </div>
          </div>
          <div className="stage rv">
            <div className="spot" id="spot"></div>
            {/* Filled imperatively (see renderPack) */}
            <div className="slots" id="slots"></div>
            <div className="cta">
              <button type="button" id="packbtn">Pick 3 bags <s>$6.87</s> $5.38</button>
              <small>Mix any three flavours · tap a bag in the circle to swap it</small>
            </div>
          </div>
        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer id="foot" data-hdr="dark">
        <div className="fbag"><Bag c="#d7261e" src="footer-bag.png" /></div>
        <div className="news">
          <h3 className="disp rv">Get the crunch<br />first</h3>
          <div>
            <form className="nf" id="nf" noValidate>
              <input type="email" id="nfe" placeholder="your@email.com" aria-label="Email address" required />
              <button type="submit" aria-label="Subscribe">→</button>
            </form>
            <div className="nmsg" id="nmsg">New flavours, drops and deals. No spam, just snacks.</div>
          </div>
        </div>
        <div className="mq">
          <div className="mq-t" id="mq">
            <span>Crunchy — Salty — Loud —</span>
            <span>Crunchy — Salty — Loud —</span>
          </div>
        </div>
        <div className="fcols">
          <div>
            <a href="#hero" data-go="" className="logo" style={{ marginBottom: 12 }}>
              <Logo>K</Logo>
              <span>KRUNCH<small>Snack co.</small></span>
            </a>
            <p style={{ margin: 0, maxWidth: 280, opacity: 0.75 }}>Thin-cut chips cooked in small batches. Loud on purpose.</p>
          </div>
          <div><h4>Flavours</h4><a href="#flavors" data-go="">All flavours</a><a href="#shop" data-go="">Shop</a><a href="#pack" data-go="">3-Pack deal</a></div>
          <div><h4>Company</h4><a href="#hero" data-go="">Our story</a><a href="#foot">Careers</a><a href="#foot">Press</a></div>
          <div><h4>Follow</h4><a href="#foot">Instagram</a><a href="#foot">TikTok</a><a href="#foot">YouTube</a></div>
        </div>
        <div className="legal">
          <span>© 2026 KRUNCH Snack Co. All rights reserved.</span>
          <span>Demo build: sample copy, placeholder images</span>
        </div>
      </footer>

      {/* ================= MOBILE DOCK + MENU + TOAST ================= */}
      <div className="dock" aria-label="Quick menu">
        <a href="#hero" data-go="" className="logo"><Logo>K</Logo></a>
        <button className="pill" data-snd="" type="button" style={{ background: 'rgba(255,255,255,.1)' }}><i></i><span>Sound off</span></button>
        <button className="pill cartb" type="button" aria-label="Basket" data-go-shop="" style={{ background: 'rgba(255,255,255,.1)' }}>🛒<b data-cart="">0</b></button>
        <button className="pill" type="button" id="menuB" aria-label="Menu" style={{ background: 'rgba(255,255,255,.1)' }}>☰</button>
      </div>
      <div className="sheet" id="sheet" aria-hidden="true">
        <button className="circ cl" type="button" id="menuX" aria-label="Close menu">✕</button>
        {NAV.map(([h, t]) => <a key={h} href={h} data-go="">{t}</a>)}
      </div>
      <div className="toast" id="toast" role="status" aria-live="polite"></div>
    </>
  );
}

/* ------------------------------------------------------------------ */
/* All interactive behaviour. Returns a cleanup function.              */
/* ------------------------------------------------------------------ */
function initKrunch() {
  gsap.registerPlugin(ScrollTrigger);
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => [...document.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ac = new AbortController();
  const on = (el, ev, fn) => el.addEventListener(ev, fn, { signal: ac.signal });
  const tickers = [];
  const addTicker = (fn) => { gsap.ticker.add(fn); tickers.push(fn); };
  let lenis = null, auto, tt, audio = null;

  const ctx = gsap.context(() => {
    /* ---------- image placeholders: load /images/<name> if present ---------- */
    const cache = {};
    function loadPh(root = document) {
      root.querySelectorAll('.ph[data-src]:not([data-ld])').forEach((el) => {
        el.dataset.ld = 1;
        const src = '/images/' + el.dataset.src;
        const p = cache[src] || (cache[src] = new Promise((r) => { const im = new Image(); im.onload = () => r(true); im.onerror = () => r(false); im.src = src; }));
        p.then((ok) => {
          if (!ok || !el.isConnected) return;
          const im = new Image(); im.src = src; im.alt = '';
          el.prepend(im); el.classList.add('has-img');
          [...el.childNodes].forEach((n) => { if (n.nodeType === 3) n.remove(); });
        });
      });
    }

    /* ---------- sound + cart + toast ---------- */
    let soundOn = false, cart = 0;
    function crunch() {
      if (!soundOn) return;
      try {
        audio = audio || new (window.AudioContext || window.webkitAudioContext)();
        const len = audio.sampleRate * 0.18, b = audio.createBuffer(1, len, audio.sampleRate), d = b.getChannelData(0);
        for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3) * (Math.random() < 0.3 ? 1 : 0.3);
        const s = audio.createBufferSource(), f = audio.createBiquadFilter();
        f.type = 'bandpass'; f.frequency.value = 2200 + Math.random() * 1800; f.Q.value = 0.8;
        s.buffer = b; s.connect(f).connect(audio.destination); s.start();
      } catch (e) {}
    }
    $$('[data-snd]').forEach((b) => on(b, 'click', () => {
      soundOn = !soundOn;
      $$('[data-snd]').forEach((x) => { x.classList.toggle('on', soundOn); x.querySelector('span').textContent = 'Sound ' + (soundOn ? 'on' : 'off'); });
      crunch();
    }));
    function toast(t) { const el = $('#toast'); el.textContent = t; el.classList.add('show'); clearTimeout(tt); tt = setTimeout(() => el.classList.remove('show'), 1800); }
    function addCart(n, label) {
      cart += n;
      $$('[data-cart]').forEach((b) => { b.textContent = cart; gsap.fromTo(b, { scale: 1.6 }, { scale: 1, duration: 0.5, ease: 'back.out(3)' }); });
      toast(label); crunch();
    }
    const byId = (id) => FL.find((f) => f.id === id);

    /* ---------- smooth scroll ---------- */
    if (!reduce) {
      lenis = new Lenis({ lerp: 0.09 });
      lenis.on('scroll', ScrollTrigger.update);
      addTicker((t) => lenis.raf(t * 1000));
      gsap.ticker.lagSmoothing(0);
    }
    function go(target) {
      const el = typeof target === 'string' ? $(target) : target;
      if (!el) return;
      lenis ? lenis.scrollTo(el, { duration: 1.4 }) : el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
    }
    on(document, 'click', (e) => {
      const a = e.target.closest('[data-go]');
      if (a) { e.preventDefault(); closeMenu(); go(a.getAttribute('href')); }
      if (e.target.closest('[data-go-shop]')) go('#shop');
    });

    /* ---------- mobile menu ---------- */
    function closeMenu() { $('#sheet').classList.remove('open'); $('#sheet').setAttribute('aria-hidden', 'true'); }
    on($('#menuB'), 'click', () => { $('#sheet').classList.add('open'); $('#sheet').setAttribute('aria-hidden', 'false'); });
    on($('#menuX'), 'click', closeMenu);

    /* ---------- HERO chapters ---------- */
    const hb = $$('#hbags .bag');
    let cur = 0, heroST = null;
    function setCh(i, instant) {
      if (i === cur && !instant) return;
      const prev = cur; cur = i; const c = CH[i];
      const swap = () => {
        $('#hce').textContent = `Chapter ${pad(i + 1)} — ${c[0]}`; $('#hct').innerHTML = c[1]; $('#hcp').textContent = c[2];
        $('#hcn').textContent = $('#hpn').textContent = $('#hbn').textContent = pad(i + 1);
        $('#bignum').textContent = pad(i + 1); $('#hpf').style.width = (i + 1) * 20 + '%';
        $('#hero').style.setProperty('--hc', HERO_BAGS[i].bg);
      };
      if (reduce || instant) { swap(); hb.forEach((b, k) => (b.style.opacity = k === i ? 1 : 0)); return; }
      gsap.to('.hc-a', { y: -24, opacity: 0, duration: 0.22, stagger: 0.03, onComplete: () => { swap(); gsap.fromTo('.hc-a', { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, stagger: 0.06, ease: 'power3.out' }); } });
      gsap.fromTo('#bignum', { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1, duration: 0.6 });
      $('#hero').style.setProperty('--hc', HERO_BAGS[i].bg);
      const dir = i > prev ? 1 : -1;
      gsap.to(hb[prev], { y: -140 * dir, rotation: -25 * dir, scale: 0.75, opacity: 0, duration: 0.6, ease: 'power2.in' });
      gsap.fromTo(hb[i], { y: 160 * dir, rotation: 25 * dir, scale: 0.75, opacity: 0 }, { y: 0, rotation: -6, scale: 1, opacity: 1, duration: 0.9, delay: 0.15, ease: 'back.out(1.5)' });
      crunch();
    }
    hb.forEach((b, k) => { if (k) b.style.opacity = 0; else gsap.set(b, { rotation: -6 }); });
    if (!reduce) {
      heroST = ScrollTrigger.create({
        trigger: '#hero', start: 'top top', end: '+=400%', pin: true, scrub: true,
        onUpdate: (s) => {
          setCh(Math.min(4, Math.floor(s.progress * 5)));
          gsap.set('.crumb', { y: (k) => -s.progress * (80 + k * 60) });
          gsap.set('#bignum', { x: -s.progress * 60 });
        },
      });
    }
    const chTo = (i) => {
      i = Math.max(0, Math.min(4, i));
      if (heroST) { const y = heroST.start + ((heroST.end - heroST.start) * (i + 0.5)) / 5; lenis ? lenis.scrollTo(y, { duration: 1 }) : scrollTo({ top: y, behavior: 'smooth' }); }
      else setCh(i);
    };
    on($('#hup'), 'click', () => chTo(cur - 1));
    on($('#hdn'), 'click', () => (cur === 4 ? go('#flavors') : chTo(cur + 1)));

    /* ---------- FLAVOUR arc ---------- */
    const fcs = $$('.fc'), dots = $$('#fdots i'), fs = $('#flavors');
    let act = 0;
    function arc(instant) {
      const W = Math.max(90, Math.min(innerWidth * 0.13, 210)), n = FL.length;
      fcs.forEach((el, i) => {
        let o = i - act; if (o > n / 2) o -= n; if (o < -n / 2) o += n; const a = Math.abs(o);
        gsap.to(el, { xPercent: -50, yPercent: -50, x: o * W, y: a * a * W * 0.12, rotation: o * 9, scale: 1.25 - a * 0.14, zIndex: 20 - a, opacity: a > 3 ? 0 : 1, duration: instant ? 0 : 0.85, ease: 'power3.out' });
      });
      dots.forEach((d, i) => d.classList.toggle('on', i === act));
      fs.style.setProperty('--fc', FL[act].c);
      const nm = $('#fname'); nm.textContent = FL[act].n; $('#fnum').textContent = pad(act + 1);
      if (!instant) gsap.fromTo([nm, '#fnum'], { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out', stagger: 0.05 });
    }
    const setAct = (i) => { act = (i + FL.length) % FL.length; arc(); };
    const startAuto = () => { clearInterval(auto); if (!reduce) auto = setInterval(() => setAct(act + 1), 3400); };
    on($('#fprev'), 'click', () => { setAct(act - 1); startAuto(); });
    on($('#fnext'), 'click', () => { setAct(act + 1); startAuto(); });
    fcs.forEach((el) => {
      on(el, 'click', () => { const i = +el.dataset.i; i === act ? addCart(1, FL[i].n + ' added') : setAct(i); startAuto(); });
      on(el, 'keydown', (e) => { if (e.key === 'Enter') el.click(); });
    });
    on($('#fadd'), 'click', () => addCart(1, FL[act].n + ' added'));
    let sx = null;
    on(fs, 'pointerdown', (e) => (sx = e.clientX));
    on(fs, 'pointerup', (e) => { if (sx !== null && Math.abs(e.clientX - sx) > 40) { setAct(act + (e.clientX < sx ? 1 : -1)); startAuto(); } sx = null; });
    on(window, 'keydown', (e) => {
      const r = fs.getBoundingClientRect();
      if (r.top < innerHeight / 2 && r.bottom > innerHeight / 2) { if (e.key === 'ArrowRight') setAct(act + 1); if (e.key === 'ArrowLeft') setAct(act - 1); }
    });
    on(fs, 'mouseenter', () => clearInterval(auto));
    on(fs, 'mouseleave', startAuto);
    on(window, 'resize', () => arc(true));

    /* ---------- SHOP grid ---------- */
    on($('#grid'), 'click', (e) => {
      const b = e.target.closest('[data-add]'); if (!b) return;
      const f = byId(b.dataset.add); addCart(1, f.n + ' added');
      const bag = b.closest('.card').querySelector('.bag');
      gsap.fromTo(bag, { y: -30, rotation: 12 }, { y: 0, rotation: 0, duration: 0.7, ease: 'elastic.out(1,.4)' });
    });
    on($('#chips'), 'click', (e) => {
      const b = e.target.closest('button'); if (!b) return;
      $$('#chips button').forEach((x) => x.classList.toggle('on', x === b));
      const f = b.dataset.f;
      $$('.card').forEach((c) => c.classList.toggle('hide', f !== 'all' && c.dataset.t !== f));
      gsap.fromTo('.card:not(.hide)', { y: 30, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.04, duration: 0.5 });
      ScrollTrigger.refresh();
    });

    /* ---------- 3-PACK ---------- */
    let picks = [];
    function renderPack(popIdx) {
      $('#slots').innerHTML = [0, 1, 2].map((i) => {
        const f = picks[i] && byId(picks[i]);
        return f ? `<button type="button" class="slot full" data-slot="${i}" aria-label="Remove ${f.n}">${bagHTML(f)}<span class="x">✕</span></button>` : `<div class="slot">${i + 1}</div>`;
      }).join('');
      loadPh($('#slots'));
      const left = 3 - picks.length, b = $('#packbtn');
      b.classList.toggle('ready', !left);
      b.innerHTML = left === 3 ? 'Pick 3 bags <s>$6.87</s> $5.38' : left ? `Pick ${left} more <s>$6.87</s> $5.38` : 'Add to basket <s>$6.87</s> $5.38';
      $$('.mt').forEach((m) => m.classList.toggle('dis', !left));
      gsap.to('#spot', { opacity: picks.length / 3, scale: 0.6 + picks.length * 0.15, duration: 0.6 });
      if (popIdx != null) {
        const s = $(`[data-slot="${popIdx}"] .bag`);
        s && gsap.fromTo(s, { y: -120, scale: 0.4, rotation: -30, opacity: 0 }, { y: 0, scale: 1, rotation: 0, opacity: 1, duration: 0.8, ease: 'back.out(1.8)' });
      }
    }
    on($('#mini'), 'click', (e) => { const m = e.target.closest('[data-pick]'); if (!m || picks.length >= 3) return; picks.push(m.dataset.pick); renderPack(picks.length - 1); crunch(); });
    on($('#slots'), 'click', (e) => { const s = e.target.closest('[data-slot]'); if (!s) return; picks.splice(+s.dataset.slot, 1); renderPack(); });
    on($('#packbtn'), 'click', () => {
      if (picks.length < 3) { toast(`Pick ${3 - picks.length} more bag${3 - picks.length > 1 ? 's' : ''}`); return; }
      addCart(3, '3-pack added · you saved $1.49'); picks = []; renderPack();
    });
    renderPack();

    /* ---------- newsletter ---------- */
    on($('#nf'), 'submit', (e) => {
      e.preventDefault();
      const v = $('#nfe').value.trim(), m = $('#nmsg');
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) { m.textContent = 'That email looks off. Try again?'; return; }
      m.textContent = 'You are on the list. Demo only: nothing was sent.'; $('#nfe').value = ''; crunch();
    });

    /* ---------- header theme + active nav ---------- */
    $$('[data-hdr]').forEach((sec) => ScrollTrigger.create({
      trigger: sec, start: 'top 50px', end: 'bottom 50px',
      onToggle: (s) => { if (s.isActive) ['#hdr', '.dock'].forEach((q) => $(q).classList.toggle('light', sec.dataset.hdr === 'light')); },
    }));
    ['hero', 'flavors', 'shop', 'pack', 'foot'].forEach((id) => ScrollTrigger.create({
      trigger: '#' + id, start: 'top 50%', end: 'bottom 50%',
      onToggle: (s) => { if (s.isActive) $$('.nav a').forEach((a) => a.classList.toggle('on', a.getAttribute('href') === '#' + id)); },
    }));

    /* ---------- scroll reveals + marquee ---------- */
    if (!reduce) {
      $$('.rv').forEach((el) => gsap.from(el, { y: 70, opacity: 0, duration: 1.1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 88%' } }));
      gsap.set('.card', { y: 90, opacity: 0, rotation: 4 });
      ScrollTrigger.batch('.card', { start: 'top 92%', onEnter: (b) => gsap.to(b, { y: 0, opacity: 1, rotation: 0, stagger: 0.07, duration: 0.9, ease: 'power3.out' }) });
      gsap.from('.fbag', { y: 120, rotation: -10, scrollTrigger: { trigger: '#foot', start: 'top bottom', end: 'top 30%', scrub: true } });
      gsap.from('#flavors .fname', { scale: 0.7, scrollTrigger: { trigger: '#flavors', start: 'top bottom', end: 'top top', scrub: true } });
      const mq = gsap.to('#mq', { xPercent: -50, repeat: -1, duration: 26, ease: 'none' });
      let ts = 1;
      lenis && lenis.on('scroll', (e) => { ts = 1 + Math.min(Math.abs(e.velocity) / 5, 6); });
      addTicker(() => { mq.timeScale(mq.timeScale() + (ts - mq.timeScale()) * 0.1); ts += (1 - ts) * 0.05; });
    }

    /* ---------- INTRO ---------- */
    loadPh();
    arc(true);
    function heroIn() {
      gsap.from('.hbag', { y: 200, rotation: 20, opacity: 0, duration: 1.2, ease: 'back.out(1.4)' });
      gsap.from('.hc-a,.prog,.hside,.hbot', { y: 50, opacity: 0, duration: 0.9, stagger: 0.08, ease: 'power3.out', delay: 0.15 });
      gsap.from('#bignum', { scale: 1.4, opacity: 0, duration: 1.4, ease: 'power3.out' });
      gsap.from('.hdr', { y: -80, opacity: 0, duration: 0.8, delay: 0.2 });
    }
    function endIntro() {
      $('#intro').style.display = 'none';
      document.documentElement.classList.remove('locked');
      lenis && lenis.start(); startAuto(); ScrollTrigger.refresh();
    }
    if (reduce) { $('#intro').style.display = 'none'; startAuto(); }
    else {
      document.documentElement.classList.add('locked'); lenis && lenis.stop();
      const o = { v: 0 }, tl = gsap.timeline({ onComplete: endIntro });
      tl.to(o, { v: 100, duration: 2.4, ease: 'power2.inOut', onUpdate: () => ($('#cnt').textContent = String(Math.round(o.v)).padStart(3, '0')) }, 0)
        .to('#intro .glow', { scale: 1.5, opacity: 1, duration: 2.4, ease: 'power2.inOut' }, 0)
        .to('#intro', { backgroundColor: '#ffc72c', duration: 0.2 }, 2.3)
        .to('#intro .glow', { scale: 6, opacity: 0, duration: 0.5 }, 2.4)
        .to('#intro .cnt,#intro .ilogo,#intro .skip', { opacity: 0, duration: 0.2 }, 2.5)
        .set('#intro', { backgroundColor: '#b80f25' }, 2.7)
        .fromTo('#intro .burst', { x: 0, y: 0, scale: 0, rotation: 0, opacity: 1 }, { x: () => gsap.utils.random(-0.62, 0.62) * innerWidth, y: () => gsap.utils.random(-0.6, 0.6) * innerHeight, scale: () => gsap.utils.random(0.6, 2.2), rotation: () => gsap.utils.random(-400, 400), duration: 1.1, ease: 'expo.out', stagger: 0.006 }, 2.7)
        .to('#intro .burst', { y: '+=160', opacity: 0, duration: 0.6, ease: 'power1.in' }, 3.5)
        .to('#intro', { clipPath: 'circle(0% at 50% 50%)', duration: 0.9, ease: 'power3.inOut' }, 3.6)
        .add(heroIn, 3.9);
      on($('#skip'), 'click', () => tl.progress(1));
    }
  });

  return () => {
    ac.abort();
    clearInterval(auto);
    clearTimeout(tt);
    tickers.forEach((fn) => gsap.ticker.remove(fn));
    ctx.revert();
    lenis && lenis.destroy();
    audio && audio.close();
    document.documentElement.classList.remove('locked');
  };
}
