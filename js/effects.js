/* Petals, fireflies, butterflies, sparkle bursts and sound. */
const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const FX = (() => {
  const canvas = document.getElementById("fx");
  const ctx = canvas.getContext("2d");
  let W, H, last = 0;
  const r = (a, b) => a + Math.random() * (b - a);
  let petals = [], motes = [], flies = [], sparks = [], name = [];

  function resize() {
    const d = Math.min(window.devicePixelRatio || 1, 2);
    W = innerWidth; H = innerHeight;
    canvas.width = W * d; canvas.height = H * d;
    ctx.setTransform(d, 0, 0, d, 0, 0);
  }
  addEventListener("resize", resize);
  resize();

  // A soft glowing dot, drawn once and reused (fast on phones).
  const glow = document.createElement("canvas");
  glow.width = glow.height = 32;
  const g = glow.getContext("2d"), grad = g.createRadialGradient(16, 16, 0, 16, 16, 16);
  grad.addColorStop(0, "rgba(255,255,255,1)"); grad.addColorStop(.3, "rgba(255,225,150,.85)"); grad.addColorStop(1, "rgba(255,200,120,0)");
  g.fillStyle = grad; g.fillRect(0, 0, 32, 32);
  const dot = (x, y, size, alpha) => { ctx.globalAlpha = alpha; ctx.drawImage(glow, x - size, y - size, size * 2, size * 2); ctx.globalAlpha = 1; };

  const petal = () => ({ x: r(0, W), y: r(-H, H), s: r(5, 10), v: r(14, 34), p: r(0, 7), c: ["#ffc4d6", "#fff0f3", "#d9c6f7", "#ffd9c0"][Math.floor(r(0, 4))] });
  const mote = () => ({ x: r(0, W), y: r(H * .2, H), s: r(3, 8), p: r(0, 7), v: r(4, 14) });
  const butterfly = () => ({ x: r(-60, W), y: r(H * .2, H * .7), p: r(0, 7), v: r(25, 55) * (Math.random() < .5 ? -1 : 1), s: r(9, 15), c: ["#f29bb7", "#b79cf0", "#ffb47e", "#8fd0c0"][Math.floor(r(0, 4))] });

  function add(list, make, n) { if (!calm) for (let i = 0; i < n; i++) list.push(make()); }
  add(petals, petal, 16); add(motes, mote, 22); add(flies, butterfly, 1);

  function burst(x, y, n = 26) {
    for (let i = 0; i < (calm ? 6 : n); i++) {
      const a = r(0, 6.3), v = r(40, 210);
      sparks.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 40, life: r(.6, 1.3), s: r(4, 11) });
    }
  }

  // Fireflies gather to spell a word.
  function spell(word, cx, cy, size) {
    const c = document.createElement("canvas");
    c.width = Math.ceil(size * word.length * .8); c.height = Math.ceil(size * 1.5);
    const t = c.getContext("2d");
    t.font = `${size}px Script, cursive`; t.textAlign = "center"; t.textBaseline = "middle";
    t.fillText(word, c.width / 2, c.height / 2);
    const data = t.getImageData(0, 0, c.width, c.height).data;
    name = [];
    const step = Math.max(3, Math.round(size / 20));
    for (let y = 0; y < c.height; y += step)
      for (let x = 0; x < c.width; x += step)
        if (data[(y * c.width + x) * 4 + 3] > 140) {
          const tx = cx - c.width / 2 + x, ty = cy - c.height / 2 + y;
          name.push({ x: calm ? tx : r(0, W), y: calm ? ty : r(0, H), tx, ty, p: r(0, 7) });
        }
  }

  function draw(now) {
    const dt = Math.min((now - last) / 1000 || 0, .05), t = now / 1000;
    last = now;
    ctx.clearRect(0, 0, W, H);

    motes.forEach(m => {
      m.y -= m.v * dt; if (m.y < 0) Object.assign(m, mote(), { y: H });
      dot(m.x + Math.sin(t + m.p) * 14, m.y, m.s, .35 + .35 * Math.sin(t * 2 + m.p));
    });
    petals.forEach(p => {
      p.y += p.v * dt; p.x += Math.sin(t * .8 + p.p) * 22 * dt + 8 * dt;
      if (p.y > H + 20) Object.assign(p, petal(), { y: -20 });
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(t * .7 + p.p); ctx.scale(1, .45 + .4 * Math.sin(t * 2 + p.p));
      ctx.fillStyle = p.c; ctx.beginPath(); ctx.moveTo(-p.s, 0); ctx.quadraticCurveTo(0, -p.s, p.s, 0); ctx.quadraticCurveTo(0, p.s * .7, -p.s, 0); ctx.fill();
      ctx.restore();
    });
    flies.forEach(b => {
      b.x += b.v * dt; b.y += Math.sin(t * 1.7 + b.p) * 30 * dt;
      if (b.x > W + 70) b.x = -60; if (b.x < -70) b.x = W + 60;
      const flap = .25 + .75 * Math.abs(Math.sin(t * 11 + b.p)), s = b.s;
      ctx.save(); ctx.translate(b.x, b.y); ctx.rotate(Math.sign(b.v) * .35);
      for (const side of [-1, 1]) {
        ctx.save(); ctx.scale(side * flap, 1);
        ctx.fillStyle = b.c; ctx.beginPath(); ctx.ellipse(s * .75, -s * .35, s * .85, s * .65, -.5, 0, 7); ctx.ellipse(s * .5, s * .45, s * .55, s * .45, .5, 0, 7); ctx.fill();
        ctx.fillStyle = "#fff8"; ctx.beginPath(); ctx.arc(s * .85, -s * .4, s * .25, 0, 7); ctx.fill();
        ctx.restore();
      }
      ctx.fillStyle = "#5a3d63"; ctx.beginPath(); ctx.ellipse(0, 0, s * .12, s * .7, 0, 0, 7); ctx.fill();
      ctx.restore();
    });
    sparks = sparks.filter(s => (s.life -= dt) > 0);
    sparks.forEach(s => { s.x += s.vx * dt; s.y += s.vy * dt; s.vy += 120 * dt; dot(s.x, s.y, s.s, Math.min(1, s.life)); });
    name.forEach(n => {
      n.x += (n.tx - n.x) * Math.min(1, dt * 1.8); n.y += (n.ty - n.y) * Math.min(1, dt * 1.8);
      dot(n.x + (calm ? 0 : Math.sin(t * 2 + n.p) * 1.2), n.y, 5.5, calm ? .9 : .7 + .3 * Math.sin(t * 3 + n.p));
    });
    requestAnimationFrame(draw);
  }
  requestAnimationFrame(draw);

  return {
    burst, spell,
    moreButterflies: n => add(flies, butterfly, n),
    morePetals: n => add(petals, petal, n),
    clearName: () => { name = []; },
    reset() { petals = []; motes = []; flies = []; sparks = []; name = []; add(petals, petal, 16); add(motes, mote, 22); add(flies, butterfly, 1); }
  };
})();

