/* All the artwork, drawn as SVG. To change a colour, change the hex code. */
const Art = (() => {
  // A seeded random number, so the garden looks the same on every visit.
  let seed = 7;
  const rnd = (a, b) => { seed = (seed * 16807) % 2147483647; return a + (seed / 2147483647) * (b - a); };
  const pick = list => list[Math.floor(rnd(0, list.length))];
  const svg = (box, body, extra = "") => `<svg viewBox="${box}" xmlns="http://www.w3.org/2000/svg" ${extra}>${body}</svg>`;

  const blossom = (x, y, r, color, stem = 0) => {
    let s = `<g transform="translate(${x} ${y})">`;
    if (stem) s += `<path d="M0 0q${r * .6} ${stem / 2} 0 ${stem}" stroke="#78a889" stroke-width="${r / 3.5}" fill="none"/><path d="M1 ${stem * .65}q${r * 1.6} ${-r} ${r * 1.7} ${-r * 1.4}q${-r * 1.7} 0 ${-r * 1.7} ${r * 1.4}" fill="#8fc4a0"/>`;
    s += `<g class="head">`;
    for (let i = 0; i < 5; i++) s += `<ellipse cx="0" cy="${-r * .7}" rx="${r * .52}" ry="${r * .75}" fill="${color}" transform="rotate(${i * 72})"/>`;
    return s + `<circle r="${r * .38}" fill="#ffd678"/><circle cx="${-r * .1}" cy="${-r * .1}" r="${r * .15}" fill="#fff2c4"/></g></g>`;
  };

  const tree = (x, y, s, colors) => {
    let t = `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-22 0C-8-80-14-130-40-200L-18-206C-4-170 2-150 4-130C14-170 30-190 58-214L70-200C30-160 16-90 30 0Z" fill="#a8797f"/><path d="M-8-10C2-70 0-120-20-180" stroke="#c49a94" stroke-width="7" fill="none" stroke-linecap="round"/>`;
    const puffs = [[-85,-215,70],[0,-275,95],[95,-225,72],[-30,-205,72],[52,-195,62]];
    puffs.forEach(([px, py, r], i) => t += `<circle cx="${px}" cy="${py}" r="${r}" fill="${colors[i % 2]}"/>`);
    puffs.forEach(([px, py, r]) => t += `<circle cx="${px - r * .22}" cy="${py - r * .28}" r="${r * .58}" fill="${colors[2]}" opacity=".6"/>`);
    for (let i = 0; i < 42; i++) { const p = pick(puffs); t += blossom(p[0] + rnd(-.8, .8) * p[2], p[1] + rnd(-.8, .8) * p[2], rnd(4, 8), pick(["#fff3ee", "#ffd5e2", "#ffe6b8"])); }
    return t + `</g>`;
  };

  const tufts = (y, spread, n, color) => {
    let s = "";
    for (let i = 0; i < n; i++) { const x = rnd(0, 1600), yy = y + rnd(0, spread), h = rnd(10, 28); s += `<path d="M${x} ${yy}q-2 ${-h} -8 ${-h * 1.2}q10 ${h * .2} 11 ${h * .8}q1 ${-h} 7 ${-h * 1.3}q0 ${h} -2 ${h * 1.7}z" fill="${color}"/>`; }
    return s;
  };

  function world() {
    seed = 7;
    const colors = ["#f6b8c8", "#c9b6ee", "#ffcfae", "#fff1f4", "#f29bb7", "#b9a3e6"];
    let clouds = "";
    [[230,170,1],[620,100,.7],[1080,190,1.15],[1430,90,.8],[840,290,.55]].forEach(([x, y, s]) =>
      clouds += `<g class="cloud" transform="translate(${x} ${y}) scale(${s})"><path d="M-110 30c-40 0-40-50 0-52c0-42 60-58 82-24c22-42 100-30 94 18c46-8 66 58 14 58z" fill="url(#cloud)"/></g>`);
    let buds = "", flowers = "", front = "";
    for (let i = 0; i < 190; i++) { const y = rnd(650, 985); buds += blossom(rnd(0, 1600), y, 3 + (y - 650) / 50, pick(colors)); }
    for (let i = 0; i < 70; i++) { const y = rnd(690, 930), x = rnd(0, 1600); flowers += `<g class="late">${blossom(x, y, 7 + (y - 690) / 22, pick(colors), 26)}</g>`; }
    // Foreground clumps at both sides, plus a few small ones along the bottom.
    for (let i = 0; i < 70; i++) {
      const side = i % 2, x = side ? rnd(1270, 1610) : rnd(-10, 330), edge = side ? (x - 1270) / 340 : (330 - x) / 340;
      front += blossom(x, rnd(985, 940) - edge * rnd(20, 190), rnd(14, 30), pick(colors), 190);
    }
    let leaves = "";
    for (let i = 0; i < 90; i++) { const x = i % 2 ? rnd(1250, 1620) : rnd(-20, 350), h = rnd(60, 170); leaves += `<path d="M${x} 1010q${rnd(-50, 0)} ${-h * .6} ${rnd(-30, 30)} ${-h}q${rnd(10, 45)} ${h * .5} 18 ${h}z" fill="${pick(["#7fb596", "#98c9a8", "#6da48a"])}"/>`; }

    return svg("0 0 1600 1000", `
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b9a9e8"/><stop offset=".42" stop-color="#f4c4da"/><stop offset=".72" stop-color="#ffe4c4"/></linearGradient>
        <linearGradient id="sky2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8f86d8"/><stop offset=".4" stop-color="#f3a9cb"/><stop offset=".72" stop-color="#ffd9a0"/></linearGradient>
        <radialGradient id="sun"><stop offset="0" stop-color="#fffdf0"/><stop offset=".18" stop-color="#ffedb5"/><stop offset=".45" stop-color="#ffd98a" stop-opacity=".45"/><stop offset="1" stop-color="#ffd98a" stop-opacity="0"/></radialGradient>
        <linearGradient id="cloud" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffaf2"/><stop offset="1" stop-color="#ffd9e4" stop-opacity=".55"/></linearGradient>
        <linearGradient id="meadow" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d5ecc4"/><stop offset=".4" stop-color="#abd8b4"/><stop offset="1" stop-color="#6ea58f"/></linearGradient>
      </defs>
      <g class="par" data-depth="4">
        <rect x="-50" y="-50" width="1700" height="1100" fill="url(#sky)"/>
        <rect class="sky2" x="-50" y="-50" width="1700" height="1100" fill="url(#sky2)" opacity="0"/>
        <circle cx="930" cy="430" r="330" fill="url(#sun)"/>
        ${clouds}
      </g>
      <g class="par" data-depth="8">
        <path d="M-60 640C150 450 330 470 520 590C690 440 900 430 1090 580C1260 450 1460 440 1660 560V800H-60Z" fill="#c6b3e6"/>
        <path d="M-60 690C200 540 420 580 640 660C850 560 1080 550 1270 660C1420 580 1560 590 1660 640V850H-60Z" fill="#d9c4e4"/>
        <path d="M-60 720C250 610 500 690 800 665C1100 640 1350 620 1660 700V900H-60Z" fill="#c5dfc8"/>
      </g>
      <g class="par" data-depth="14">
        <g class="tree-l">${tree(250, 760, 1.25, ["#eaa6c4", "#f6bfd2", "#ffdbe4"])}</g>
        <g class="tree-r">${tree(1385, 750, 1.15, ["#b9a5e4", "#cdbcf0", "#e8dcfb"])}</g>
        ${tree(590, 690, .5, ["#f7c0a4", "#ffd3b8", "#ffe9d5"])}
        ${tree(1110, 685, .42, ["#eaa6c4", "#f6bfd2", "#ffdbe4"])}
        <path d="M-60 735C300 660 520 730 800 712C1100 690 1350 680 1660 730V1060H-60Z" fill="url(#meadow)"/>
        <path d="M785 713C830 760 700 810 760 860C830 920 720 960 640 1060H960C960 960 930 920 850 865C780 815 880 765 805 713Z" fill="#fbe6cc" opacity=".85"/>
        ${tufts(740, 240, 260, "#8cc09c")}
        ${buds}
        ${flowers}
      </g>
      <g class="par front" data-depth="26">${leaves}${front}${tufts(975, 30, 120, "#5f957f")}</g>
    `, 'preserveAspectRatio="xMidYMid slice"');
  }

  function cat() {
    const o = 'stroke="#b97f6b" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"';
    const eye = x => `<g class="eye"><ellipse cx="${x}" cy="138" rx="15" ry="18" fill="#4a2f45"/><g class="pupil"><circle cx="${x + 5}" cy="131" r="6" fill="#fff"/><circle cx="${x - 5}" cy="146" r="2.8" fill="#fff"/></g></g>`;
    return svg("0 0 300 300", `
      <defs><radialGradient id="fur" cx=".4" cy=".3" r=".8"><stop offset="0" stop-color="#fffaf0"/><stop offset="1" stop-color="#fbe2c3"/></radialGradient></defs>
      <ellipse cx="150" cy="276" rx="96" ry="14" fill="#4f7d6d" opacity=".25"/>
      <g class="tail"><path d="M200 252C262 270 282 216 258 180" fill="none" stroke="#b97f6b" stroke-width="35" stroke-linecap="round"/><path d="M200 252C262 270 282 216 258 180" fill="none" stroke="#fbe2c3" stroke-width="28" stroke-linecap="round"/><path d="M267 200q-1-12-9-20" fill="none" stroke="#f0bd8d" stroke-width="28" stroke-linecap="round"/></g>
      <g class="body">
        <path d="M108 176C82 204 76 252 96 268C120 280 182 280 204 268C224 252 218 204 192 176Z" fill="url(#fur)" ${o}/>
        <path d="M124 194q12 34 18 22q8 18 16 0q8 12 20-22z" fill="#fffdf8"/>
        <path d="M104 225q-18 22-6 41M196 225q18 22 6 41" fill="none" ${o}/>
        <path d="M122 230v34q0 12 14 12t12-12v-22M178 230v34q0 12-14 12t-12-12v-22" fill="#fff6e8" ${o}/>
        <path d="M130 268v7M140 268v7M160 268v7M170 268v7" ${o} stroke-width="2"/>
      </g>
      <g class="headg">
        <g class="ear-l"><path d="M78 112C62 72 66 42 76 36C96 40 118 56 130 74Z" fill="url(#fur)" ${o}/><path d="M84 94C76 72 76 58 80 50C94 56 106 66 113 76Z" fill="#f8b9c2"/></g>
        <g class="ear-r"><path d="M222 112C238 72 234 42 224 36C204 40 182 56 170 74Z" fill="url(#fur)" ${o}/><path d="M216 94C224 72 224 58 220 50C206 56 194 66 187 76Z" fill="#f8b9c2"/></g>
        <path d="M150 62C206 62 240 98 238 136C254 152 240 158 232 160C222 190 190 200 150 200C110 200 78 190 68 160C60 158 46 152 62 136C60 98 94 62 150 62Z" fill="url(#fur)" ${o}/>
        <path d="M150 66v24M132 69l5 18M168 69l-5 18" stroke="#f0bd8d" stroke-width="7" stroke-linecap="round" fill="none"/>
        <g class="open">${eye(112)}${eye(188)}</g>
        <path class="happy" d="M96 142q16-22 32 0M172 142q16-22 32 0" fill="none" stroke="#4a2f45" stroke-width="5" stroke-linecap="round"/>
        <ellipse cx="90" cy="165" rx="15" ry="9" fill="#f8a9b8" opacity=".6"/><ellipse cx="210" cy="165" rx="15" ry="9" fill="#f8a9b8" opacity=".6"/>
        <path d="M143 156q7-5 14 0q-3 8-7 8t-7-8z" fill="#e88a9c"/>
        <path d="M150 164q-2 12-14 8M150 164q2 12 14 8" fill="none" ${o} stroke-width="2.8"/>
        <path d="M76 150l-36-8M78 162l-38 4M224 150l36-8M222 162l38 4" fill="none" stroke="#c99a86" stroke-width="2" stroke-linecap="round"/>
      </g>
      <g fill="#c9b6ee" ${o} stroke-width="2.5"><path d="M150 201q-30-20-36-4t30 14zM150 201q30-20 36-4t-30 14z"/><circle cx="150" cy="208" r="9" fill="#ffd98a"/></g>
      <g class="mail" transform="translate(150 238) rotate(-5)"><rect x="-44" y="-27" width="88" height="56" rx="6" fill="#ffd9d2" ${o}/><path d="M-42-25L0 8L42-25" fill="none" ${o}/><circle cy="7" r="9" fill="#e9ae52"/><ellipse cx="-42" cy="10" rx="13" ry="11" fill="#fff6e8" ${o}/><ellipse cx="42" cy="10" rx="13" ry="11" fill="#fff6e8" ${o}/></g>
    `);
  }

  const icons = {
    heart: svg("-50 -50 100 100", `<path d="M0 32C-60-8-30-48 0-20C30-48 60-8 0 32Z" fill="#f783a3" stroke="#fff" stroke-width="4"/><ellipse cx="-19" cy="-16" rx="8" ry="6" fill="#ffd3df" transform="rotate(-35 -19 -16)"/>`),
    star: svg("-50 -50 100 100", `<path d="M0-40Q8-12 12-12Q40-10 40-8Q18 8 19 13Q27 38 25 39Q3 24 0 24Q-24 40-25 39Q-18 14-19 12Q-40-7-40-8Q-13-12-12-13Q-3-40 0-40Z" fill="#ffd45e" stroke="#fff" stroke-width="4" stroke-linejoin="round"/><circle cx="-6" cy="-6" r="5" fill="#fff6cc"/>`),
    flower: svg("-50 -50 100 100", blossom(0, 0, 27, "#b79cf0"))
  };

  // The three hiding places.
  function hideout(kind) {
    seed = 31;
    if (kind === "heart") { // rose bush
      let s = "";
      [[-45,15,38],[0,-12,48],[46,14,38],[-18,26,40],[22,28,40]].forEach(([x, y, r]) => s += `<circle cx="${x}" cy="${y}" r="${r}" fill="#76ac8d"/><circle cx="${x - 8}" cy="${y - 9}" r="${r * .6}" fill="#93c6a2"/>`);
      for (let i = 0; i < 13; i++) s += blossom(rnd(-60, 60), rnd(-35, 38), rnd(8, 13), pick(["#f6b8c8", "#f29bb7", "#fff1f4"]));
      return svg("-100 -100 200 200", `<ellipse cy="62" rx="85" ry="13" fill="#4f7d6d" opacity=".3"/>${s}`);
    }
    if (kind === "star") // sleepy cloud
      return svg("-100 -100 200 200", `<path d="M-60 30c-36 0-36-48 0-50c0-38 52-50 72-20c22-34 82-20 76 20c34 0 34 50-4 50z" fill="#fffaf2" stroke="#c9b6ee" stroke-width="4"/><path d="M-30 2q9 9 18 0M18 2q9 9 18 0M-2 16q4 5 8 0" stroke="#8c6f9e" stroke-width="3.5" fill="none" stroke-linecap="round"/><ellipse cx="-38" cy="15" rx="9" ry="5" fill="#f6b8c8"/><ellipse cx="44" cy="15" rx="9" ry="5" fill="#f6b8c8"/>`);
    // toadstool house
    return svg("-100 -100 200 200", `<ellipse cy="70" rx="75" ry="12" fill="#4f7d6d" opacity=".3"/><path d="M-30 0q-12 62-4 68q34 10 68 0q8-6-4-68z" fill="#fff0d8" stroke="#b97f6b" stroke-width="3"/><path d="M-12 70v-22q12-18 24 0v22z" fill="#c98f86"/><path d="M-80 10C-76-44-36-72 0-72S76-44 80 10Q40 26 0 22T-80 10Z" fill="#f29bb7" stroke="#b9607f" stroke-width="3"/><g fill="#fff6e6"><ellipse cx="-42" cy="-20" rx="13" ry="10"/><ellipse cx="6" cy="-46" rx="15" ry="11"/><ellipse cx="42" cy="-12" rx="12" ry="10"/><circle cx="-5" cy="-5" r="7"/></g>${blossom(-58, 58, 11, "#c9b6ee", 14)}${blossom(56, 60, 9, "#ffcfae", 12)}`);
  }

  // The big magic flower, bouquet and message ribbons.
  function bigFlower() {
    seed = 99;
    const petals = (n, len, wid, fill, offset, cls) => {
      let s = "";
      for (let i = 0; i < n; i++) s += `<g transform="rotate(${offset + i * 360 / n})"><g class="petal ${cls}" data-a="${offset + i * 360 / n}"><path d="M0 8C${-wid} ${-len * .2} ${-wid * 1.05} ${-len * .85} -8 ${-len * .93}Q0 ${-len * .88} 0 ${-len}Q0 ${-len * .88} 8 ${-len * .93}C${wid * 1.05} ${-len * .85} ${wid} ${-len * .2} 0 8Z" fill="url(#${fill})" stroke="#fff6fb" stroke-width="2.500"/><path d="M0 0Q-5 ${-len * .45} 0 ${-len * .78}M0-20Q-12 ${-len * .4} ${-wid * .4} ${-len * .62}M0-20Q12 ${-len * .4} ${wid * .4} ${-len * .62}" fill="none" stroke="#fff" stroke-width="1.6" opacity=".55"/></g></g>`;
      return s;
    };
    let stamens = "";
    for (let i = 0; i < 22; i++) { const a = i * 2.4, r = 10 + i * 1.5; stamens += `<circle cx="${Math.cos(a) * r}" cy="${Math.sin(a) * r * .8}" r="${rnd(3, 5.500)}" fill="${pick(["#ffd678", "#fff2c4", "#f4a951"])}"/>`; }

    let bouquet = "";
    const spots = [[-190,150,24],[-135,185,30],[-215,215,20],[-90,225,22],[-165,245,26],[190,150,24],[135,185,30],[215,215,20],[90,225,22],[165,245,26],[-45,250,20],[45,250,20]];
    spots.forEach(([x, y, r], i) => bouquet += `<g class="posy"><path d="M0 330Q${x * .3} ${y + 40} ${x} ${y}" stroke="#6fa587" stroke-width="5" fill="none"/>${blossom(x, y, r, ["#c9b6ee", "#ffcfae", "#fff1f4", "#f29bb7"][i % 4])}</g>`);
    let sprigs = "";
    for (let i = 0; i < 46; i++) { const x = rnd(-230, 230); sprigs += `<g class="posy"><circle cx="${x}" cy="${rnd(170, 290) + Math.abs(x) * -.15}" r="${rnd(2.5, 5)}" fill="${pick(["#fff", "#fff2c4", "#ffd5e2"])}"/></g>`; }

    const ribbon = (x, y, rot, text) => `<g transform="translate(${x} ${y}) rotate(${rot})"><g class="note"><path d="M-112-24Q0-38 112-24L96 0L112 24Q0 10-112 24L-96 0Z" fill="#fff6e6" stroke="#e0b06a" stroke-width="2.500"/><text class="ribbon" y="6" font-size="30" text-anchor="middle">${text}</text></g></g>`;

    return svg("-300 -270 600 648", `
      <defs>
        <linearGradient id="p1" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#8f6fce"/><stop offset=".6" stop-color="#c3a6ee"/><stop offset="1" stop-color="#f0e2ff"/></linearGradient>
        <linearGradient id="p2" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#d76a9c"/><stop offset=".55" stop-color="#f6a9c6"/><stop offset="1" stop-color="#ffe3ec"/></linearGradient>
        <linearGradient id="p3" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#f29a86"/><stop offset=".55" stop-color="#ffcfae"/><stop offset="1" stop-color="#fff6e6"/></linearGradient>
        <radialGradient id="halo"><stop offset="0" stop-color="#fff7d6"/><stop offset=".4" stop-color="#ffd98a" stop-opacity=".6"/><stop offset="1" stop-color="#ffb8d0" stop-opacity="0"/></radialGradient>
      </defs>
      <circle class="halo" r="270" fill="url(#halo)"/>
      <g class="plant">
        <path class="stem" d="M0 340C-26 250 22 150 0 20" stroke="#5f9a7c" stroke-width="15" fill="none" stroke-linecap="round" pathLength="1" stroke-dasharray="1"/>
        <path class="leaf" d="M-5 225C-60 160-140 170-165 200C-120 250-50 265-5 225Z" fill="#8cc5a0" stroke="#5f9a7c" stroke-width="3"/>
        <path class="leaf" d="M2 185C50 110 135 112 168 135C135 195 60 215 2 185Z" fill="#9dd0ad" stroke="#5f9a7c" stroke-width="3"/>
      </g>
      ${bouquet}${sprigs}
      <g class="wrap"><path d="M-78 268Q0 292 78 268L48 372Q0 384-48 372Z" fill="#fff1e0" stroke="#e0b06a" stroke-width="3"/><path d="M-64 305Q0 326 64 305L59 325Q0 346-59 325Z" fill="#c9b6ee"/><path d="M0 328q-44-28-52-4t52 4q44-28 52-4t-52 4l-18 42M0 328l20 40" fill="#c9b6ee" stroke="#9e83cc" stroke-width="3"/></g>
      <g class="headflower">
        ${petals(8, 215, 82, "p1", 0, "outer")}
        ${petals(8, 165, 72, "p2", 22.5, "mid")}
        ${petals(6, 112, 56, "p3", 8, "inner")}
        ${petals(5, 66, 36, "p2", 40, "core")}
        <g class="sepals" fill="#8cc5a0" stroke="#5f9a7c" stroke-width="2.5"><path d="M0 24C-58 12-64-42-40-82C-34-42-14-20 0 24Z"/><path d="M0 24C58 12 64-42 40-82C34-42 14-20 0 24Z"/><path d="M0 26C-24 4-18-30 0-54C18-30 24 4 0 26Z"/></g>
        <g class="stamens"><circle r="34" fill="#ffe7a3"/>${stamens}</g>
      </g>
      ${ribbon(-172, -212, -14, "Pour ton joli sourire")}
      ${ribbon(182, -196, 13, "Je t'aime")}
    `);
  }

  return { world, cat, icons, hideout, bigFlower };
})();
