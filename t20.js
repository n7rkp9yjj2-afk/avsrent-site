/* ==========================================================================
   Theme "Warsztat" (2026-12): scroll scenes + bike bell. Shared by avsrent.pl
   and avsserwis.pl — keep both copies identical.

   - T20.rent(host):  Coswheel T20 (our rental bike, drawn from the gallery
     photos) assembles in the fixed page background while the visitor
     scrolls: wheels, swingarm, rack, frame, main battery, cockpit, seat,
     drivetrain, then the second battery on the rack over the rear wheel.
   - T20.serwis(host): a wheel gets built: hub, rim, 36 spokes laced every
     4th hole, truing, tyre, disc + caliper on the fork, then it spins.
   - T20.bells(selector): a bike bell on "call" buttons (rings on hover/click,
     synthesized "dzyń-dzyń" on click; no audio file).
   Auto-init on DOMContentLoaded: #t20 -> rent, #kolo -> serwis, bells on
   tel: buttons. prefers-reduced-motion: the scene is drawn finished, static.
   ========================================================================== */
const T20 = (() => {
  const RM = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const onScroll = f => {                                   // one update per frame
    let q = false;
    const run = () => { q = false; f(); };
    const req = () => { if (!q) { q = true; requestAnimationFrame(run); } };
    if (!RM) addEventListener('scroll', req, { passive: true });
    addEventListener('resize', req); f();
  };
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const ease = t => 1 - Math.pow(1 - t, 3);
  const rad = d => d * Math.PI / 180;
  const pt = (cx, cy, r, a) => [(cx + r * Math.cos(rad(a))).toFixed(2), (cy + r * Math.sin(rad(a))).toFixed(2)];

  // ---------- shared wheel (fat 20" tire, 36 spokes, tangential lacing) ----------
  function spokes(cx, cy, hubR, rimR, n = 36, color = '#a3a8ad', w = .7) {
    let s = '';
    for (let i = 0; i < n; i++) {
      const a = i * 360 / n, off = (i % 2 ? 1 : -1) * 44;          // 3-cross look
      const [x1, y1] = pt(cx, cy, hubR, a), [x2, y2] = pt(cx, cy, rimR, a + off);
      s += `<line class="sp" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}"/>`;
    }
    return s;
  }
  function rotor(cx, cy, r) {
    let holes = '';
    for (let i = 0; i < 12; i++) { const [x, y] = pt(cx, cy, r - 2.2, i * 30 + 15); holes += `<circle cx="${x}" cy="${y}" r=".9" fill="#5a5f64"/>`; }
    let arms = '';
    for (let i = 0; i < 6; i++) { const [x, y] = pt(cx, cy, r - 4, i * 60); arms += `<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="#7d8287" stroke-width="2"/>`; }
    return `<g class="rotor"><circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#c3c7cb" stroke-width="4"/>${holes}${arms}</g>`;
  }
  function wheel(cx, cy, motor) {
    const hubR = motor ? 15 : 7;
    const hub = motor
      ? `<circle cx="${cx}" cy="${cy}" r="15" fill="#2b2e31"/><circle cx="${cx}" cy="${cy}" r="11" fill="none" stroke="#4a4f54" stroke-width="1.5"/><circle cx="${cx}" cy="${cy}" r="3" fill="#8b9096"/>`
      : `<circle cx="${cx}" cy="${cy}" r="7" fill="#3a3e42"/><circle cx="${cx}" cy="${cy}" r="2.5" fill="#9aa0a6"/>`;
    return `<g class="spin" data-c="${cx} ${cy}">
      <circle cx="${cx}" cy="${cy}" r="56" fill="none" stroke="#17181a" stroke-width="16"/>
      <circle cx="${cx}" cy="${cy}" r="62.6" fill="none" stroke="#17181a" stroke-width="4.5" stroke-dasharray="4.2 3.1"/>
      <circle cx="${cx}" cy="${cy}" r="50.5" fill="none" stroke="#2d2f32" stroke-width="1"/>
      <circle cx="${cx}" cy="${cy}" r="46" fill="none" stroke="#26292c" stroke-width="4.5"/>
      <circle cx="${cx}" cy="${cy}" r="43.2" fill="none" stroke="#50555a" stroke-width=".8"/>
      ${spokes(cx, cy, hubR, 43)}
      ${rotor(cx, cy, 17)}
      ${hub}
    </g>`;
  }
  // tube with outline + highlight, so the frame reads as metal, not as lines
  const tube = (d, w, fill = '#71767c') => `<path d="${d}" fill="none" stroke="#3b3f44" stroke-width="${w + 2.2}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${fill}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="#a9aeb3" stroke-width="${Math.max(.8, w * .22)}" stroke-linecap="round" opacity=".7" transform="translate(-.6,-${(w * .22).toFixed(1)})"/>`;

  // ---------- Coswheel T20, side view, facing right. ground y=240 ----------
  const R = [92, 176], F = [322, 176], B = [204, 192];
  function bikeSVG() {
    const coil = (() => { let d = 'M182 112'; for (let i = 0; i < 9; i++) { d += ` L${i % 2 ? 186 : 175} ${116 + i * 6.4}`; } return d; })();
    return `
<svg class="t20" viewBox="-10 0 440 250" xmlns="http://www.w3.org/2000/svg">
 <defs>
  <linearGradient id="tank" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9ca1a7"/><stop offset=".45" stop-color="#787d83"/><stop offset="1" stop-color="#55595e"/></linearGradient>
  <radialGradient id="beam" cx="0" cy=".5" r="1"><stop offset="0" stop-color="#fff6c8" stop-opacity=".9"/><stop offset="1" stop-color="#fff6c8" stop-opacity="0"/></radialGradient>
 </defs>
 <ellipse class="shadow" cx="207" cy="241" rx="150" ry="5" fill="#000" opacity=".18"/>
 <g class="part" data-at=".00" data-from="-260 0"><g class="wR">${wheel(R[0], R[1], true)}</g>
</g>
 <g class="part" data-at=".05" data-from="-260 0"><g class="wF">${wheel(F[0], F[1], false)}</g>
</g>

 <!-- rear swingarm, shock, kickstand, fender -->
 <g class="part" data-at=".14" data-from="0 120">
   ${tube(`M${B[0] - 4} ${B[1] - 8} L${R[0]} ${R[1]}`, 7)}
   ${tube(`M192 134 L${R[0] + 4} ${R[1] - 3}`, 6)}
   <!-- rear caliper bolted to the stay -->
   <path d="M${R[0] + 4} ${R[1] - 9} L${R[0] + 20} ${R[1] - 18} L${R[0] + 22} ${R[1] - 9} L${R[0] + 9} ${R[1] - 3} Z" fill="#3a3e42"/>
   <g transform="rotate(-50 ${R[0]} ${R[1]})"><rect x="${R[0] + 13}" y="${R[1] - 6.5}" width="8.5" height="13" rx="2.2" fill="#d4302b" stroke="#8f1f1b" stroke-width=".6"/></g>
   <circle cx="${R[0] + 17}" cy="${R[1] - 12}" r="1.2" fill="#c9ccd0"/>
   <line x1="181" y1="106" x2="180" y2="176" stroke="#c9ccd0" stroke-width="4" stroke-linecap="round"/>
   <path d="${coil}" fill="none" stroke="#d4302b" stroke-width="3" stroke-linejoin="round"/>
   <path d="M174 187 L128 186 L127 181" fill="none" stroke="#2a2d30" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
   <path d="M141 118 A72 72 0 0 0 21 168" fill="none" stroke="#202326" stroke-width="5.5" stroke-linecap="round"/>
   <line x1="${R[0]}" y1="${R[1]}" x2="58" y2="118" stroke="#3a3e42" stroke-width="1.4"/>
   <rect x="22" y="160" width="5" height="9" rx="1.5" fill="#d4302b" transform="rotate(-80 24 164)"/>
 </g>

 <!-- main frame: seat tube, down tube, cradle -->
 <g class="part" data-at=".22" data-from="0 -140">
   ${tube('M190 102 L204 190', 7)}
   ${tube('M303 102 L248 186 Q244 194 234 194 L206 194', 8)}
 </g>

 <!-- finned box in the lower frame (part of the frame, as on the photos) -->
 <g class="part" data-at=".22" data-from="0 -140">
   <rect x="209" y="152" width="42" height="34" rx="4" fill="#1b1d1f" stroke="#3b3f44"/>
   ${Array.from({ length: 9 }, (_, i) => `<line x1="${214 + i * 4.2}" y1="157" x2="${214 + i * 4.2}" y2="181" stroke="#34383c" stroke-width="1.6"/>`).join('')}
 </g>

 <!-- rear rack over the rear wheel -->
 <g class="part" data-at=".18" data-from="-120 0">
   <path d="M60 99 H170" stroke="#25282b" stroke-width="3.4" stroke-linecap="round"/>
   <path d="M64 103.5 H160" stroke="#25282b" stroke-width="1.6" stroke-linecap="round"/>
   <path d="M72 100 L${R[0] + 1} ${R[1] - 3} M124 100 L${R[0] + 3} ${R[1] - 3}" stroke="#25282b" stroke-width="2.4" stroke-linecap="round"/>
   <path d="M60 99 V93" stroke="#25282b" stroke-width="2.4" stroke-linecap="round"/>
 </g>

 <!-- second battery: black rectangular case on the rack, slides in from behind -->
 <g class="part bat2" data-at=".62" data-from="-170 0">
   <rect x="66" y="78" width="90" height="19" rx="3.5" fill="#161718" stroke="#000" stroke-width="1"/>
   <rect x="66" y="78" width="90" height="4" rx="2" fill="#2c2f32"/>
   <line x1="72" y1="88.5" x2="128" y2="88.5" stroke="#26292c" stroke-width="1"/>
   <circle cx="142" cy="88" r="3" fill="#2f3337" stroke="#55595e" stroke-width=".8"/><line x1="142" y1="86.4" x2="142" y2="89.6" stroke="#8b9096" stroke-width=".9"/>
   ${[0, 1, 2, 3].map(i => `<rect x="${96 + i * 5}" y="92" width="3.4" height="1.8" rx=".6" fill="#3ddc84"/>`).join('')}
   <rect x="63" y="96.5" width="96" height="2.4" rx="1" fill="#2a2d30"/>
   <rect class="bat2-glow" x="61" y="73" width="100" height="29" rx="6" fill="none" stroke="#FFC400" stroke-width="3" opacity="0"/>
   <text class="bat2-label" x="111" y="68" text-anchor="middle" font-family="monospace" font-size="9" font-weight="700" fill="#FFC400" opacity="0">+35 Ah</text>
 </g>

 <!-- tank = main battery -->
 <g class="part bat1" data-at=".32" data-from="0 -160">
   <path d="M178 80 H300 Q308 80 308 88 V96 Q308 104 300 104 H178 A12 12 0 0 1 178 80 Z" fill="url(#tank)" stroke="#3b3f44" stroke-width="1.2"/>
   <path d="M184 83.5 H298" stroke="#c4c8cc" stroke-width="1.2" opacity=".8"/>
   <text x="242" y="96" text-anchor="middle" font-family="Arial, sans-serif" font-size="7.5" letter-spacing="2.2" fill="#e4e6e8" opacity=".85">COSWHEEL</text>
   <circle cx="178" cy="92" r="12" fill="#2f3337"/><circle cx="173.5" cy="92" r="4" fill="#d4302b"/><circle cx="172.6" cy="90.8" r="1.2" fill="#ff8a80"/>
   <rect class="bat1-glow" x="164" y="76" width="148" height="32" rx="14" fill="none" stroke="#FFC400" stroke-width="3" opacity="0"/>
 </g>

 <!-- head tube, fork, cockpit, light -->
 <g class="part" data-at=".42" data-from="140 -60">
   ${tube('M300 70 L309 104', 9, '#686d73')}
   <line x1="309" y1="104" x2="315" y2="134" stroke="#cfd2d5" stroke-width="6" stroke-linecap="round"/>
   <!-- front caliper bolted to the back of the fork leg -->
   <path d="M${F[0] - 3} ${F[1] - 22} L${F[0] - 16} ${F[1] - 20} L${F[0] - 14} ${F[1] - 8} L${F[0] - 2} ${F[1] - 10} Z" fill="#3a3e42"/>
   <g transform="rotate(-130 ${F[0]} ${F[1]})"><rect x="${F[0] + 13}" y="${F[1] - 6.5}" width="8.5" height="13" rx="2.2" fill="#d4302b" stroke="#8f1f1b" stroke-width=".6"/></g>
   <circle cx="${F[0] - 6}" cy="${F[1] - 18}" r="1.2" fill="#c9ccd0"/>
   <line x1="315" y1="132" x2="${F[0]}" y2="${F[1]}" stroke="#202326" stroke-width="8.5" stroke-linecap="round"/>
   <rect x="303" y="100" width="14" height="6" rx="2" fill="#2a2d30" transform="rotate(14 310 103)"/>
   <path d="M300 70 L298 52" stroke="#25282b" stroke-width="5" stroke-linecap="round"/>
   <path d="M298 52 L293 42 L270 40" fill="none" stroke="#25282b" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>
   <rect x="264" y="37" width="14" height="6.4" rx="3" fill="#121314"/>
   <path d="M281 41 L268 50" stroke="#3a3e42" stroke-width="1.6" stroke-linecap="round"/>
   <rect x="288" y="44" width="11" height="7" rx="1.5" fill="#121314" transform="rotate(-12 293 47)"/>
   <path d="M290 46 C330 52 326 92 306 98" fill="none" stroke="#111" stroke-width="1.3"/>
   <path d="M294 48 C338 60 334 110 312 112" fill="none" stroke="#111" stroke-width="1.1"/>
   <polygon class="beam" points="315,76 430,54 430,104" fill="url(#beam)" opacity="0"/>
   <circle cx="313" cy="78" r="5.5" fill="#1c1e20"/><circle class="lamp" cx="315" cy="78" r="3.2" fill="#8b9096"/>
 </g>

 <!-- seat -->
 <g class="part" data-at=".50" data-from="0 -120">
   <line x1="188" y1="80" x2="186" y2="60" stroke="#c9ccd0" stroke-width="4.2" stroke-linecap="round"/>
   <path d="M180 61 l2 -3 l2 3 l2 -3 l2 3" fill="none" stroke="#2a2d30" stroke-width="1.2"/>
   <path d="M160 54 Q166 47 186 48 L206 51 Q212 55 205 58 L176 60 Q160 61 160 54 Z" fill="#17181a"/>
   <path d="M166 51 Q180 47.5 204 51" fill="none" stroke="#3b3f44" stroke-width="1"/>
 </g>

 <!-- drivetrain -->
 <g class="part" data-at=".56" data-from="0 60">
   <path class="chain" d="M${B[0]} ${B[1] - 14} L${R[0]} ${R[1] - 8} M${R[0]} ${R[1] + 8} L${B[0]} ${B[1] + 14}" stroke="#4c5156" stroke-width="2.2" stroke-dasharray="2.2 1.4" fill="none"/>
   <circle cx="${R[0]}" cy="${R[1]}" r="8" fill="none" stroke="#6b7076" stroke-width="2.4"/>
   <circle cx="${B[0]}" cy="${B[1]}" r="13.5" fill="#2d3034" stroke="#6b7076" stroke-width="1.4"/>
   <circle cx="${B[0]}" cy="${B[1]}" r="15" fill="none" stroke="#6b7076" stroke-width="2" stroke-dasharray="1.6 1.6"/>
   <g class="crank" data-c="${B[0]} ${B[1]}">
     <line x1="${B[0]}" y1="${B[1]}" x2="${B[0]}" y2="${B[1] + 24}" stroke="#2a2d30" stroke-width="4.5" stroke-linecap="round"/>
     <rect x="${B[0] - 7}" y="${B[1] + 22}" width="14" height="5" rx="1.5" fill="#1b1d1f"/>
   </g>
   <circle cx="${B[0]}" cy="${B[1]}" r="3.5" fill="#9aa0a6"/>
 </g>
</svg>`;
  }

  // page progress: assembly finishes at 80% of the page so the end is seen before the footer
  const pageP = () => RM ? 1 : clamp(scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight) / .8);
  // ---------- RENT: T20 assembles and rides in the page background while the visitor scrolls ----------
  function rent(host) {
    host.innerHTML = '<div class="bg-art"></div>';
    const stage = host.querySelector('.bg-art');
    stage.innerHTML = bikeSVG();
    const svg = stage.querySelector('svg');
    // highlights stay at full strength, the bike itself is ghosted behind the content
    const fx = document.createElementNS('http://www.w3.org/2000/svg', 'g'); svg.appendChild(fx);
    ['.bat1-glow', '.bat2-glow', '.bat2-label', '.beam'].forEach(q => fx.appendChild(svg.querySelector(q)));
    const parts = [...svg.querySelectorAll('.part')];
    const wheels = [...svg.querySelectorAll('.spin')];
    const crank = svg.querySelector('.crank'), chain = svg.querySelector('.chain');
    const g1 = svg.querySelector('.bat1-glow'), g2 = svg.querySelector('.bat2-glow'), l2 = svg.querySelector('.bat2-label');
    const beam = svg.querySelector('.beam'), lamp = svg.querySelector('.lamp');
    const f = () => {
      const W = stage.clientWidth, bw = svg.clientWidth;
      if (!W || !bw) return;                                     // hidden (other skin)
      const GH = parseFloat(getComputedStyle(host).getPropertyValue('--ghost')) || .35;
      const p = pageP();
      const narrow = bw > W * .62;
      const x0 = narrow ? (W - bw) / 2 - W * .12 : -bw * .1;
      const x = narrow ? x0 + p * W * .24 : x0 + p * (W - bw * .8);
      svg.style.transform = `translateX(${x}px)`;
      const scale = bw / 440, dist = (x - x0) / scale;
      const ang = dist / 64 * 180 / Math.PI;                    // real rolling: tire r = 64
      wheels.forEach(w => { const [cx, cy] = w.dataset.c.split(' '); w.setAttribute('transform', `rotate(${ang.toFixed(1)} ${cx} ${cy})`); });
      const [bx, by] = crank.dataset.c.split(' ');
      crank.setAttribute('transform', `rotate(${(ang / 2.6).toFixed(1)} ${bx} ${by})`);
      chain.style.strokeDashoffset = -dist * .12;
      parts.forEach(el => {
        const t = ease(clamp((p - +el.dataset.at) / .09));
        const [dx, dy] = el.dataset.from.split(' ').map(Number);
        el.setAttribute('transform', `translate(${(dx * (1 - t)).toFixed(1)} ${(dy * (1 - t)).toFixed(1)})`);
        el.style.opacity = t * GH;
      });
      const pulse = (a, b) => { const t = clamp((p - a) / (b - a)); return t > 0 && t < 1 ? Math.sin(t * Math.PI) : 0; };
      g1.setAttribute('opacity', pulse(.38, .52));
      g2.setAttribute('opacity', pulse(.68, .84));
      l2.setAttribute('opacity', clamp((p - .68) / .04) * (1 - clamp((p - .86) / .06)));
      const on = clamp((p - .86) / .05);
      beam.setAttribute('opacity', on * .8); lamp.setAttribute('fill', on > .5 ? '#fff6c8' : '#8b9096');
    };
    onScroll(f);
    return f;
  }

  // ---------- SERWIS: a wheel gets built (hub → rim → 36 spokes → truing → tire → brake → spin) ----------
  function serwis(host) {
    host.innerHTML = '<div class="bg-art"></div>';
    const stage = host.querySelector('.bg-art');
    const C = 160;
    stage.innerHTML = `<svg class="kolo" viewBox="0 0 320 320" xmlns="http://www.w3.org/2000/svg">
      <g class="all" data-c="${C} ${C}">
       <g class="tire" opacity="0"><circle cx="${C}" cy="${C}" r="138" fill="none" stroke="#2a2c2f" stroke-width="34" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1" class="tire-p"/>
        <g class="knobs" opacity="0"><circle cx="${C}" cy="${C}" r="154" fill="none" stroke="#2a2c2f" stroke-width="8" stroke-dasharray="9 7"/>
         <circle cx="${C}" cy="${C}" r="155.5" fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="9 7" opacity=".55"/>
         <circle cx="${C}" cy="${C}" r="121.5" fill="none" stroke="currentColor" stroke-width="1" opacity=".45"/>
         <circle cx="${C}" cy="${C}" r="132" fill="none" stroke="currentColor" stroke-width=".8" opacity=".18"/></g></g>
       <g class="rimg"><circle class="rim" cx="${C}" cy="${C}" r="112" fill="none" stroke="currentColor" stroke-width="9" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/>
        <circle class="rim2" cx="${C}" cy="${C}" r="106" fill="none" stroke="currentColor" stroke-width="1.2" opacity="0"/></g>
       <g class="sps">${spokes(C, C, 17, 106, 36, 'currentColor', 1.3)}</g>
       <g class="rot" opacity="0">${rotor(C, C, 40)}</g>
       <g class="hub"><circle cx="${C}" cy="${C}" r="18" fill="#2b2e31" stroke="currentColor" stroke-width="2"/><circle cx="${C}" cy="${C}" r="5" fill="#9aa0a6"/></g>
      </g>
      <!-- fork leg (static): caliper is bolted to the fork, the disc spins through it -->
      <g class="cal" opacity="0">
        <path d="M${C} ${C} L${C + 26} -20" stroke="currentColor" stroke-width="17" stroke-linecap="round" opacity=".9"/>
        <path d="M${C} ${C} L${C + 26} -20" stroke="#2a2d30" stroke-width="14" stroke-linecap="round"/>
        <path d="M${C - 2} ${C - 8} L${C + 22} -16" stroke="#4a4f54" stroke-width="2.5" stroke-linecap="round"/>
        <!-- post-mount bracket on the back of the fork, 2 bolts -->
        <path d="M${C + 3} ${C - 58} L${C + 24} ${C - 62} L${C + 34} ${C - 26} L${C + 8} ${C - 22} Z" fill="#3a3e42" stroke="#1b1d1f" stroke-width="1"/>
        <circle cx="${C + 9}" cy="${C - 51}" r="3" fill="#c9ccd0" stroke="#1b1d1f" stroke-width=".8"/><circle cx="${C + 11}" cy="${C - 31}" r="3" fill="#c9ccd0" stroke="#1b1d1f" stroke-width=".8"/>
        <!-- caliper body straddling the disc edge (r=40) -->
        <g transform="rotate(-58 ${C} ${C})">
          <rect x="${C + 30}" y="${C - 15}" width="19" height="30" rx="5" fill="#d4302b" stroke="#8f1f1b" stroke-width="1"/>
          <line x1="${C + 39.5}" y1="${C - 11}" x2="${C + 39.5}" y2="${C + 11}" stroke="#8f1f1b" stroke-width="1.4"/>
          <circle cx="${C + 34}" cy="${C - 8}" r="1.9" fill="#c9ccd0"/><circle cx="${C + 34}" cy="${C + 8}" r="1.9" fill="#c9ccd0"/>
        </g>
        <!-- dropout + axle nut -->
        <circle cx="${C}" cy="${C}" r="10" fill="#2a2d30" stroke="currentColor" stroke-width="1.2"/>
        <polygon points="${[0, 60, 120, 180, 240, 300].map(a => pt(C, C, 5.5, a).join(',')).join(' ')}" fill="#9aa0a6"/>
      </g>
    </svg>`;
    const svg = stage.querySelector('svg');
    const all = svg.querySelector('.all'), hub = svg.querySelector('.hub'), rim = svg.querySelector('.rim'), rim2 = svg.querySelector('.rim2');
    const sps = [...svg.querySelectorAll('.sp')], tireG = svg.querySelector('.tire'), tireP = svg.querySelector('.tire-p'), knobs = svg.querySelector('.knobs');
    const rot = svg.querySelector('.rot'), cal = svg.querySelector('.cal');
    // lacing order like a real wheel builder: every 4th hole, 4 passes
    const order = []; for (let k = 0; k < 4; k++) for (let i = k; i < 36; i += 4) order.push(i);
    sps.forEach(s => { const L = Math.hypot(s.x2.baseVal.value - s.x1.baseVal.value, s.y2.baseVal.value - s.y1.baseVal.value); s.style.strokeDasharray = L; s.style.strokeDashoffset = L; s.dataset.l = L; });
    const f = () => {
      if (!host.clientWidth) return;                            // hidden (other skin)
      const p = pageP();
      hub.style.opacity = ease(clamp(p / .06));
      hub.setAttribute('transform', `translate(${C} ${C}) scale(${.4 + .6 * ease(clamp(p / .06))}) translate(-${C} -${C})`);
      rim.style.strokeDashoffset = 1 - ease(clamp((p - .06) / .1));
      rim2.setAttribute('opacity', clamp((p - .14) / .03));
      const sp = clamp((p - .17) / .38);                       // spokes 0.17 → 0.55
      order.forEach((idx, n) => { const s = sps[idx], t = clamp(sp * 36 - n); s.style.strokeDashoffset = s.dataset.l * (1 - t); });
      // truing: rim wobbles until all spokes are tensioned
      const wob = (1 - sp) * (p > .06 ? 1 : 0) * 6 * Math.sin(p * 90);
      svg.querySelector('.rimg').setAttribute('transform', `translate(${wob.toFixed(2)} 0)`);
      const tt = ease(clamp((p - .58) / .12));
      tireG.setAttribute('opacity', tt > 0 ? 1 : 0); tireP.style.strokeDashoffset = 1 - tt;
      knobs.setAttribute('opacity', clamp((p - .68) / .04));
      const bt = clamp((p - .72) / .06); rot.setAttribute('opacity', bt); cal.setAttribute('opacity', clamp((p - .76) / .05));
      const spin = clamp((p - .84) / .16);
      all.setAttribute('transform', `rotate(${(RM ? 0 : spin * spin * 900).toFixed(1)} ${C} ${C})`);
    };
    onScroll(f);
    return f;
  }

  // ---------- bike bell next to "Zadzwoń" ----------
  const bellSVG = `<svg class="bell" viewBox="0 0 40 40" width="26" height="26" aria-hidden="true"><g class="bell-dome"><path d="M8 26 Q8 12 20 11 Q32 12 32 26 Z" fill="#c9ccd0" stroke="#3b3f44" stroke-width="1.6"/><path d="M12 22 Q13 15 19 14" fill="none" stroke="#fff" stroke-width="1.6" opacity=".7" stroke-linecap="round"/><rect x="6" y="25.5" width="28" height="3.5" rx="1.5" fill="#8b9096" stroke="#3b3f44" stroke-width="1.2"/><circle cx="20" cy="9" r="2.4" fill="#3b3f44"/></g><path class="bell-lever" d="M30 31 L38 35" stroke="#d4302b" stroke-width="3.2" stroke-linecap="round"/></svg>`;
  let ctx;
  function ding() {
    try {
      ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
      const now = ctx.currentTime;
      [[2637, .5], [3951, .22], [5274, .08]].forEach(([f, v]) => {          // bell partials
        [0, .13].forEach(d => {                                              // classic double "dzyń-dzyń"
          const o = ctx.createOscillator(), g = ctx.createGain();
          o.frequency.value = f; o.type = 'sine';
          g.gain.setValueAtTime(0, now + d); g.gain.linearRampToValueAtTime(v * .25, now + d + .004);
          g.gain.exponentialRampToValueAtTime(.0001, now + d + 1.1);
          o.connect(g).connect(ctx.destination); o.start(now + d); o.stop(now + d + 1.2);
        });
      });
    } catch (e) {}
  }
  function bells(selector) {
    document.querySelectorAll(selector).forEach(btn => {
      if (btn.querySelector('.bell')) return;
      const ico = btn.querySelector('svg.ico');               // the bell replaces the phone icon
      if (ico) ico.remove();
      btn.insertAdjacentHTML('afterbegin', bellSVG);
      btn.classList.add('has-bell');
      const ring = () => { btn.classList.remove('ring'); void btn.offsetWidth; btn.classList.add('ring'); };
      btn.addEventListener('mouseenter', ring);
      btn.addEventListener('click', () => { ring(); ding(); });
      if (!RM && 'IntersectionObserver' in window) {
        new IntersectionObserver((es, o) => es.forEach(e => { if (e.isIntersecting) { ring(); o.disconnect(); } }), { threshold: 1 }).observe(btn);
      }
    });
  }
  return { rent, serwis, bells };
})();

document.addEventListener('DOMContentLoaded', () => {
  const r = document.getElementById('t20'), k = document.getElementById('kolo');
  if (r) T20.rent(r);
  if (k) T20.serwis(k);
  T20.bells('.v-btn[href^="tel:"], .btn[href^="tel:"], .phone-fixed, .avs-mbar-call, .v-foot-big, .t-call');
});
