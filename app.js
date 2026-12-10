(() => {
  'use strict';

  // ============ Menu ============
  const K = '#2a1f17'; // pen ink for illustrations (same in both themes)

  const BASES = [
    { id: 'thin',    name: 'Thin & crispy',  note: 'Cracker-crisp',       crust: '#ebc683', edge: '#c98e45', ring: 14 },
    { id: 'classic', name: 'Hand-tossed',    note: 'The all-rounder',     crust: '#e8b66c', edge: '#b9772f', ring: 24 },
    { id: 'pan',     name: 'Deep pan',       note: 'Thick & fluffy',      crust: '#dfa556', edge: '#a8661f', ring: 32 },
    { id: 'stuffed', name: 'Cheese-stuffed', note: 'Cheese in the crust', crust: '#e8b66c', edge: '#b9772f', ring: 34, stuffed: true },
    { id: 'wheat',   name: 'Whole wheat',    note: 'Nutty & hearty',      crust: '#c48f57', edge: '#86552a', ring: 24 },
  ];
  const SAUCES = [
    { id: 'tomato',  name: 'Classic tomato', note: 'Slow-cooked',      c: '#c8402e', d: '#9e2a2b' },
    { id: 'pesto',   name: 'Basil pesto',    note: 'Fresh & herby',    c: '#6f8f2e', d: '#4f6b22' },
    { id: 'bbq',     name: 'Smoky BBQ',      note: 'Sweet & sticky',   c: '#74301a', d: '#4f1d0d' },
    { id: 'white',   name: 'Garlic white',   note: 'Creamy',           c: '#f3e7c9', d: '#d8c39a' },
    { id: 'makhani', name: 'Makhani',        note: 'Buttery & spiced', c: '#d8692f', d: '#a9481b' },
    { id: 'none',    name: 'No sauce',       note: 'Keep it dry',      c: null },
  ];
  const CHEESES = [
    { id: 'mozz',    name: 'Mozzarella',   note: 'Stretchy classic', kind: 'melt',     c: '#fbf1d0' },
    { id: 'cheddar', name: 'Cheddar',      note: 'Sharp & golden',   kind: 'melt',     c: '#f2b23e' },
    { id: 'vegan',   name: 'Vegan cheese', note: 'Dairy-free',       kind: 'melt',     c: '#f3e3a0' },
    { id: 'parm',    name: 'Parmesan',     note: 'Grated on top',    kind: 'sprinkle', c: '#f7efcf' },
  ];
  // size: piece size relative to the others; n: pieces in a handful
  const TOPPINGS = [
    { id: 'salami',    name: 'Salami',          note: 'Peppery slices',   veg: false, size: 1.05, n: 7 },
    { id: 'chicken',   name: 'Grilled chicken', note: 'Charred chunks',   veg: false, size: .9,   n: 7 },
    { id: 'shrimp',    name: 'Shrimp',          note: 'Garlic prawns',    veg: false, size: 1,    n: 6 },
    { id: 'salmon',    name: 'Salmon',          note: 'Flaky & pink',     veg: false, size: 1,    n: 5 },
    { id: 'paneer',    name: 'Paneer tikka',    note: 'Smoky & spiced',   veg: true,  size: .78,  n: 8 },
    { id: 'mushroom',  name: 'Mushrooms',       note: 'Sliced button',    veg: true,  size: .9,   n: 7 },
    { id: 'jalapeno',  name: 'Jalapeños',       note: 'Brings the heat',  veg: true,  size: .72,  n: 9 },
    { id: 'paprika',   name: 'Paprika',         note: 'Smoky red strips', veg: true,  size: .95,  n: 7 },
    { id: 'capsicum',  name: 'Green capsicum',  note: 'Crunchy rings',    veg: true,  size: .95,  n: 6 },
    { id: 'pepper',    name: 'Red pepper',      note: 'Sweet rings',      veg: true,  size: .95,  n: 6 },
    { id: 'onion',     name: 'Red onion',       note: 'Thin rings',       veg: true,  size: .9,   n: 6 },
    { id: 'olive',     name: 'Green olives',    note: 'With pimento',     veg: true,  size: .62,  n: 9 },
    { id: 'blackolive', name: 'Black olives',   note: 'Sliced rings',     veg: true,  size: .6,   n: 9 },
    { id: 'tomato',    name: 'Tomato slices',   note: 'Sun-ripe',         veg: true,  size: 1,    n: 5 },
    { id: 'pineapple', name: 'Pineapple',       note: 'Yes, really',      veg: true,  size: .78,  n: 7 },
    { id: 'corn',      name: 'Sweet corn',      note: 'Golden kernels',   veg: true,  size: .72,  n: 10 },
  ];
  const TOPS = Object.fromEntries(TOPPINGS.map((t) => [t.id, t]));
  // Fixed codes for gift links. Only ever append; retired toppings keep their slot.
  const LINK_CODES = ['salami', 'chicken', 'shrimp', 'salmon', 'mushroom', 'olive', 'pepper', 'onion', 'tomato', 'cucumber', 'pineapple', 'corn', 'lettuce', 'jalapeno', 'paprika', 'capsicum', 'paneer', 'blackolive'];
  const TOP_IDX = Object.fromEntries(LINK_CODES.map((id, i) => [id, i]));
  const BOXES = [
    { id: 'kraft',   name: 'Kraft',          c: '#c99a63', ink: '#2a1f17' },
    { id: 'vanilla', name: 'Vanilla',        c: '#fff3b0', ink: '#9e2a2b' },
    { id: 'auburn',  name: 'Auburn',         c: '#9e2a2b', ink: '#fff3b0' },
    { id: 'slate',   name: 'Dark slate',     c: '#335c67', ink: '#fff3b0' },
    { id: 'avocado', name: 'Avocado',        c: '#4f6b22', ink: '#fff3b0' },
    { id: 'hunyadi', name: 'Hunyadi yellow', c: '#e09f3e', ink: '#2a1f17' },
  ];
  const ADJ = ['Midnight', 'Golden', 'Sunday', 'Cosy', 'Grand', 'Cheeky', 'Homemade', 'Famous', 'Lucky', 'Saucy'];
  const PW = 12; // base piece width, % of the pizza
  const MAX_PIECES = 120;

  // Your own art: assets/art.json can point at a pizza-base photo and topping cut-outs
  let ART = { base: null, toppings: {} };

  // ============ Helpers ============
  const $ = (s) => document.querySelector(s);
  const byId = (arr, id) => arr.find((x) => x.id === id);
  const TAU = Math.PI * 2;
  const f1 = (n) => (Math.round(n * 10) / 10).toString();
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  function mulberry32(a) {
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function hashStr(s) {
    let h = 2166136261;
    for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }
  const rngFor = (key) => mulberry32((state.seed ^ hashStr(key)) >>> 0);

  // Smooth wobbly closed shape, for hand-drawn edges
  function blob(cx, cy, r, amp, n, rng, ry) {
    const p1 = rng() * TAU, p2 = rng() * TAU;
    const k1 = 2 + Math.floor(rng() * 3), k2 = 5 + Math.floor(rng() * 4);
    const P = [];
    for (let i = 0; i < n; i++) {
      const a = (i / n) * TAU;
      const m = 1 + amp * (0.6 * Math.sin(k1 * a + p1) + 0.4 * Math.sin(k2 * a + p2));
      P.push([cx + r * m * Math.cos(a), cy + (ry || r) * m * Math.sin(a)]);
    }
    return smooth(P);
  }
  function smooth(P) {
    const n = P.length;
    let d = `M${f1(P[0][0])},${f1(P[0][1])}`;
    for (let i = 0; i < n; i++) {
      const p0 = P[(i - 1 + n) % n], a = P[i], b = P[(i + 1) % n], p3 = P[(i + 2) % n];
      d += `C${f1(a[0] + (b[0] - p0[0]) / 6)},${f1(a[1] + (b[1] - p0[1]) / 6)} ${f1(b[0] - (p3[0] - a[0]) / 6)},${f1(b[1] - (p3[1] - a[1]) / 6)} ${f1(b[0])},${f1(b[1])}`;
    }
    return d + 'Z';
  }
  const pol = (r, deg) => [r * Math.cos((deg * Math.PI) / 180), r * Math.sin((deg * Math.PI) / 180)];

  // ============ Ingredient drawings (pen line + washed colour) ============
  function sprites() {
    const fixed = mulberry32(42);
    let s = `<defs>
      <filter id="wash" x="-5%" y="-5%" width="110%" height="110%" color-interpolation-filters="sRGB">
        <feTurbulence type="fractalNoise" baseFrequency="0.022" numOctaves="3" seed="4" result="n"/>
        <feColorMatrix in="n" type="saturate" values="0" result="g"/>
        <feComponentTransfer in="g" result="m"><feFuncR type="linear" slope=".38" intercept=".78"/><feFuncG type="linear" slope=".38" intercept=".78"/><feFuncB type="linear" slope=".38" intercept=".78"/></feComponentTransfer>
        <feBlend in="SourceGraphic" in2="m" mode="multiply" result="b"/>
        <feComposite in="b" in2="SourceGraphic" operator="in"/>
      </filter>
      <filter id="soft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="7"/></filter>`;

    // Shrimp: a curled body with shell segments and a fanned tail
    const arc = 'M8,-13.9A16,16 0 1 0 13.9,8';
    let seg = '';
    for (const a of [-100, -140, -180, -220, -260, -300]) {
      const [x1, y1] = pol(10.5, a), [x2, y2] = pol(21.5, a);
      seg += `<path d="M${f1(x1)},${f1(y1)}L${f1(x2)},${f1(y2)}" stroke="${K}" stroke-width="1.3" opacity=".65"/>`;
    }
    s += `<g id="t-shrimp">
      <path d="M11,6L25,4L21,11L26,17L12,13Z" fill="#ec8462" stroke="${K}" stroke-width="2" stroke-linejoin="round"/>
      <path d="${arc}" fill="none" stroke="${K}" stroke-width="15" stroke-linecap="round"/>
      <path d="${arc}" fill="none" stroke="#f4a487" stroke-width="10.5" stroke-linecap="round"/>
      <path d="M4,-11A11.5,11.5 0 0 0 -11,3" fill="none" stroke="#fcd8c6" stroke-width="2.6" stroke-linecap="round"/>
      ${seg}
      <circle cx="11.5" cy="-16.5" r="1.7" fill="${K}"/>
      <path d="M12,-19Q18,-27 26,-24" fill="none" stroke="${K}" stroke-width="1.2" stroke-linecap="round"/></g>`;

    // Salmon: a pink fillet with pale fat lines
    let stripes = '';
    for (const x of [-11, -3, 5, 13]) stripes += `<path d="M${x},-11Q${x - 5},0 ${x},11" fill="none" stroke="#fde3d2" stroke-width="2.2" stroke-linecap="round"/>`;
    s += `<g id="t-salmon"><rect x="-19" y="-13" width="38" height="26" rx="7" fill="#f0855a" stroke="${K}" stroke-width="2.2"/>
      <rect x="-16" y="-10" width="32" height="6" rx="3" fill="#f6a27c" opacity=".7"/>${stripes}</g>`;

    // Salami: deep red disc with fat flecks
    let flecks = '';
    for (let i = 0; i < 14; i++) {
      const [x, y] = pol(Math.sqrt(fixed()) * 14, fixed() * 360);
      flecks += `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(1.2 + fixed() * 1.3)}" ry="${f1(1 + fixed())}" fill="#f4c7c0"/>`;
    }
    s += `<g id="t-salami"><circle r="19" fill="#a3313d" stroke="${K}" stroke-width="2.2"/><circle r="16.5" fill="none" stroke="#7d1f2b" stroke-width="1.6"/>${flecks}
      <path d="M-12,-10A15,15 0 0 1 -2,-15" fill="none" stroke="#c75662" stroke-width="2.4" stroke-linecap="round"/></g>`;

    // Chicken: golden chunk with grill marks
    s += `<g id="t-chicken"><path d="M-15,-7L-4,-14L12,-11L16,2L8,13L-8,12L-16,3Z" fill="#d98a49" stroke="${K}" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M-10,-6L-3,-10L9,-8L11,0" fill="none" stroke="#eeb479" stroke-width="3" stroke-linecap="round" opacity=".8"/>
      <path d="M-10,-1L9,-6M-11,6L10,1" stroke="#6e3b1c" stroke-width="2.6" stroke-linecap="round" opacity=".8"/></g>`;

    // Mushroom: sliced cap and stem
    const mush = 'M-20,2C-20,-17 20,-17 20,2C15,6 10,5 7,5L8,17C8,21 -8,21 -8,17L-7,5C-10,5 -15,6 -20,2Z';
    s += `<g id="t-mushroom"><path d="${mush}" fill="#f2e8da" stroke="${K}" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M-16,-1C-15,-11 15,-11 16,-1" fill="none" stroke="#d9c4a6" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M-14,1C-6,4 6,4 14,1" fill="none" stroke="#9a7b5a" stroke-width="1.8" stroke-linecap="round"/>
      <path d="M-3,7L-2,16" stroke="#e2d4bf" stroke-width="2" stroke-linecap="round"/></g>`;

    // Green olive with pimento
    s += `<g id="t-olive"><circle r="11" fill="#9aa23d" stroke="${K}" stroke-width="2.2"/><circle r="4.6" fill="#c4462f" stroke="${K}" stroke-width="1.6"/>
      <path d="M-7,-5A8,8 0 0 1 -1,-8.5" fill="none" stroke="#c9cf7a" stroke-width="2" stroke-linecap="round"/></g>`;

    // Red pepper ring
    s += `<g id="t-pepper"><path d="${ringPath(17, 15, 10.5, 8.5, fixed)}" fill="#d8352a" fill-rule="evenodd" stroke="${K}" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M-12,-8A14,13 0 0 1 2,-14" fill="none" stroke="#f07a62" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M9,6Q12,10 8,12M-10,5Q-12,9 -8,11" fill="none" stroke="#f7d9c5" stroke-width="1.6" stroke-linecap="round"/></g>`;

    // Red onion rings
    s += `<g id="t-onion"><circle r="17" fill="#ecd6ec" stroke="${K}" stroke-width="2.2"/>
      <circle r="14" fill="none" stroke="#8e4a8f" stroke-width="2.4"/><circle r="10.5" fill="none" stroke="#a462a3" stroke-width="2"/>
      <circle r="7" fill="none" stroke="#8e4a8f" stroke-width="1.8"/><circle r="3.6" fill="none" stroke="#a462a3" stroke-width="1.5"/></g>`;

    // Tomato slice
    let chambers = '';
    for (let i = 0; i < 5; i++) {
      const a = i * 72 - 90, [x, y] = pol(7.5, a);
      chambers += `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="4.4" ry="2.8" transform="rotate(${a} ${f1(x)} ${f1(y)})" fill="#f7b48a" stroke="#d9442f" stroke-width="1"/>`;
    }
    s += `<g id="t-tomato"><circle r="18" fill="#d93a2d" stroke="${K}" stroke-width="2.2"/><circle r="14.5" fill="#ef5c46"/>${chambers}<circle r="2.8" fill="#f9d0b4"/></g>`;

    // Jalapeño ring: green skin, pale flesh, seeds in the middle
    let jseeds = '';
    for (let i = 0; i < 5; i++) {
      const a = i * 72 + 20, [x, y] = pol(4.2, a);
      jseeds += `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="1.8" ry="1.2" transform="rotate(${a} ${f1(x)} ${f1(y)})" fill="#f7f3d2" stroke="${K}" stroke-width=".8"/>`;
    }
    s += `<g id="t-jalapeno"><path d="${ringPath(13, 12, 3.2, 3, fixed)}" fill="#3a8a31" fill-rule="evenodd" stroke="${K}" stroke-width="2.2" stroke-linejoin="round"/>
      <circle r="9.5" fill="#b8da8e"/><circle r="6.5" fill="#e4f0c4"/>${jseeds}
      <path d="M-9,-6A11,10 0 0 1 0,-11" fill="none" stroke="#6bb35a" stroke-width="2" stroke-linecap="round"/></g>`;

    // Paprika: smoky red-orange strips
    const strip = 'M-16,9C-12,-6 -2,-13 9,-11C14,-10 17,-6 16,-3';
    s += `<g id="t-paprika">
      <path d="${strip}" fill="none" stroke="${K}" stroke-width="10.5" stroke-linecap="round"/>
      <path d="${strip}" fill="none" stroke="#d2401f" stroke-width="6.5" stroke-linecap="round"/>
      <path d="M-12,4C-9,-5 -2,-9 6,-8.5" fill="none" stroke="#f08a55" stroke-width="2" stroke-linecap="round"/>
      <path d="M-4,13C2,5 9,3 15,4" fill="none" stroke="${K}" stroke-width="9" stroke-linecap="round"/>
      <path d="M-4,13C2,5 9,3 15,4" fill="none" stroke="#e5582a" stroke-width="5" stroke-linecap="round"/></g>`;

    // Green capsicum ring
    s += `<g id="t-capsicum"><path d="${ringPath(17, 15, 11, 9, fixed)}" fill="#3f8a2c" fill-rule="evenodd" stroke="${K}" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M-12,-8A14,13 0 0 1 2,-14" fill="none" stroke="#7cc05a" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M10,5Q13,9 9,12M-11,4Q-13,8 -9,11" fill="none" stroke="#d6eab0" stroke-width="1.6" stroke-linecap="round"/></g>`;

    // Paneer tikka: soft cube with charred, spiced edges
    s += `<g id="t-paneer"><rect x="-11" y="-10" width="22" height="20" rx="4" fill="#fbf0d6" stroke="${K}" stroke-width="2.2" transform="rotate(-6)"/>
      <rect x="-11" y="-10" width="22" height="20" rx="4" fill="none" stroke="#ec9a4c" stroke-width="3" opacity=".7" transform="rotate(-6) scale(.82)"/>
      <path d="M-7,-3L7,-7M-7,5L7,1" stroke="#7a4317" stroke-width="2.4" stroke-linecap="round" opacity=".8" transform="rotate(-6)"/>
      <circle cx="4" cy="4" r="1.1" fill="#c8402e"/><circle cx="-4" cy="-6" r="1" fill="#c8402e"/></g>`;

    // Black olive ring
    s += `<g id="t-blackolive"><path d="${ringPath(10, 9.5, 4.2, 4, fixed)}" fill="#2b2623" fill-rule="evenodd" stroke="${K}" stroke-width="1.8"/>
      <path d="M-6.5,-5A8,8 0 0 1 0,-8.5" fill="none" stroke="#6b625c" stroke-width="1.8" stroke-linecap="round"/></g>`;

    // Pineapple wedge
    let fib = '';
    for (const x of [-9, -4.5, 0, 4.5, 9]) fib += `<path d="M0,-13L${x},9" stroke="#fbe7a8" stroke-width="1.6" stroke-linecap="round"/>`;
    s += `<g id="t-pineapple"><path d="M-15,10L0,-15L15,10Q0,15 -15,10Z" fill="#f6d36b" stroke="${K}" stroke-width="2.2" stroke-linejoin="round"/>${fib}
      <path d="M-13,11Q0,15 13,11" fill="none" stroke="#c99a2e" stroke-width="3" stroke-linecap="round"/></g>`;

    // Corn: three kernels
    s += `<g id="t-corn">${[[-6, -2, -10], [5, -5, 15], [1, 6, 4]].map(([x, y, r]) => `<rect x="${x - 5}" y="${y - 4.5}" width="10" height="9" rx="3.5" transform="rotate(${r} ${x} ${y})" fill="#f6c933" stroke="${K}" stroke-width="1.6"/><circle cx="${x - 1.5}" cy="${y - 1.5}" r="1.5" fill="#fbe48c"/>`).join('')}</g>`;

    s += '</defs>';
    $('#sprites').innerHTML = s;
  }
  // The vintage pizza sticker printed on every lid
  function stickerSvg() {
    const edge = [];
    for (let i = 0; i < 56; i++) {
      const a = (i / 56) * TAU, r = i % 2 ? 91 : 97;
      edge.push([100 + r * Math.cos(a), 100 + r * Math.sin(a)]);
    }
    return `<svg viewBox="0 0 200 200" aria-hidden="true">
      <defs>
        <path id="stTop" d="M38,100A62,62 0 0 1 162,100"/>
        <path id="stBot" d="M27,100A73,73 0 0 0 173,100"/>
      </defs>
      <path d="${smooth(edge)}" fill="#fff3b0" stroke="${K}" stroke-width="3.5" stroke-linejoin="round"/>
      <circle cx="100" cy="100" r="81" fill="#9e2a2b" stroke="${K}" stroke-width="3"/>
      <circle cx="100" cy="100" r="76" fill="none" stroke="#e09f3e" stroke-width="2.4" stroke-dasharray="0.1 7" stroke-linecap="round"/>
      <text font-family="'Courier Prime', 'Courier New', monospace" font-weight="700" font-size="17" letter-spacing="3.5" fill="#fff3b0"><textPath href="#stTop" startOffset="50%" text-anchor="middle">PIZZA POST</textPath></text>
      <text font-family="'Courier Prime', 'Courier New', monospace" font-weight="700" font-size="12.5" letter-spacing="2.5" fill="#e09f3e"><textPath href="#stBot" startOffset="50%" text-anchor="middle">• HOT &amp; FRESH •</textPath></text>
      <circle cx="100" cy="100" r="54" fill="#fff3b0" stroke="${K}" stroke-width="3"/>
      <circle cx="100" cy="100" r="54" fill="none" stroke="#e09f3e" stroke-width="5" opacity=".35" transform="scale(.9)" transform-origin="100 100"/>
      <path d="M66,80Q100,64 134,80L100,146Z" fill="#f6c95a" stroke="${K}" stroke-width="3" stroke-linejoin="round"/>
      <path d="M78,95L97,134" stroke="#fbe39a" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M121,93Q123,105 117,112Q114,116 115,121" fill="none" stroke="#e7a93d" stroke-width="2" stroke-linecap="round"/>
      <circle cx="91" cy="101" r="7" fill="#9e2a2b" stroke="${K}" stroke-width="2.2"/>
      <circle cx="111" cy="104" r="6" fill="#9e2a2b" stroke="${K}" stroke-width="2.2"/>
      <circle cx="100" cy="123" r="5" fill="#9e2a2b" stroke="${K}" stroke-width="2.2"/>
      <circle cx="89" cy="99" r="1.6" fill="#f4c7c0"/><circle cx="110" cy="102" r="1.4" fill="#f4c7c0"/>
      <circle cx="85" cy="115" r="2.8" fill="none" stroke="${K}" stroke-width="2.2"/>
      <ellipse cx="113" cy="119" rx="4.5" ry="2.4" fill="#4f6b22" stroke="${K}" stroke-width="1.4" transform="rotate(-35 113 119)"/>
      <path d="M62,77Q100,58 138,77L134,90Q100,73 66,90Z" fill="#d9893f" stroke="${K}" stroke-width="3" stroke-linejoin="round"/>
      <path d="M74,77Q100,66 126,77" fill="none" stroke="#efb46a" stroke-width="2.4" stroke-linecap="round"/>
      <circle cx="84" cy="80" r="1.4" fill="#7a4317"/><circle cx="113" cy="76" r="1.4" fill="#7a4317"/>
    </svg>`;
  }
  function ringPath(rx, ry, irx, iry, rng) {
    const ring = (a, b) => {
      const P = [];
      for (let i = 0; i < 18; i++) {
        const t = (i / 18) * TAU, m = 1 + 0.06 * Math.sin(t * 3 + rng() * 2);
        P.push([a * m * Math.cos(t), b * m * Math.sin(t)]);
      }
      return smooth(P);
    };
    return ring(rx, ry) + ring(irx, iry);
  }

  // ============ State ============
  function fresh() {
    return {
      b: 'classic', s: 'tomato', c: ['mozz'], pieces: [],
      seed: Math.floor(Math.random() * 2 ** 31),
      box: 'kraft', lbl: '', name: '', to: '', from: '', msg: '',
    };
  }
  let state = fresh();
  let mode = 'build';
  let gift = null;
  let sel = null;          // index of the selected piece
  let popSet = null;       // indexes of pieces to animate in on the next render

  const counts = () => {
    const m = {};
    state.pieces.forEach((p) => { m[p.t] = (m[p.t] || 0) + 1; });
    return m;
  };
  const sauceR = () => 188 - byId(BASES, state.b).ring - 4;
  const maxR = () => (sauceR() - 18) / 400;

  function clampPos(x, y) {
    const dx = x - 0.5, dy = y - 0.5, d = Math.hypot(dx, dy), m = maxR();
    if (d <= m) return [x, y];
    return [0.5 + (dx / d) * m, 0.5 + (dy / d) * m];
  }

  function scatter(id, n) {
    const added = [];
    const m = maxR();
    for (let k = 0; k < n && state.pieces.length < MAX_PIECES; k++) {
      let best = null, bestD = -1;
      for (let tries = 0; tries < 30; tries++) {
        const r = Math.sqrt(Math.random()) * m, a = Math.random() * TAU;
        const p = [0.5 + r * Math.cos(a), 0.5 + r * Math.sin(a)];
        const d = state.pieces.reduce((mn, q) => Math.min(mn, Math.hypot(p[0] - q.x, p[1] - q.y)), Infinity);
        if (d > bestD) { best = p; bestD = d; }
        if (d > 0.11) break;
      }
      state.pieces.push({ t: id, x: best[0], y: best[1], r: Math.floor(Math.random() * 180) * 2 });
      added.push(state.pieces.length - 1);
    }
    return added;
  }

  // ============ Link encoding ============
  function b64(bytes) {
    let bin = '';
    bytes.forEach((b) => { bin += String.fromCharCode(b); });
    return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }
  function unb64(s) {
    s = s.replace(/-/g, '+').replace(/_/g, '/');
    while (s.length % 4) s += '=';
    return Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
  }
  function packPieces(ps) {
    const b = new Uint8Array(ps.length * 4);
    ps.forEach((p, i) => {
      b[i * 4] = TOP_IDX[p.t];
      b[i * 4 + 1] = Math.round(p.x * 255);
      b[i * 4 + 2] = Math.round(p.y * 255);
      b[i * 4 + 3] = Math.round((((p.r % 360) + 360) % 360) / 2);
    });
    return b64(b);
  }
  function unpackPieces(s) {
    const b = unb64(s), out = [];
    for (let i = 0; i + 3 < b.length && out.length < MAX_PIECES; i += 4) {
      const T = TOPS[LINK_CODES[b[i]]];
      if (T) out.push({ t: T.id, x: b[i + 1] / 255, y: b[i + 2] / 255, r: b[i + 3] * 2 });
    }
    return out;
  }
  function encode(st) {
    const o = { v: 2, b: st.b, s: st.s, c: st.c, p: packPieces(st.pieces), seed: st.seed, box: st.box, lbl: st.lbl, name: st.name, to: st.to, from: st.from, msg: st.msg };
    return b64(new TextEncoder().encode(JSON.stringify(o)));
  }
  function decode(code) {
    const o = JSON.parse(new TextDecoder().decode(unb64(code)));
    const str = (v, n) => (typeof v === 'string' ? v.slice(0, n) : '');
    const f = fresh();
    return {
      b: byId(BASES, o.b) ? o.b : f.b,
      s: byId(SAUCES, o.s) ? o.s : f.s,
      c: Array.isArray(o.c) ? [...new Set(o.c.filter((id) => byId(CHEESES, id)))] : [],
      pieces: typeof o.p === 'string' ? unpackPieces(o.p) : [],
      seed: Number.isFinite(o.seed) ? o.seed | 0 : f.seed,
      box: byId(BOXES, o.box) ? o.box : 'kraft',
      lbl: str(o.lbl, 22), name: str(o.name, 32), to: str(o.to, 30), from: str(o.from, 30), msg: str(o.msg, 240),
    };
  }

  // ============ Pizza drawing ============
  function renderPizza() {
    const B = byId(BASES, state.b), S = byId(SAUCES, state.s);
    const R = 188, cx = 200, cy = 200, inner = R - B.ring, sr = sauceR();
    let o = `<circle cx="204" cy="212" r="${R}" fill="rgba(42,31,23,.3)" filter="url(#soft)"/><g filter="url(#wash)">`;

    if (ART.base) {
      o += `<image href="${esc(ART.base)}" x="8" y="8" width="384" height="384" preserveAspectRatio="xMidYMid meet"/>`;
      if (S.c && S.id !== 'tomato') o += `<path d="${blob(cx, cy, R * 0.8, 0.02, 48, rngFor('sauce'))}" fill="${S.c}" opacity=".85"/>`;
    } else {
      const rc = rngFor('crust');
      o += `<path d="${blob(cx, cy, R, 0.012, 44, rc)}" fill="${B.crust}" stroke="${K}" stroke-width="2.6"/>`;
      o += `<circle cx="${cx}" cy="${cy}" r="${(inner + R) / 2 + 2}" fill="none" stroke="${B.edge}" stroke-width="${(R - inner) * 0.45}" opacity=".35"/>`;
      for (let i = 0; i < 34; i++) {
        const a = rc() * TAU, rr = inner + (R - inner) * (0.25 + rc() * 0.6);
        o += `<path d="${blob(cx + rr * Math.cos(a), cy + rr * Math.sin(a), 1.8 + rc() * 2.8, 0.3, 7, rc)}" fill="#7a4317" opacity="${f1(0.35 + rc() * 0.35)}"/>`;
      }
      if (B.stuffed) o += `<circle cx="${cx}" cy="${cy}" r="${(inner + R) / 2}" fill="none" stroke="#f9e19a" stroke-width="5" stroke-dasharray="11 15" stroke-linecap="round" opacity=".75"/>`;
      o += `<circle cx="${cx}" cy="${cy}" r="${inner}" fill="#f4dcab" stroke="${B.edge}" stroke-width="2"/>`;
      if (S.c) {
        const rs = rngFor('sauce');
        o += `<path d="${blob(cx, cy, sr, 0.022, 52, rs)}" fill="${S.c}" stroke="${S.d}" stroke-width="2.4"/>`;
        // the spoon swirl
        const P = [];
        for (let i = 0; i <= 90; i++) {
          const t = i / 90, a = t * 5.6 * Math.PI + 0.6, r = 8 + t * (sr - 26);
          P.push(`${f1(cx + r * Math.cos(a))},${f1(cy + r * Math.sin(a))}`);
        }
        o += `<path d="M${P.join('L')}" fill="none" stroke="${S.d}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" opacity=".38"/>`;
        for (let i = 0; i < 10; i++) {
          const r = Math.sqrt(rs()) * (sr - 18), a = rs() * TAU;
          o += `<path d="${blob(cx + r * Math.cos(a), cy + r * Math.sin(a), 6 + rs() * 12, 0.25, 9, rs)}" fill="${S.d}" opacity=".16"/>`;
        }
      }
    }

    // cheese
    let firstMelt = true;
    const cheeseR = ART.base ? R * 0.78 : sr;
    CHEESES.filter((C) => state.c.includes(C.id)).forEach((C) => {
      const r = rngFor('cheese-' + C.id);
      if (C.kind === 'melt') {
        if (firstMelt) o += `<path d="${blob(cx, cy, cheeseR - 14, 0.08, 60, r)}" fill="${C.c}" opacity=".9"/>`;
        for (let i = 0; i < (firstMelt ? 7 : 13); i++) {
          const rr = Math.sqrt(r()) * (cheeseR - 36), a = r() * TAU;
          o += `<path d="${blob(cx + rr * Math.cos(a), cy + rr * Math.sin(a), 14 + r() * 18, 0.22, 10, r)}" fill="${C.c}" opacity=".95"/>`;
        }
        for (let i = 0; i < 14; i++) {
          const rr = Math.sqrt(r()) * (cheeseR - 22), a = r() * TAU;
          o += `<path d="${blob(cx + rr * Math.cos(a), cy + rr * Math.sin(a), 3 + r() * 5, 0.3, 7, r)}" fill="#d39a45" opacity=".42"/>`;
        }
        firstMelt = false;
      } else {
        for (let i = 0; i < 160; i++) {
          const rr = Math.sqrt(r()) * (cheeseR - 8), a = r() * TAU, x = cx + rr * Math.cos(a), y = cy + rr * Math.sin(a);
          o += `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(2 + r() * 4)}" height="1.7" rx=".8" transform="rotate(${Math.floor(r() * 180)} ${f1(x)} ${f1(y)})" fill="${C.c}" stroke="#c9b37a" stroke-width=".4"/>`;
        }
      }
    });
    o += '</g>';

    // slice lines, shown once boxed
    const a0 = rngFor('slice')() * 45, sl = ART.base ? R * 0.92 : inner;
    o += `<g class="slices" stroke="rgba(42,31,23,.38)" stroke-width="1.8" stroke-linecap="round">`;
    for (let i = 0; i < 4; i++) {
      const a = ((a0 + i * 45) * Math.PI) / 180;
      o += `<line x1="${f1(cx - sl * Math.cos(a))}" y1="${f1(cy - sl * Math.sin(a))}" x2="${f1(cx + sl * Math.cos(a))}" y2="${f1(cy + sl * Math.sin(a))}"/>`;
    }
    o += '</g>';
    $('#pizzaSvg').innerHTML = o;
  }

  const artHtml = (t) => (ART.toppings[t]
    ? `<img src="${esc(ART.toppings[t])}" alt="" draggable="false">`
    : `<svg viewBox="-30 -30 60 60" aria-hidden="true"><use href="#t-${t}"/></svg>`);

  const ICON_ROTATE = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M15.5 8.5A6 6 0 1 0 14 14" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><path d="M16.5 3.5v5h-5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const ICON_REMOVE = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 5l10 10M15 5L5 15" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>';
  const ICON_CHECK = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8.5 6.5 12 13 4.5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  function renderPieces() {
    let h = '';
    let k = 0;
    state.pieces.forEach((p, i) => {
      const T = TOPS[p.t];
      const pop = popSet && popSet.has(i);
      h += `<div class="piece${pop ? ' pop' : ''}${i === sel ? ' is-selected' : ''}" data-i="${i}" style="left:${(p.x * 100).toFixed(2)}%;top:${(p.y * 100).toFixed(2)}%;--pw:${(PW * T.size).toFixed(2)};--r:${p.r}deg${pop ? `;--d:${(k++) * 35}ms` : ''}"><div class="art">${artHtml(p.t)}</div></div>`;
    });
    if (sel != null && state.pieces[sel] && mode === 'build') {
      const p = state.pieces[sel], half = (PW * TOPS[p.t].size) / 200;
      h += `<div class="piece-tools" style="left:${(p.x * 100).toFixed(2)}%;top:${(Math.max(0.08, p.y - half) * 100).toFixed(2)}%">
        <button class="tool" type="button" data-act="rotate" aria-label="Turn this ${esc(TOPS[p.t].name.toLowerCase())} piece">${ICON_ROTATE}</button>
        <button class="tool tool--remove" type="button" data-act="remove" aria-label="Take this ${esc(TOPS[p.t].name.toLowerCase())} piece off">${ICON_REMOVE}</button></div>`;
    }
    $('#pieces').innerHTML = h;
    popSet = null;
  }

  // ============ Kitchen items: dough board, sauce jars, cheese board, topping bowls ============
  const SAUCE_TAG = { tomato: 'Tomato', pesto: 'Pesto', bbq: 'BBQ', white: 'Garlic', makhani: 'Makhani', none: 'None' };
  const CHEESE_TAG = { mozz: 'Mozzarella', cheddar: 'Cheddar', vegan: 'Vegan', parm: 'Parmesan' };
  const LID = ['#9e2a2b', '#335c67', '#4f6b22', '#e09f3e'];
  const BOWLS = [
    { c: '#335c67', in: '#22404a', s: '#fff3b0' },
    { c: '#4f6b22', in: '#36491a', s: '#fff3b0' },
    { c: '#9e2a2b', in: '#741d1f', s: '#fff3b0' },
    { c: '#e09f3e', in: '#b07a26', s: '#9e2a2b' },
    { c: '#fffbe6', in: '#e6d9b8', s: '#335c67' },
  ];
  const PILE = [[40, 33, -20], [60, 29, 25], [80, 34, 60], [50, 39, 110], [70, 39, -40], [60, 35, 160]];

  const vegMark = (veg) => `<span class="pp-tag pp-tag--${veg ? 'veg' : 'nonveg'} pp-tag--mark-only" aria-hidden="true"><i class="pp-tag__mark"></i></span>`;
  const stamp = `<span class="stamp" aria-hidden="true">${ICON_CHECK}</span>`;

  function sceneDefs() {
    let d = '<defs>';
    LID.forEach((c, i) => {
      d += `<pattern id="ging${i}" width="8" height="8" patternUnits="userSpaceOnUse"><rect width="8" height="8" fill="#fff3b0"/><rect width="4" height="8" fill="${c}" opacity=".55"/><rect width="8" height="4" fill="${c}" opacity=".55"/></pattern>`;
    });
    $('#sprites').insertAdjacentHTML('beforeend', d + '</defs>');
  }

  function railSvg() {
    return `<svg viewBox="0 0 340 130" aria-hidden="true">
      <rect x="6" y="6" width="328" height="12" rx="4" fill="#b97a43" stroke="${K}" stroke-width="2.5"/>
      <circle cx="16" cy="12" r="3" fill="${K}"/><circle cx="324" cy="12" r="3" fill="${K}"/>
      <path d="M60,18v8M130,18v8M210,18v8M280,18v8" stroke="${K}" stroke-width="2.5"/>
      <rect x="55" y="26" width="10" height="34" rx="4" fill="#9e2a2b" stroke="${K}" stroke-width="2.5"/>
      <path d="M57,60C40,90 50,118 60,118C70,118 80,90 63,60M60,60V118M58,60C46,96 74,96 62,60" fill="none" stroke="#6f7c80" stroke-width="2"/>
      <rect x="127" y="26" width="6" height="52" fill="#d9a066" stroke="${K}" stroke-width="2.5"/>
      <ellipse cx="130" cy="96" rx="12" ry="20" fill="#d9a066" stroke="${K}" stroke-width="2.5"/>
      <rect x="207" y="26" width="6" height="60" fill="#c9cfd2" stroke="${K}" stroke-width="2.5"/>
      <path d="M194,88h32a16,16 0 0 1 -32,0z" fill="#c9cfd2" stroke="${K}" stroke-width="2.5"/>
      <rect x="275" y="26" width="10" height="40" rx="4" fill="#335c67" stroke="${K}" stroke-width="2.5"/>
      <path d="M280,66v14" stroke="${K}" stroke-width="3"/>
      <circle cx="280" cy="96" r="18" fill="#dfe5e7" stroke="${K}" stroke-width="2.5"/><circle cx="280" cy="96" r="4" fill="${K}"/>
    </svg>`;
  }

  function jarSvg(S, i) {
    const fill = S.c || '#e4eeec';
    return `<svg viewBox="0 0 80 112" aria-hidden="true">
      <ellipse cx="40" cy="107" rx="30" ry="4" fill="rgba(0,0,0,.3)"/>
      <rect x="12" y="30" width="56" height="74" rx="12" fill="${fill}" stroke="${K}" stroke-width="2.5"/>
      ${S.c ? `<rect x="13.5" y="31.5" width="53" height="12" rx="10" fill="#eef4f2" opacity=".9"/><path d="M14,46Q40,40 66,46" fill="none" stroke="${S.d}" stroke-width="2" opacity=".7"/>` : ''}
      <path d="M19,50V92" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".45"/>
      <path d="M8,27Q12,13 40,11Q68,13 72,27L68,35Q61,30 54,35Q47,30 40,35Q33,30 26,35Q19,30 12,35Z" fill="url(#ging${i % LID.length})" stroke="${K}" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M12,28Q40,34 68,28" fill="none" stroke="${K}" stroke-width="1.6"/>
      <rect x="20" y="58" width="40" height="26" rx="3" fill="#fff3b0" stroke="${K}" stroke-width="1.6"/>
      ${S.c ? `<path d="M26,67H54M29,75H51" stroke="#9e2a2b" stroke-width="2" stroke-linecap="round"/>` : `<path d="M30,64L50,78M50,64L30,78" stroke="#9e2a2b" stroke-width="2.2" stroke-linecap="round"/>`}
    </svg>`;
  }

  function cheeseSvg(C) {
    const sh = '<ellipse cx="48" cy="72" rx="38" ry="4" fill="rgba(0,0,0,.3)"/>';
    if (C.id === 'mozz') {
      return `<svg viewBox="0 0 96 76" aria-hidden="true">${sh}
        <circle cx="36" cy="48" r="22" fill="#fbf4dc" stroke="${K}" stroke-width="2.5"/><circle cx="64" cy="54" r="16" fill="#fbf4dc" stroke="${K}" stroke-width="2.5"/>
        <path d="M24,38a14,14 0 0 1 12,-8M58,46a9,9 0 0 1 7,-5" stroke="#fff" stroke-width="3.2" fill="none" stroke-linecap="round"/>
        <path d="M46,29q8,-12 18,-6q-8,8 -18,6z" fill="#4f6b22" stroke="${K}" stroke-width="1.6"/></svg>`;
    }
    if (C.id === 'parm') {
      let dots = '';
      [[28, 61], [42, 57], [56, 53], [70, 50], [48, 61], [76, 55]].forEach(([x, y]) => { dots += `<circle cx="${x}" cy="${y}" r="1.3" fill="#c9ad66"/>`; });
      return `<svg viewBox="0 0 96 76" aria-hidden="true">${sh}
        <path d="M10,62L60,24L86,42L86,58L10,68Z" fill="#f7efcf" stroke="${K}" stroke-width="2.5" stroke-linejoin="round"/>
        <path d="M60,24L86,42" stroke="#d8b862" stroke-width="5" stroke-linecap="round"/>
        <path d="M10,62L86,52" stroke="${K}" stroke-width="1.6" opacity=".45"/>${dots}</svg>`;
    }
    const [t, f, s] = C.id === 'cheddar' ? ['#f7c766', '#f2b23e', '#d9952a'] : ['#f8ecb4', '#f3e3a0', '#d9c67a'];
    return `<svg viewBox="0 0 96 76" aria-hidden="true">${sh}
      <path d="M12,36L52,24L86,34L46,46Z" fill="${t}" stroke="${K}" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M12,36L46,46L46,70L12,60Z" fill="${f}" stroke="${K}" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M46,46L86,34L86,58L46,70Z" fill="${s}" stroke="${K}" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M22,36L50,28" stroke="#fff" stroke-width="2.6" stroke-linecap="round" opacity=".55"/>
      ${C.id === 'vegan' ? `<path d="M58,30q4,-12 16,-10q-4,11 -16,10z" fill="#4f6b22" stroke="${K}" stroke-width="1.6"/>` : `<circle cx="30" cy="54" r="3" fill="#d9952a"/><circle cx="66" cy="50" r="2.6" fill="#b97a20"/>`}</svg>`;
  }

  function bowlSvg(T, i) {
    const B = BOWLS[i % BOWLS.length];
    const sc = Math.min(0.62, 0.5 * T.size + 0.12);
    let pile = '';
    PILE.forEach(([x, y, r]) => {
      pile += ART.toppings[T.id]
        ? `<image href="${esc(ART.toppings[T.id])}" x="${f1(x - 18 * sc)}" y="${f1(y - 18 * sc)}" width="${f1(36 * sc)}" height="${f1(36 * sc)}" transform="rotate(${r} ${x} ${y})"/>`
        : `<use href="#t-${T.id}" transform="translate(${x} ${y}) rotate(${r}) scale(${sc.toFixed(2)})"/>`;
    });
    return `<svg viewBox="0 0 120 92" aria-hidden="true">
      <ellipse cx="60" cy="86" rx="46" ry="5" fill="rgba(0,0,0,.3)"/>
      <ellipse cx="60" cy="38" rx="50" ry="13" fill="${B.c}" stroke="${K}" stroke-width="2.5"/>
      <ellipse cx="60" cy="38" rx="43" ry="9.5" fill="${B.in}"/>
      ${pile}
      <path d="M10,38A50,13 0 0 0 110,38Q108,80 60,82Q12,80 10,38Z" fill="${B.c}" stroke="${K}" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M16,56Q60,72 104,56" fill="none" stroke="${B.s}" stroke-width="4" stroke-linecap="round"/>
      <path d="M20,46Q22,64 34,72" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".35"/>
    </svg>`;
  }

  function renderKitchen() {
    const active = document.activeElement;
    const refocus = active && active.dataset && active.dataset.id && active.closest('.kitchen') ? `.${active.classList[0]}[data-id="${active.dataset.id}"]` : null;

    $('#doughList').innerHTML = BASES.map((B) => `<button type="button" class="chalk-opt" role="radio" aria-checked="${state.b === B.id}" data-id="${B.id}" title="${esc(B.note)}">${esc(B.name)}</button>`).join('');
    $('#sauceShelf').innerHTML = SAUCES.map((S, i) => `<button type="button" class="jar" data-id="${S.id}" aria-pressed="${state.s === S.id}" aria-label="${esc(S.name)}: ${esc(S.note)}"><span class="jar-art">${jarSvg(S, i)}${stamp}</span><span class="item-tag">${SAUCE_TAG[S.id]}</span></button>`).join('');
    $('#cheeseShelf').innerHTML = CHEESES.map((C) => `<button type="button" class="cheese" data-id="${C.id}" aria-pressed="${state.c.includes(C.id)}" aria-label="${esc(C.name)}: ${esc(C.note)}"><span class="cheese-art">${cheeseSvg(C)}${stamp}</span><span class="item-tag">${CHEESE_TAG[C.id]}</span></button>`).join('');

    const cn = counts();
    const half = Math.ceil(TOPPINGS.length / 2);
    const bowl = (T, i) => {
      const n = cn[T.id] || 0;
      return `<div class="bowl-wrap"><button type="button" class="bowl" data-id="${T.id}" aria-pressed="${!!n}" aria-label="${esc(T.name)}, ${T.veg ? 'veg' : 'non-veg'}${n ? `, ${n} on the pizza` : ''}. Add a handful.">
        <span class="bowl-art">${bowlSvg(T, i)}</span><span class="bowl-label">${vegMark(T.veg)}${esc(T.name)}</span></button>
        ${n ? `<button type="button" class="bowl-count" data-clear="${T.id}" aria-label="Take all ${n} ${esc(T.name.toLowerCase())} off" title="Take them all off"><span class="n">${n}</span>${ICON_REMOVE}</button>` : ''}</div>`;
    };
    $('#trayLeft').innerHTML = TOPPINGS.slice(0, half).map((T, i) => bowl(T, i)).join('');
    $('#trayRight').innerHTML = TOPPINGS.slice(half).map((T, i) => bowl(T, i + half)).join('');

    $('#optBox').innerHTML = BOXES.map((X) => `<button type="button" class="swatch" data-id="${X.id}" style="background:${X.c}" aria-label="${X.name} box" title="${X.name}" aria-pressed="${state.box === X.id}"></button>`).join('');

    if (refocus) document.querySelector(refocus)?.focus();
  }

  // ============ Words ============
  function autoName(st = state) {
    const adj = ADJ[(st.seed >>> 0) % ADJ.length];
    const cn = {};
    st.pieces.forEach((p) => { cn[p.t] = (cn[p.t] || 0) + 1; });
    const kinds = Object.keys(cn).sort((a, b) => cn[b] - cn[a]);
    if (!kinds.length) {
      if (st.s === 'tomato' && st.c.length === 1 && st.c[0] === 'mozz') return 'The Margherita-ish';
      return st.c.length ? `The ${adj} Cheese` : 'The Minimalist';
    }
    if (kinds.length >= 6) return `The ${adj} Everything`;
    const word = TOPS[kinds[0]].name.split(' ').pop();
    return `The ${adj} ${word.charAt(0).toUpperCase() + word.slice(1)}`;
  }
  const pizzaName = (st = state) => st.name.trim() || autoName(st);
  const orderNo = (st = state) => String(1000 + ((st.seed >>> 0) % 9000));

  function toppingSummary(st) {
    const cn = {};
    st.pieces.forEach((p) => { cn[p.t] = (cn[p.t] || 0) + 1; });
    const list = TOPPINGS.filter((t) => cn[t.id]).map((t) => `${t.name} ×${cn[t.id]}`);
    return list.length ? list.join(', ') : 'None, keeping it simple';
  }
  const cheeseNames = (st) => CHEESES.filter((c) => st.c.includes(c.id)).map((c) => c.name).join(', ') || 'No cheese';
  function ticketHtml(st, footer) {
    const rows = [
      ['Dough', byId(BASES, st.b).name],
      ['Sauce', byId(SAUCES, st.s).name],
      ['Cheese', cheeseNames(st)],
      ['Toppings', toppingSummary(st)],
    ];
    if (st.to.trim()) rows.push(['For', st.to.trim()]);
    if (st.from.trim()) rows.push(['From', st.from.trim()]);
    return `<section class="pp-ticket" aria-label="Order ticket">
      <div class="pp-ticket__head"><span>In this box</span><span class="pp-ticket__no">#${orderNo(st)}</span></div>
      <p class="pp-ticket__title">${esc(pizzaName(st))}</p>
      <ul class="pp-ticket__rows">${rows.map(([k, v]) => `<li class="pp-ticket__row"><span class="pp-ticket__label">${k}</span><span class="pp-ticket__value">${esc(v)}</span></li>`).join('')}</ul>
      ${footer ? `<div class="pp-ticket__foot">${esc(footer)}</div>` : ''}</section>`;
  }

  function updateRecipe() {
    $('#orderNo').textContent = orderNo();
    $('#capName').textContent = pizzaName();
    const n = state.pieces.length, kinds = new Set(state.pieces.map((p) => p.t)).size;
    const rows = [
      ['Dough', byId(BASES, state.b).name],
      ['Sauce', byId(SAUCES, state.s).name],
      ['Cheese', cheeseNames(state)],
      ['Toppings', n ? `${n} piece${n === 1 ? '' : 's'} of ${kinds} kind${kinds === 1 ? '' : 's'}` : 'Pick from the bowls'],
    ];
    $('#recipeList').innerHTML = rows.map(([k, v]) => `<li><span class="k">${k}</span><span class="v">${esc(v)}</span></li>`).join('');
    $('#fName').placeholder = autoName();
    $('#boxTicket').innerHTML = ticketHtml(state);
  }
  function updateLid() {
    const X = byId(BOXES, state.box);
    const st = $('#stage');
    st.style.setProperty('--box', X.c);
    st.style.setProperty('--box-ink', X.ink);
    $('#lidText').textContent = state.lbl.trim() || (state.to.trim() ? `For ${state.to.trim()}` : 'Made with love');
  }

  const baseUrl = () => location.href.split('#')[0];
  const giftLink = () => `${baseUrl()}#gift=${encode(state)}`;
  function updateLink() { $('#giftLink').value = giftLink(); }

  function update() {
    renderPizza();
    renderPieces();
    renderKitchen();
    updateRecipe();
    updateLid();
    updateLink();
  }
  function changed() { renderPieces(); renderKitchen(); updateRecipe(); updateLink(); }

  // ============ Box animation ============
  const stage = $('#stage');
  let closeTimer = 0;
  function setMode(m, instant = false) {
    if (m === mode && !instant) return;
    clearTimeout(closeTimer);
    const prev = mode;
    mode = m;
    if (m !== 'build' && sel != null) { sel = null; renderPieces(); }
    if (instant) stage.classList.add('instant');
    stage.classList.toggle('boxing', m !== 'build');
    if (prev === 'build' && m !== 'build' && !instant) {
      const p = $('#pizza');
      p.classList.remove('drop'); void p.offsetWidth; p.classList.add('drop');
    }
    if (m === 'closed' && prev === 'build' && !instant) {
      stage.classList.remove('closed');
      closeTimer = setTimeout(() => stage.classList.add('closed'), 850);
    } else {
      stage.classList.toggle('closed', m === 'closed');
    }
    if (instant) { void stage.offsetWidth; setTimeout(() => stage.classList.remove('instant'), 60); }
  }

  // ============ Packing table ============
  const isNarrow = () => window.matchMedia('(max-width: 900px)').matches;
  function openPacker(which) {
    document.body.classList.add('packing');
    const packer = $('#packer');
    packer.hidden = false;
    packer.querySelectorAll('.pack-step').forEach((el) => { el.hidden = el.dataset.pack !== which; });
    setMode(which === 'box' ? 'open' : 'closed');
    if (which === 'send') updateLink();
    const title = packer.querySelector(`[data-pack="${which}"] .pack-title`);
    if (isNarrow()) packer.scrollIntoView({ behavior: 'smooth', block: 'start' });
    title.focus({ preventScroll: !isNarrow() });
  }
  function closePacker() {
    document.body.classList.remove('packing');
    $('#packer').hidden = true;
    setMode('build');
    $('#boxBtn').focus({ preventScroll: true });
    if (isNarrow()) window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // ============ Bowls: tap to scatter, drag to place ============
  const pizzaEl = $('#pizza');
  let cardDrag = null;
  let suppressClick = false;

  function pizzaPoint(clientX, clientY) {
    const r = pizzaEl.getBoundingClientRect();
    return [(clientX - r.left) / r.width, (clientY - r.top) / r.height];
  }
  function overPizza(clientX, clientY) {
    const [x, y] = pizzaPoint(clientX, clientY);
    return Math.hypot(x - 0.5, y - 0.5) <= 0.47;
  }
  const full = () => { toast('That pizza is full. Take a few pieces off first.'); };

  const splash = $('.splash');
  splash.addEventListener('pointerdown', (e) => {
    suppressClick = false;
    const c = e.target.closest('.bowl');
    if (!c || e.button !== 0 || e.pointerType === 'touch' || mode !== 'build') return;
    cardDrag = { id: c.dataset.id, sx: e.clientX, sy: e.clientY, ghost: null };
    c.setPointerCapture(e.pointerId);
  });
  splash.addEventListener('pointermove', (e) => {
    const d = cardDrag;
    if (!d) return;
    if (!d.ghost) {
      if (Math.hypot(e.clientX - d.sx, e.clientY - d.sy) < 8) return;
      d.ghost = document.createElement('div');
      d.ghost.className = 'ghost';
      const w = (pizzaEl.getBoundingClientRect().width * PW * TOPS[d.id].size) / 100;
      d.ghost.style.width = d.ghost.style.height = `${w}px`;
      d.ghost.innerHTML = artHtml(d.id);
      document.body.append(d.ghost);
    }
    d.ghost.style.left = `${e.clientX}px`;
    d.ghost.style.top = `${e.clientY}px`;
    pizzaEl.classList.toggle('drop-target', overPizza(e.clientX, e.clientY));
  });
  function endCardDrag(e, cancelled) {
    const d = cardDrag;
    cardDrag = null;
    if (!d || !d.ghost) return;
    d.ghost.remove();
    pizzaEl.classList.remove('drop-target');
    suppressClick = true;
    if (cancelled || !overPizza(e.clientX, e.clientY)) return;
    if (state.pieces.length >= MAX_PIECES) { full(); return; }
    const [x, y] = clampPos(...pizzaPoint(e.clientX, e.clientY));
    state.pieces.push({ t: d.id, x, y, r: Math.floor(Math.random() * 180) * 2 });
    popSet = new Set([state.pieces.length - 1]);
    changed();
  }
  splash.addEventListener('pointerup', (e) => endCardDrag(e, false));
  splash.addEventListener('pointercancel', (e) => endCardDrag(e, true));
  splash.addEventListener('click', (e) => {
    const clear = e.target.closest('.bowl-count');
    if (clear) {
      const id = clear.dataset.clear;
      state.pieces = state.pieces.filter((p) => p.t !== id);
      sel = null;
      changed();
      document.querySelector(`.bowl[data-id="${id}"]`)?.focus();
      return;
    }
    const b = e.target.closest('.bowl');
    if (b) {
      if (suppressClick) { suppressClick = false; return; }
      if (state.pieces.length >= MAX_PIECES) { full(); return; }
      popSet = new Set(scatter(b.dataset.id, TOPS[b.dataset.id].n));
      changed();
      return;
    }
    const d = e.target.closest('.chalk-opt');
    if (d) {
      state.b = d.dataset.id;
      state.pieces.forEach((p) => { [p.x, p.y] = clampPos(p.x, p.y); });
      update();
    }
  });
  // arrow keys move between dough options, like a radio group
  $('#doughList').addEventListener('keydown', (e) => {
    if (!['ArrowRight', 'ArrowDown', 'ArrowLeft', 'ArrowUp'].includes(e.key)) return;
    e.preventDefault();
    const i = BASES.findIndex((B) => B.id === state.b);
    const n = (i + (e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : -1) + BASES.length) % BASES.length;
    state.b = BASES[n].id;
    update();
    document.querySelector(`.chalk-opt[data-id="${state.b}"]`)?.focus();
  });

  // ============ Pieces on the pizza: drag, turn, remove ============
  $('#pieces').addEventListener('pointerdown', (e) => {
    if (mode !== 'build' || e.target.closest('.piece-tools')) return;
    const el = e.target.closest('.piece');
    if (!el) {
      if (sel != null) { sel = null; renderPieces(); }
      return;
    }
    e.preventDefault();
    const i = Number(el.dataset.i), p = state.pieces[i];
    const sx = e.clientX, sy = e.clientY;
    let moved = false;
    el.setPointerCapture(e.pointerId);
    const move = (ev) => {
      if (!moved && Math.hypot(ev.clientX - sx, ev.clientY - sy) < 4) return;
      if (!moved) { moved = true; el.classList.add('dragging'); $('#pieces').querySelector('.piece-tools')?.remove(); }
      const [x, y] = clampPos(...pizzaPoint(ev.clientX, ev.clientY));
      p.x = x; p.y = y;
      el.style.left = `${(x * 100).toFixed(2)}%`;
      el.style.top = `${(y * 100).toFixed(2)}%`;
    };
    const up = () => {
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerup', up);
      el.removeEventListener('pointercancel', up);
      if (moved) {
        state.pieces.splice(i, 1);
        state.pieces.push(p);
        sel = state.pieces.length - 1;
      } else {
        sel = sel === i ? null : i;
      }
      renderPieces();
      updateLink();
    };
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerup', up);
    el.addEventListener('pointercancel', up);
  });
  function rotateSel() {
    if (sel == null) return;
    state.pieces[sel].r = (state.pieces[sel].r + 30) % 360;
    renderPieces(); updateLink();
  }
  function removeSel() {
    if (sel == null) return;
    state.pieces.splice(sel, 1);
    sel = null;
    changed();
  }
  $('#pieces').addEventListener('click', (e) => {
    const b = e.target.closest('.tool');
    if (!b) return;
    if (b.dataset.act === 'rotate') { rotateSel(); $('#pieces .tool[data-act="rotate"]')?.focus(); }
    else removeSel();
  });
  document.addEventListener('keydown', (e) => {
    if (sel == null || mode !== 'build' || e.target.matches('input, textarea')) return;
    const p = state.pieces[sel];
    if (!p) return;
    if (e.key === 'Delete' || e.key === 'Backspace') { e.preventDefault(); removeSel(); }
    else if (e.key === 'r' || e.key === 'R') rotateSel();
    else if (e.key === 'Escape') { sel = null; renderPieces(); }
    else if (e.key.startsWith('Arrow')) {
      e.preventDefault();
      const dx = e.key === 'ArrowLeft' ? -0.01 : e.key === 'ArrowRight' ? 0.01 : 0;
      const dy = e.key === 'ArrowUp' ? -0.01 : e.key === 'ArrowDown' ? 0.01 : 0;
      [p.x, p.y] = clampPos(p.x + dx, p.y + dy);
      renderPieces(); updateLink();
    }
  });

  // ============ Shelves ============
  $('#sauceShelf').addEventListener('click', (e) => {
    const j = e.target.closest('.jar'); if (!j || mode !== 'build') return;
    state.s = j.dataset.id; update();
  });
  $('#cheeseShelf').addEventListener('click', (e) => {
    const c = e.target.closest('.cheese'); if (!c || mode !== 'build') return;
    const i = state.c.indexOf(c.dataset.id);
    if (i >= 0) state.c.splice(i, 1); else state.c.push(c.dataset.id);
    update();
  });
  $('#optBox').addEventListener('click', (e) => {
    const b = e.target.closest('.swatch'); if (!b) return;
    state.box = b.dataset.id; renderKitchen(); updateLid(); updateLink();
    document.querySelector(`.swatch[data-id="${state.box}"]`)?.focus();
  });

  // ============ Toast, sharing ============
  function toast(msg) {
    const t = $('#toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toast.t);
    toast.t = setTimeout(() => t.classList.remove('show'), 2400);
  }
  const who = () => state.from.trim() || 'Someone';
  const shareText = () => `${who()} made you a pizza: "${pizzaName()}". Open the box: ${giftLink()}`;

  async function copyLink() {
    try { await navigator.clipboard.writeText(giftLink()); }
    catch { const el = $('#giftLink'); el.focus(); el.select(); try { document.execCommand('copy'); } catch { /* selected for manual copy */ } }
    toast('Gift link copied');
  }
  function sendEmail() {
    const input = $('#fEmail'), field = $('#emailField'), hint = $('#emailHint');
    const email = input.value.trim();
    if (email && !input.checkValidity()) {
      field.classList.add('has-error');
      hint.textContent = 'That email is missing something. It should look like maya@example.com.';
      input.focus();
      return;
    }
    const body = [
      `Hi ${state.to.trim() || 'there'},`, '',
      `I made you a pizza in the Pizza Post kitchen: "${pizzaName()}".`,
      state.msg.trim() ? `\n"${state.msg.trim()}"\n` : '',
      'Open your box here:', giftLink(), '',
      state.from.trim() ? `- ${state.from.trim()}` : '',
    ].join('\n');
    location.href = `mailto:${encodeURIComponent(email)}?subject=${encodeURIComponent(`${who()} sent you a pizza`)}&body=${encodeURIComponent(body)}`;
  }
  $('#fEmail').addEventListener('input', () => {
    $('#emailField').classList.remove('has-error');
    $('#emailHint').textContent = 'Opens your own email app with the message written for you.';
  });

  // ============ Gift view ============
  function readGift() {
    const m = location.hash.match(/^#gift=([A-Za-z0-9_-]+)/);
    if (!m) return null;
    try { return decode(m[1]); } catch { return null; }
  }
  function enterGift(g) {
    gift = g;
    state = { ...g, c: [...g.c], pieces: g.pieces.map((p) => ({ ...p })) };
    sel = null;
    document.body.classList.add('gift-mode', 'packing');
    $('#packer').hidden = true;
    $('#giftPanel').hidden = false;
    $('#giftTitle').textContent = `${g.from.trim() || 'Someone'} sent you a pizza!`;
    $('#giftSub').textContent = g.to.trim() ? `Hey ${g.to.trim()}, it's still warm. Go on, open it.` : "It's still warm. Go on, open it.";
    $('#openBtn').hidden = false;
    $('#giftCard').hidden = true;
    $('#giftMsg').textContent = g.msg.trim();
    $('#giftTicket').innerHTML = ticketHtml(g, g.from.trim() ? `Packed with love by ${g.from.trim()}` : '');
    renderPizza(); renderPieces(); renderKitchen(); updateRecipe(); updateLid();
    setMode('closed', true);
    stage.classList.add('waiting');
  }
  function openGift() {
    stage.classList.remove('waiting');
    setMode('open');
    $('#openBtn').hidden = true;
    setTimeout(() => { $('#giftCard').hidden = false; burst(); }, 850);
  }
  function burst() {
    const wrap = $('.peel-wrap');
    const kinds = [...new Set(state.pieces.map((p) => p.t))];
    const pool = kinds.length ? kinds : ['tomato', 'olive', 'jalapeno'];
    for (let i = 0; i < 22; i++) {
      const s = document.createElement('span');
      s.className = 'confetti';
      s.innerHTML = artHtml(pool[i % pool.length]);
      const a = Math.random() * TAU, d = 90 + Math.random() * 170;
      s.style.setProperty('--dx', `${Math.cos(a) * d}px`);
      s.style.setProperty('--dy', `${Math.sin(a) * d - 40}px`);
      s.style.setProperty('--rot', `${Math.random() * 540 - 270}deg`);
      s.style.animationDelay = `${Math.random() * 120}ms`;
      wrap.append(s);
      setTimeout(() => s.remove(), 1800);
    }
  }
  function leaveGift(swapNames) {
    const g = gift;
    gift = null;
    document.body.classList.remove('gift-mode', 'packing');
    stage.classList.remove('waiting');
    $('#giftPanel').hidden = true;
    $('#packer').hidden = true;
    state = fresh();
    if (swapNames && g) { state.to = g.from; state.from = g.to; }
    syncInputs(); update(); setMode('build');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  function syncInputs() {
    $('#fName').value = state.name;
    $('#fLid').value = state.lbl;
    $('#fTo').value = state.to;
    $('#fFrom').value = state.from;
    $('#fMsg').value = state.msg;
    $('#msgCount').textContent = `${state.msg.length}/240`;
  }

  // ============ Wiring ============
  $('#boxBtn').addEventListener('click', () => openPacker('box'));
  $('#backKitchen').addEventListener('click', closePacker);
  $('#closeBoxBtn').addEventListener('click', () => openPacker('send'));
  $('#reopenBtn').addEventListener('click', () => openPacker('box'));

  const bindText = (sel_, key, after) => $(sel_).addEventListener('input', (e) => { state[key] = e.target.value; after(); });
  bindText('#fName', 'name', () => { updateRecipe(); updateLink(); });
  bindText('#fLid', 'lbl', () => { updateLid(); updateLink(); });
  bindText('#fTo', 'to', () => { updateLid(); updateRecipe(); updateLink(); });
  bindText('#fFrom', 'from', () => { updateRecipe(); updateLink(); });
  bindText('#fMsg', 'msg', () => { $('#msgCount').textContent = `${state.msg.length}/240`; updateLink(); });

  $('#surpriseBtn').addEventListener('click', () => {
    const pick = (a) => a[Math.floor(Math.random() * a.length)];
    const sample = (a, n) => [...a].sort(() => Math.random() - 0.5).slice(0, n);
    state.b = pick(BASES).id;
    state.s = pick(SAUCES.filter((s) => s.c)).id;
    state.c = sample(CHEESES, 1 + Math.floor(Math.random() * 2)).map((c) => c.id);
    state.seed = Math.floor(Math.random() * 2 ** 31);
    state.pieces = [];
    sel = null;
    const add = [];
    sample(TOPPINGS, 3 + Math.floor(Math.random() * 3)).forEach((t) => add.push(...scatter(t.id, t.n)));
    popSet = new Set(add);
    update();
    toast(`Say hello to ${autoName()}`);
  });
  $('#shuffleBtn').addEventListener('click', () => {
    if (!state.pieces.length) { toast('Add some toppings first'); return; }
    const cn = counts();
    state.pieces = [];
    sel = null;
    const add = [];
    TOPPINGS.forEach((t) => { if (cn[t.id]) add.push(...scatter(t.id, cn[t.id])); });
    popSet = new Set(add);
    changed();
  });
  $('#clearBtn').addEventListener('click', () => {
    if (!state.pieces.length) return;
    state.pieces = [];
    sel = null;
    changed();
    toast('Toppings cleared');
  });

  $('#copyBtn').addEventListener('click', copyLink);
  $('#giftLink').addEventListener('focus', (e) => e.target.select());
  $('#emailBtn').addEventListener('click', sendEmail);
  $('#waBtn').addEventListener('click', () => window.open(`https://wa.me/?text=${encodeURIComponent(shareText())}`, '_blank', 'noopener'));
  if (navigator.share) {
    const sb = $('#shareBtn');
    sb.hidden = false;
    sb.addEventListener('click', () => {
      navigator.share({ title: `${who()} sent you a pizza`, text: `${who()} made you a pizza: "${pizzaName()}".`, url: giftLink() }).catch(() => {});
    });
  }
  $('#openBtn').addEventListener('click', openGift);
  $('#bakeBack').addEventListener('click', () => { history.replaceState(null, '', baseUrl()); leaveGift(true); });
  window.addEventListener('hashchange', () => {
    const g = readGift();
    if (g) enterGift(g); else if (gift) leaveGift(false);
  });

  // Day / night kitchen
  const root = document.documentElement;
  const isDark = () => (root.dataset.theme ? root.dataset.theme === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches);
  function syncThemeBtn() {
    const dark = isDark();
    $('#themeBtn').textContent = dark ? 'Day kitchen' : 'Night kitchen';
    $('#themeBtn').setAttribute('aria-pressed', String(dark));
  }
  try { const t = localStorage.getItem('pp-theme'); if (t === 'dark' || t === 'light') root.dataset.theme = t; } catch { /* storage unavailable */ }
  $('#themeBtn').addEventListener('click', () => {
    root.dataset.theme = isDark() ? 'light' : 'dark';
    try { localStorage.setItem('pp-theme', root.dataset.theme); } catch { /* storage unavailable */ }
    syncThemeBtn();
  });
  syncThemeBtn();

  // Links made on this computer only open here
  const h = location.hostname;
  if (location.protocol === 'file:' || h === 'localhost' || h === '127.0.0.1' || h === '') {
    const n = $('#linkNote');
    n.classList.add('warn');
    n.textContent = 'This site is running on your computer, so the link only opens here. Put it online (GitHub Pages, Netlify) and friends can open their boxes anywhere.';
  }

  // ============ Start ============
  sprites();
  sceneDefs();
  $('.rail').innerHTML = railSvg();
  $('#lidSticker').innerHTML = stickerSvg();
  const g = readGift();
  if (g) enterGift(g);
  else { syncInputs(); update(); }

  // Swap in your own art when assets/art.json lists it
  fetch('assets/art.json', { cache: 'no-cache' })
    .then((r) => (r.ok ? r.json() : null))
    .then((a) => {
      if (!a) return;
      ART = { base: typeof a.base === 'string' ? a.base : null, toppings: {} };
      if (a.toppings && typeof a.toppings === 'object') {
        TOPPINGS.forEach((t) => { if (typeof a.toppings[t.id] === 'string') ART.toppings[t.id] = a.toppings[t.id]; });
      }
      if (ART.base || Object.keys(ART.toppings).length) { renderPizza(); renderPieces(); renderKitchen(); }
    })
    .catch(() => { /* no custom art yet */ });
})();