/* Little chimes made by the browser, so there are no sound files to break. */
const Sound = (() => {
  let ac, on = true;
  function play(notes, gap = .09, length = .7, volume = .09) {
    if (!on) return;
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)();
      ac.resume();
      notes.forEach((freq, i) => {
        const o = ac.createOscillator(), v = ac.createGain(), t = ac.currentTime + i * gap;
        o.type = "sine"; o.frequency.value = freq;
        v.gain.setValueAtTime(0.0001, t);
        v.gain.exponentialRampToValueAtTime(volume, t + .02);
        v.gain.exponentialRampToValueAtTime(0.0001, t + length);
        o.connect(v).connect(ac.destination);
        o.start(t); o.stop(t + length + .05);
      });
    } catch (e) { /* No sound is fine. */ }
  }
  return {
    toggle() { on = !on; return on; },
    tap: () => play([660], 0, .25),
    collect: () => play([784, 988, 1175, 1568]),
    celebrate: () => play([523, 659, 784, 1047, 1319], .12, 1.1),
    bloom: () => play([262, 330, 392, 494, 587, 659, 784, 988, 1175], .5, 2.2, .06),
    paper: () => play([587, 740, 880], .14, 1),
    meow() {
      if (!on) return;
      play([880], 0, .12, .05); play([1175, 988], .1, .2, .05);
    }
  };
})();
