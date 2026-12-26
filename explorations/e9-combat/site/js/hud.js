// What is drawn flat over the scene, on a 2D canvas: circles, words, tracers, stick, arrow. Sizes in CSS pixels.
const HONEY = '#ffc53d', CREAM = '#fff6e0', NIGHT = '#2b1d4a', RED = '#ff8f7a', LILAC = '#d9c8ff';
export const ZONE = 36, START = 112, FINGER = 64; // optimal circle, starting circle, how far from the centre a touch still counts

export function createHud(canvas) {
  const g = canvas.getContext('2d'), words = [], lines = [], trail = [], marks = []; let w = 0, h = 0;
  const ring = (x, y, r, colour, width, dash = []) => { g.setLineDash(dash); g.beginPath(); g.arc(x, y, r, 0, 6.2832); g.lineWidth = width + 4; g.strokeStyle = '#2b1d4aa8'; g.stroke(); g.lineWidth = width; g.strokeStyle = colour; g.stroke(); g.setLineDash([]); };
  /** The sign of a gesture: a dot, three dots, arrows. */
  function sign(kind, x, y, r, colour) {
    const dot = (a, b, q) => { g.beginPath(); g.arc(a, b, q, 0, 6.2832); g.fill(); }, arrow = (dx, dy) => { const a = x + dx * r, b = y + dy * r, q = r * 0.5; g.beginPath(); g.moveTo(x - dx * r * 0.85, y - dy * r * 0.85); g.lineTo(a, b); g.moveTo(a - dx * q + dy * q, b - dy * q + dx * q); g.lineTo(a, b); g.lineTo(a - dx * q - dy * q, b - dy * q - dx * q); g.stroke(); };
    g.fillStyle = g.strokeStyle = colour; g.lineWidth = Math.max(3, r * 0.26); g.lineCap = g.lineJoin = 'round';
    if (kind === 'direct') dot(x, y, r * 0.42); if (kind === 'rafale') for (const i of [-1, 0, 1]) dot(x + i * r * 0.72, y, r * 0.27);
    if (kind === 'balayage') { arrow(1, 0); arrow(-1, 0); } if (kind === 'uppercut') arrow(0, -1); if (kind === 'pique') arrow(0, 1); g.lineCap = 'butt';
  }
  return {
    dim(k) { if (k > 0.01) { g.globalAlpha = k; g.fillStyle = '#1a1033'; g.fillRect(0, 0, w, h); g.globalAlpha = 1; } },
    /** « Enchaîne puis regarde »: four gestures in the lower third, each with the closing circle of its beat. */
    track(beats, judged, clock, lag, { shrink, tolerance }, alpha) {
      if (alpha < 0.02) return; const gap = Math.min(w, 480) * 0.225, y = h * 0.79, R = 31, now = beats.findIndex((b, i) => !judged[i]);
      beats.forEach((b, i) => {
        const x = w / 2 + (i - 1.5) * gap, left = b.at + lag - clock, m = judged[i], good = m && !m.reason, colour = !m ? CREAM : !good ? RED : m.result === 'parfait' ? HONEY : CREAM, ready = Math.abs(left) <= tolerance;
        g.globalAlpha = alpha; g.beginPath(); g.arc(x, y, R, 0, 6.2832); g.fillStyle = m?.result === 'parfait' ? '#ffc53d4d' : '#2b1d4acc'; g.fill(); ring(x, y, R, colour, 3.5); sign(b.wanted, x, y, 17, colour);
        if (!m && left <= shrink) { g.globalAlpha = alpha * (i === now ? 1 : 0.4); ring(x, y, Math.max(8, R + ((82 - R) * left) / shrink), ready ? HONEY : CREAM, ready ? 7 : 4); }
        if (m) { g.globalAlpha = alpha; g.textAlign = 'center'; g.font = '800 15px ui-rounded, system-ui, sans-serif'; g.lineJoin = 'round'; g.lineWidth = 5; g.strokeStyle = NIGHT; const text = !good ? 'Raté' : m.result === 'parfait' ? 'Parfait' : 'Bien'; g.strokeText(text, x, y + R + 21); g.fillStyle = colour; g.fillText(text, x, y + R + 21); }
      }); g.globalAlpha = 1;
    },
    /** « Gestes »: the same circle around the hornet. Red when it attacks: that beat is a dodge. */
    target([x, y], r, left, { shrink, tolerance }, danger, behind, armed) {
      const ready = !behind && Math.abs(left) <= tolerance, colour = danger ? RED : CREAM, start = Math.max(r * 1.5, Math.min(r * 2.7, w * 0.47)); g.globalAlpha = behind ? 0.35 : 1;
      if (!behind) ring(x, y, r, armed ? HONEY : colour, 3.5, danger ? [10, 8] : []); ring(x, y, Math.max(8, r + ((start - r) * left) / shrink), ready ? HONEY : colour, ready ? 8 : 4); g.globalAlpha = 1;
    },
    /** What gets through the stance: the gestures themselves, in a small label above the hornet. */
    badge([x, y], stance) {
      const signs = { garde: ['balayage', 'pique'], dessus: ['uppercut'], ouvert: ['rafale'], attaque: ['balayage'] }[stance], danger = stance === 'attaque', half = signs.length * 21 + 6, top = Math.max(100, y); g.beginPath(); g.roundRect(x - half, top - 19, half * 2, 38, 19); g.fillStyle = danger ? '#a8202fe6' : stance === 'ouvert' ? '#ffc53df2' : '#2b1d4ae0'; g.fill();
      signs.forEach((kind, i) => sign(kind, x + (i - (signs.length - 1) / 2) * 42, top, 12, stance === 'ouvert' ? NIGHT : CREAM));
    },
    /** The thumb, for 150 ms: its path, then a line for a swipe or a dot for a tap. */
    thumb([x, y], fresh) { if (fresh) trail.length = 0; trail.push({ x, y, age: 0 }); },
    read(gesture) { marks.push({ ...gesture, age: 0 }); trail.length = 0; },
    resize(width, height, ratio) { w = width; h = height; canvas.width = w * ratio; canvas.height = h * ratio; g.setTransform(ratio, 0, 0, ratio, 0, 0); },
    clear() { g.clearRect(0, 0, w, h); },
    /** left: ms before the optimal instant, negative after it. */
    zone({ kind: rule, stage: kind = rule, armed }, [x, y], left, { shrink, tolerance }, at) {
      const r = Math.max(8, ZONE + ((START - ZONE) * left) / shrink), ready = Math.abs(left) <= tolerance, colour = kind === 'dard' ? LILAC : CREAM;
      g.beginPath(); g.arc(x, y, ZONE, 0, 6.2832); g.fillStyle = armed ? '#ffc53d66' : '#2b1d4a59'; g.fill();
      ring(x, y, ZONE, colour, 4, kind === 'dard' ? [9, 7] : []);
      ring(x, y, r, ready ? HONEY : colour, ready ? 7 : 4);
      g.strokeStyle = colour; g.fillStyle = colour; g.lineWidth = 4; g.lineCap = 'round'; g.beginPath(); // blade: an arc, dart: an arrowhead
      if (kind === 'dard') { g.moveTo(x, y - 13); g.lineTo(x + 8, y + 9); g.lineTo(x, y + 4); g.lineTo(x - 8, y + 9); g.fill(); } else { g.arc(x - 7, y + 7, 17, -1.35, 0.15); g.stroke(); }
      g.lineCap = 'butt';
    },
    link([x, y], [a, b], kind) { const d = Math.hypot(a - x, b - y); if (d < ZONE + 30) return; const p = ZONE / d, q = 1 - 26 / d; g.beginPath(); g.moveTo(x + (a - x) * p, y + (b - y) * p); g.lineTo(x + (a - x) * q, y + (b - y) * q); g.globalAlpha = 0.55; g.lineWidth = 2; g.strokeStyle = kind === 'dard' ? LILAC : CREAM; g.stroke(); g.globalAlpha = 1; },
    /** Speed lines towards the vanishing point, on the edges only. */
    rush(amount, [x, y]) { g.globalAlpha = 0.75 * amount; g.strokeStyle = CREAM; g.lineWidth = 2.5; g.beginPath(); for (let i = 0; i < 40; i++) { const a = (i + Math.random()) * 0.157, c = Math.cos(a), s = Math.sin(a), edge = Math.min(Math.abs((c < 0 ? x : w - x) / c), Math.abs((s < 0 ? y : h - y) / s)), r = edge * (0.68 + 0.2 * Math.random()); g.moveTo(x + c * r, y + s * r); g.lineTo(x + c * edge, y + s * edge); } g.stroke(); g.globalAlpha = 1; },
    say(text, [x, y], good) { words.push({ text, x, y, good, age: 0 }); },
    tracer(from, to, slash) { lines.push({ from, to, slash, age: 0 }); },
    fade(dt) {
      for (const list of [trail, marks]) { for (const p of list) p.age += dt; while (list.length && list[0].age > 0.15) list.shift(); }
      g.lineCap = g.lineJoin = 'round'; g.strokeStyle = g.fillStyle = CREAM; if (trail.length > 1) { g.globalAlpha = 0.6; g.lineWidth = 7; g.beginPath(); trail.forEach((p, i) => (i ? g.lineTo(p.x, p.y) : g.moveTo(p.x, p.y))); g.stroke(); }
      for (const m of marks) { g.globalAlpha = 1 - m.age / 0.15; g.strokeStyle = g.fillStyle = HONEY; g.beginPath(); if (m.kind === 'direct' || m.kind === 'rafale') { g.arc(m.x, m.y, 17, 0, 6.2832); g.fill(); } else { g.lineWidth = 13; g.moveTo(...m.from); g.lineTo(m.x, m.y); g.stroke(); } }
      g.globalAlpha = 1; g.lineCap = 'butt';
      for (const l of lines) {
        l.age += dt; const k = l.age / 0.3; if (k >= 1) continue; g.globalAlpha = 1 - k; g.lineCap = 'round';
        const [x, y] = l.to, [a, b] = l.from;
        if (l.slash) { g.beginPath(); g.arc(x, y, 52, -2.6 + k * 1.2, -0.6 + k * 2.2); g.lineWidth = 12 * (1 - k); g.strokeStyle = CREAM; g.stroke(); }
        else { const p = Math.min(1, k * 1.6), q = Math.max(0, p - 0.35); g.beginPath(); g.moveTo(a + (x - a) * q, b + (y - b) * q); g.lineTo(a + (x - a) * p, b + (y - b) * p); g.lineWidth = 6; g.strokeStyle = LILAC; g.stroke(); }
        g.lineCap = 'butt';
      }
      g.textAlign = 'center'; g.font = '800 17px ui-rounded, system-ui, sans-serif'; g.lineJoin = 'round';
      for (const m of words) { m.age += dt; const k = m.age / 0.9; if (k >= 1) continue; g.globalAlpha = Math.min(1, 2.5 * (1 - k)); g.lineWidth = 5; g.strokeStyle = NIGHT; const x = Math.min(w - 74, Math.max(74, m.x)), y = m.y - 46 - k * 22; g.strokeText(m.text, x, y); g.fillStyle = m.good ? HONEY : RED; g.fillText(m.text, x, y); }
      g.globalAlpha = 1; for (const list of [words, lines]) while (list.length && list[0].age > 1) list.shift();
    },
    stick([x, y], [dx, dy], reach) { ring(x, y, reach, CREAM, 3); g.beginPath(); g.arc(x + dx, y + dy, 24, 0, 6.2832); g.fillStyle = '#ffc53dd9'; g.fill(); },
    arrow([x, y], angle) { g.save(); g.translate(x + Math.cos(angle) * 96, y + Math.sin(angle) * 96); g.rotate(angle); g.beginPath(); g.moveTo(16, 0); g.lineTo(-9, 12); g.lineTo(-3, 0); g.lineTo(-9, -12); g.closePath(); g.lineWidth = 5; g.strokeStyle = NIGHT; g.stroke(); g.fillStyle = HONEY; g.fill(); g.restore(); },
    mark([x, y]) { ring(x, y, 14, HONEY, 3); },
  };
}
