/* The story: intro -> treasure hunt -> bloom -> letter -> ending. */
(() => {
  const $ = s => document.querySelector(s);
  const world = $("#world"), cat = $("#cat"), spots = $("#spots"), bloomBox = $("#bloom"),
        intro = $("#intro"), progress = $("#progress"), say = $("#say"), post = $("#post");

  if (!window.gsap) { document.body.innerHTML = "<p style='padding:2rem'>The file lib/gsap.min.js is missing. Please unzip the whole folder first.</p>"; return; }
  if (calm) gsap.globalTimeline.timeScale(3); // gentler: things settle quickly

  world.innerHTML = Art.world();
  cat.innerHTML = Art.cat();
  gsap.set(".late .head, .late path", { opacity: 0 });

  const show = el => { el.classList.remove("off"); gsap.fromTo(el, { opacity: 0 }, { opacity: 1, duration: .8 }); };
  const hide = el => gsap.to(el, { opacity: 0, duration: .5, onComplete: () => el.classList.add("off") });
  const speak = text => { say.textContent = text; show(say); };
  const centre = el => { const b = el.getBoundingClientRect(); return [b.left + b.width / 2, b.top + b.height / 2]; };

  // Positions are percentages of the screen: [left, top].
  const places = () => innerWidth < innerHeight
    ? { heart: [23, 68], star: [72, 24], flower: [78, 66] }
    : { heart: [20, 70], star: [72, 25], flower: [80, 68] };

  function layout() {
    const small = Math.min(innerWidth, innerHeight);
    document.documentElement.style.setProperty("--cat", Math.max(150, Math.min(300, small * .46, innerHeight * .34)) + "px");
    document.documentElement.style.setProperty("--spot", Math.max(120, Math.min(210, small * .32)) + "px");
    const tall = innerWidth / innerHeight < .9;
    world.querySelector(".tree-l").setAttribute("transform", tall ? "translate(335 0)" : "");
    world.querySelector(".tree-r").setAttribute("transform", tall ? "translate(-350 0)" : "");
    const p = places();
    spots.querySelectorAll(".spot").forEach(s => { s.style.left = p[s.dataset.t][0] + "%"; s.style.top = p[s.dataset.t][1] + "%"; });
  }
  addEventListener("resize", layout);
  layout();

  /* Gentle depth: the scenery layers drift with the pointer, and the eyes follow. */
  addEventListener("pointermove", e => {
    if (calm) return;
    const x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5;
    document.querySelectorAll(".par").forEach(l => gsap.to(l, { x: -x * l.dataset.depth, y: -y * l.dataset.depth * .4, duration: 1.2, overwrite: "auto" }));
    const [cx, cy] = centre(cat), a = Math.atan2(e.clientY - cy, e.clientX - cx);
    gsap.to("#cat .pupil", { x: Math.cos(a) * 4, y: Math.sin(a) * 4, duration: .3 });
    gsap.to("#cat .headg", { rotation: x * 6, svgOrigin: "150 190", duration: .8 });
  });

  if (!calm) gsap.utils.toArray(".cloud").forEach((c, i) => gsap.to(c.firstElementChild, { x: 40, duration: 9 + i * 2, yoyo: true, repeat: -1, ease: "sine.inOut" }));

  function happy(jumps = 1) {
    cat.classList.add("joy"); Sound.meow();
    if (!calm) gsap.timeline({ repeat: jumps - 1 })
      .to("#cat svg", { scaleY: .9, scaleX: 1.07, transformOrigin: "50% 100%", duration: .12 })
      .to("#cat svg", { y: -45, scaleY: 1.05, scaleX: .96, duration: .26, ease: "power2.out" })
      .to("#cat svg", { y: 0, scaleY: 1, scaleX: 1, duration: .4, ease: "bounce.out" });
    gsap.delayedCall(1.400 * jumps, () => cat.classList.remove("joy"));
  }
  cat.addEventListener("click", () => { happy(); const [x, y] = centre(cat); FX.burst(x, y - 60, 10); });

  /* ---------- Scene 2: the hunt ---------- */
  let found = 0, hintTimer;
  const lines = { heart: "A tiny heart! It was napping in the roses.", star: "A little star! The sleepy cloud was keeping it.", flower: "A magic flower! Safe under the toadstool." };

  $("#startBtn").addEventListener("click", () => {
    Sound.collect(); happy();
    hide(intro); show(progress);
    speak("Find three treasures. Tap around the garden!");
    ["heart", "star", "flower"].forEach((type, i) => {
      const b = document.createElement("button");
      b.className = "spot"; b.dataset.t = type;
      b.setAttribute("aria-label", { heart: "Rose bush", star: "Sleepy cloud", flower: "Toadstool house" }[type]);
      b.innerHTML = Art.hideout(type);
      spots.appendChild(b);
      gsap.from(b, { scale: 0, duration: .8, delay: .2 + i * .15, ease: "back.out(1.8)" });
      b.addEventListener("click", () => search(b));
    });
    layout(); waitForHint();
  });

  function waitForHint() {
    clearTimeout(hintTimer);
    hintTimer = setTimeout(() => {
      const next = spots.querySelector(".spot:not(.done)");
      if (next) next.classList.add("calls");
    }, 6000);
  }

  function search(spot) {
    const type = spot.dataset.t, [x, y] = centre(spot);
    Sound.tap(); FX.burst(x, y, 12);
    gsap.fromTo(spot.firstElementChild, { rotation: -9 }, { rotation: 0, duration: .9, ease: "elastic.out(1.4,.25)" });
    if (spot.classList.contains("done")) return;
    spot.classList.add("done"); spot.classList.remove("calls");

    const t = document.createElement("button");
    t.className = "treasure"; t.setAttribute("aria-label", "Collect the " + type);
    t.innerHTML = Art.icons[type];
    t.style.left = x + "px"; t.style.top = y + "px";
    spots.appendChild(t);
    gsap.fromTo(t, { scale: 0 }, { scale: 1, top: Math.max(150, y - spot.offsetHeight * .7), duration: .9, ease: "back.out(2)" });
    speak("Ooh, something! Tap it to catch it.");
    t.addEventListener("click", () => collect(t, type), { once: true });
    waitForHint();
  }

  function collect(t, type) {
    const slot = progress.querySelector(`[data-t="${type}"]`), [sx, sy] = centre(slot), [x, y] = centre(t);
    FX.burst(x, y, 40); Sound.collect(); happy();
    t.style.pointerEvents = "none";
    gsap.to(t, { left: sx, top: sy, scale: .4, rotation: 360, duration: 1.1, ease: "power2.inOut", onComplete() {
      t.remove();
      slot.innerHTML = Art.icons[type]; slot.classList.add("full");
      FX.burst(sx, sy, 16);
    } });
    found++;
    speak(lines[type]);
    awaken(found);
    if (found === 3) { clearTimeout(hintTimer); gsap.delayedCall(2.2, celebrate); }
  }

  // Each treasure brings the garden more to life.
  function awaken(level) {
    gsap.to(".sky2", { opacity: level / 3, duration: 2 });
    const late = gsap.utils.toArray(".late").filter((_, i) => i % 3 === level - 1);
    late.forEach(f => {
      gsap.to(f.querySelectorAll("path"), { opacity: 1, duration: .5, delay: Math.random() });
      gsap.fromTo(f.querySelectorAll(".head"), { opacity: 1, scale: 0, transformOrigin: "50% 50%" }, { scale: 1, duration: 1.4, delay: .3 + Math.random() * 1.5, ease: "back.out(2)" });
    });
    FX.moreButterflies(2); FX.morePetals(7);
  }

  function celebrate() {
    speak("You did it! The kitten is so happy.");
    Sound.celebrate(); happy(3);
    const [x, y] = centre(cat);
    [0, .4, .8].forEach((d, i) => gsap.delayedCall(d, () => FX.burst(x + (i - 1) * 120, y - 120, 45)));
    gsap.delayedCall(4, startBloom);
  }

  /* ---------- Scene 3: the bloom ---------- */
  function startBloom() {
    hide(progress);
    gsap.to(spots.children, { opacity: 0, scale: .5, duration: .7, onComplete: () => (spots.innerHTML = "") });
    gsap.to("#dusk", { opacity: 1, duration: 2.5 });
    gsap.to(cat, { left: "16%", bottom: "3vh", scale: .6, transformOrigin: "50% 100%", duration: 1.5, ease: "power2.inOut" });

    bloomBox.innerHTML = `<button class="bloom-btn" aria-label="Touch the magic bud">${Art.bigFlower()}</button>`;
    const btn = bloomBox.firstElementChild, q = s => btn.querySelectorAll(s);
    const turn = el => ((+el.dataset.a + 180) % 360) - 180; // this petal's angle, -180..180
    gsap.set(q(".petal"), { svgOrigin: "0 0", scaleX: .42, scaleY: (i, el) => el.matches(".outer") ? .48 : .42, rotation: (i, el) => -turn(el) + turn(el) * .11 });
    gsap.set(q(".stamens, .posy, .note, .wrap"), { opacity: 0 });
    gsap.set(q(".halo"), { opacity: .25, scale: .4, svgOrigin: "0 0" });
    gsap.set(q(".leaf"), { scale: .3, transformOrigin: "50% 80%" });
    gsap.fromTo(q(".stem"), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.8, delay: .6 });
    gsap.from(q(".headflower"), { scale: 0, svgOrigin: "0 0", duration: 1.2, delay: 2, ease: "back.out(2)" });
    gsap.from(q(".leaf"), { opacity: 0, duration: 1, delay: 1.4 });
    gsap.delayedCall(2.4, () => speak("A tiny bud… touch it."));
    const pulse = gsap.to(q(".halo"), { opacity: .7, scale: .55, duration: 1.3, yoyo: true, repeat: -1, delay: 2 });

    btn.addEventListener("click", () => {
      pulse.kill(); hide(say); Sound.bloom();
      btn.style.pointerEvents = "none";
      const flash = () => { const [x, y] = centre(btn.querySelector(".stamens")); FX.burst(x, y, 35); };
      const unfold = { scaleX: 1, scaleY: 1, rotation: 0, duration: 2.6, ease: "power2.inOut", stagger: .1 };
      gsap.timeline({ onComplete: delivery })
        .to(q(".halo"), { opacity: 1, scale: 1, duration: 4 }, 0)
        .to(q(".sepals"), { scale: 0, opacity: 0, svgOrigin: "0 20", duration: 1.2 }, .2)
        .to(q(".leaf"), { scale: 1, duration: 2 }, 0)
        .to(q(".outer"), unfold, .2)
        .to(q(".mid"), unfold, 1.2)
        .to(q(".inner"), unfold, 2.2)
        .to(q(".core"), unfold, 3)
        .to(q(".stamens"), { opacity: 1, duration: 1 }, 3.8)
        .add(() => { flash(); FX.morePetals(14); FX.moreButterflies(3); }, 4.4)
        .to(q(".posy"), { opacity: 1, duration: .8, stagger: .025 }, 5)
        .to(q(".wrap"), { opacity: 1, duration: 1 }, 5.4)
        .to(q(".note"), { opacity: 1, duration: 1.4, stagger: .9 }, 6.2)
        .add(() => {
          writeName(btn.getBoundingClientRect().top);
        }, 7.4)
        .to({}, { duration: 3 });
    }, { once: true });
  }

  function writeName(flowerTop) {
    if (innerWidth > innerHeight) {
      const size = Math.min(innerWidth * .1, innerHeight * .2, 160);
      FX.spell("Dumbella", innerWidth * .83, innerHeight * .34, size);
    } else {
      const size = Math.min(innerWidth * .22, 120);
      FX.spell("Dumbella", innerWidth / 2, flowerTop ? Math.max(size * .75 + 110, flowerTop - size * .4) : size * .75 + 50, size);
    }
  }

  function delivery() {
    cat.classList.add("carry");
    gsap.set(cat, { zIndex: 7 });
    gsap.timeline()
      .to(cat, { left: "-30%", duration: .5 })
      .set(cat, { scale: .7 })
      .to(cat, { left: innerWidth < innerHeight ? "23%" : "24%", bottom: innerWidth < innerHeight ? "11vh" : "3vh", duration: 2, ease: "power1.out" })
      .to("#cat svg", { y: -18, duration: .2, yoyo: true, repeat: 9 }, "<")
      .add(() => { happy(); speak("Special delivery!"); show($("#letterBtn")); });
  }

  /* ---------- Scene 4: the letter ---------- */
  const envelope = $("#envelope"), letter = $("#letter"), hint = $(".env-hint");

  $("#letterBtn").addEventListener("click", () => {
    Sound.paper(); hide($("#letterBtn")); hide(say); FX.clearName();
    cat.classList.remove("carry");
    gsap.set(envelope, { display: "block", opacity: 1 }); gsap.set(".env-flap", { rotationX: 0, zIndex: 3 });
    gsap.set(".env-paper", { y: 0 }); gsap.set(".env-seal", { scale: 1, opacity: 1 });
    letter.style.display = "none"; hint.style.display = "";
    show(post);
    gsap.from(envelope, { y: innerHeight * .5, x: -innerWidth * .3, scale: .15, rotation: -25, duration: 1.3, ease: "back.out(1.3)" });
    envelope.focus({ preventScroll: true });
  });

  let opening = false;
  envelope.addEventListener("click", () => {
    if (opening) return;
    opening = true; hint.style.display = "none"; Sound.paper();
    const [x, y] = centre(envelope);
    gsap.timeline({ onComplete: () => { opening = false; letter.focus({ preventScroll: true }); } })
      .to(".env-seal", { scale: 1.8, opacity: 0, duration: .4 })
      .add(() => FX.burst(x, y, 40))
      .to(".env-flap", { rotationX: 180, duration: .8, ease: "power2.inOut" })
      .set(".env-flap", { zIndex: 0 })
      .to(".env-paper", { y: -envelope.offsetHeight * .55, duration: .8, ease: "power2.out" })
      .to(envelope, { opacity: 0, y: 120, duration: .5 })
      .set(envelope, { display: "none", y: 0 })
      .set(letter, { display: "block" })
      .fromTo(letter, { opacity: 0, scale: .7, y: 40 }, { opacity: 1, scale: 1, y: 0, duration: .9, ease: "back.out(1.2)" });
  });

  $("#closeLetter").addEventListener("click", finale);
  $("#again").addEventListener("click", () => { hide($("#end")); $("#letterBtn").click(); });
  $("#replay").addEventListener("click", () => location.reload());

  /* ---------- Ending ---------- */
  function finale() {
    hide(post); Sound.celebrate();
    FX.morePetals(10); FX.moreButterflies(2);
    gsap.to("#dusk", { opacity: .45, duration: 3 });
    const portrait = innerWidth < innerHeight;
    gsap.set(cat, { zIndex: 7 });
    gsap.to(cat, { left: "50%", bottom: portrait ? "9vh" : "7vh", scale: .9, duration: 1.6, ease: "power2.inOut" });
    gsap.to(".bloom-btn", { bottom: portrait ? "24vh" : "22vh", scale: .82, transformOrigin: "50% 100%", duration: 1.8, ease: "power2.inOut" });
    gsap.delayedCall(2, () => {
      happy(2);
      writeName(0);
      show($("#end"));
    });
  }

  $("#sound").addEventListener("click", e => {
    const on = Sound.toggle();
    e.currentTarget.setAttribute("aria-pressed", on);
    if (on) Sound.tap();
  });
})();
