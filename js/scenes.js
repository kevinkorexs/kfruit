// one look per island: sky + sea colours, ground, backdrop, props and weather
(() => {
const K = "#120a04";
const g = (inner, x = 0, y = 0, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${inner}</g>`;
const P = (d, f, w = 4) => `<path d="${d}" fill="${f}" stroke="${K}" stroke-width="${w}" stroke-linejoin="round"/>`;
const many = (xs, f) => xs.map(f).join("");
const W = 1200, H = 220;
const hills = (c1, c2) => P(`M-10 ${H} V150 Q90 70 210 140 Q330 60 470 150 Q600 90 720 150 Q860 50 1000 140 Q1100 90 1210 150 V${H}Z`, c1) + P(`M-10 ${H} V190 Q150 140 320 188 Q520 150 700 190 Q900 140 1210 188 V${H}Z`, c2);

const hut = P("M0 0 H60 V-36 H0Z", "#b98247") + P("M-12 -34 L30 -74 L72 -34Z", "#e0b04a") + P("M22 0 V-22 H38 V0Z", "#4a2a12", 3);
const coral = c => P("M0 0 Q-4 -40 -26 -62 Q-34 -78 -20 -80 Q-4 -70 0 -48 Q0 -90 -4 -116 Q6 -130 16 -116 Q14 -80 18 -54 Q28 -74 40 -92 Q56 -94 50 -78 Q34 -50 24 0Z", c);
const tower = P("M0 0 V-110 H-8 V-134 H8 V-122 H20 V-134 H36 V-122 H48 V-134 H64 V-110 H56 V0Z", "#a9a08c") + P("M22 -40 V-62 Q28 -72 34 -62 V-40Z", "#3a2a1a", 3);
const flag = P("M0 0 V-60 H5 V0Z", "#5a3a1a", 3) + P("M5 -60 L44 -50 L5 -36Z", "#d8282a", 3);
const pyr = P("M0 0 L120 -140 L240 0Z", "#e8b860") + `<path d="M120 -140 L240 0 H150Z" fill="#b9843a"/>`;
const column = (c = "#e6d3a0") => P("M0 0 V-8 H6 V-96 H0 V-108 H48 V-96 H42 V-8 H48 V0Z", c) + `<path d="M16 -92 V-12 M31 -92 V-12" stroke="${K}" stroke-width="2" opacity=".5"/>`;
const skull = P("M-110 0 Q-150 -90 -90 -150 Q0 -210 90 -150 Q150 -90 110 0 L70 0 V-26 H46 V0 H20 V-26 H-4 V0 H-28 V-26 H-54 V0Z", "#d9cfb8", 5) + `<ellipse cx="-46" cy="-92" rx="30" ry="34" fill="#3a0f1a"/><ellipse cx="48" cy="-92" rx="30" ry="34" fill="#3a0f1a"/><path d="M0 -66 L-12 -42 H12Z" fill="#3a0f1a"/>`;
const peak = P("M0 0 L110 -170 L150 -120 L180 -160 L290 0Z", "#8fb8d8") + `<path d="M110 -170 L150 -120 L180 -160 L212 -112 L186 -122 L166 -96 L146 -112 L118 -92 L100 -118 L78 -120Z" fill="#fff"/>`;
const spike = c => P("M0 0 L22 -120 L38 -80 L58 -150 L84 -60 L98 -92 L120 0Z", c);
const volcano = P("M0 0 L130 -170 H210 L340 0Z", "#4a2622", 5) + P("M130 -170 H210 L222 -150 Q206 -120 196 -146 Q186 -80 172 -138 Q158 -96 148 -146 Q136 -128 120 -156Z", "#ff8a1a", 3) + `<ellipse class="glow" cx="170" cy="-176" rx="70" ry="26" fill="#ff5a1a" opacity=".5"/>`;
const floatIsle = P("M0 0 Q70 -26 140 0 Q120 44 74 74 Q26 46 0 0Z", "#8a6a4a") + P("M-4 2 Q70 -40 144 2 Q70 20 -4 2Z", "#6fcf5a") + g(hut, 40, -14, .6);
const cloudB = `<path d="M0 0 Q-10 -34 30 -34 Q46 -66 86 -46 Q130 -66 140 -28 Q176 -26 168 0Z" fill="#fff" stroke="#bcd8ea" stroke-width="3"/>`;
const tent = c => P("M0 0 Q-16 -70 20 -110 Q58 -150 30 -176 Q4 -190 0 -166 Q-6 -200 34 -200 Q86 -190 74 -136 Q60 -84 66 0Z", c) + many([-30, -62, -94, -128], (y, i) => `<circle cx="${[26, 28, 40, 54][i]}" cy="${y}" r="${8 - i}" fill="#ffd8e4" stroke="${K}" stroke-width="2"/>`);
const deadTree = P("M0 0 Q8 -50 0 -84 L-34 -118 L-28 -124 L2 -100 L6 -146 L14 -146 L14 -98 L46 -128 L52 -122 L18 -78 Q14 -40 26 0Z", "#241636");
const crystal = (a, b) => P("M0 0 L-14 -70 L10 -120 L34 -70 L22 0Z", a) + `<path d="M10 -120 L34 -70 L22 0 H10Z" fill="${b}"/>` + P("M22 0 L30 -50 L50 -74 L62 -44 L48 0Z", a) + P("M-10 0 L-38 -30 L-34 -56 L-14 -40 L0 0Z", b);
const titan = P("M-90 0 V-90 Q-90 -190 0 -196 Q90 -190 90 -90 V0Z", "#8f8a78", 5) + P("M-72 -112 H-14 V-94 H-72Z M14 -112 H72 V-94 H14Z", "#2a2618", 3) + P("M-12 -96 L-20 -48 H20 L12 -96Z", "#a39d88", 3) + P("M-46 -30 H46 V-18 H-46Z", "#4a4536", 3) + `<path d="M40 -186 L26 -150 L48 -132 L36 -100" stroke="${K}" stroke-width="4" fill="none"/><path d="M-88 -80 Q-60 -72 -70 -40 L-88 -30Z M60 -10 Q70 -40 90 -46 V0Z" fill="#5a8a3a"/>`;
const kelp = c => `<path class="sway" d="M0 0 Q-22 -40 0 -78 Q22 -116 0 -154 Q-14 -180 4 -200" stroke="${K}" stroke-width="16" fill="none" stroke-linecap="round"/><path class="sway" d="M0 0 Q-22 -40 0 -78 Q22 -116 0 -154 Q-14 -180 4 -200" stroke="${c}" stroke-width="10" fill="none" stroke-linecap="round"/>`;
const palace = P("M-190 0 V-90 H-150 V-130 L-126 -160 L-102 -130 V-90 H-60 V-140 Q-60 -196 0 -206 Q60 -196 60 -140 V-90 H102 V-130 L126 -160 L150 -130 V-90 H190 V0Z", "#e0b84a", 5) + P("M-26 0 V-60 Q0 -94 26 -60 V0Z", "#0c5a6a", 3) + many([-126, 126], x => `<circle cx="${x}" cy="-112" r="9" fill="#5ae8ff" stroke="${K}" stroke-width="3"/>`) + `<circle cx="0" cy="-146" r="18" fill="#5ae8ff" stroke="${K}" stroke-width="4"/>`;

// foreground props, drawn in a 90x140 box standing on the ground
const palm = `<path d="M44 140 Q38 90 50 40" stroke="${K}" stroke-width="12" fill="none"/><path d="M44 140 Q38 90 50 40" stroke="#8a5a2a" stroke-width="7" fill="none"/><g fill="#3fae3f" stroke="${K}" stroke-width="3"><path d="M50 40 Q20 20 2 42 Q26 30 50 44Z"/><path d="M50 40 Q82 18 90 44 Q70 30 50 44Z"/><path d="M50 40 Q40 6 14 6 Q38 16 48 42Z"/><path d="M50 40 Q66 4 86 12 Q62 18 52 42Z"/></g><circle cx="46" cy="46" r="5" fill="#6b3d10" stroke="${K}" stroke-width="2"/><circle cx="54" cy="47" r="5" fill="#6b3d10" stroke="${K}" stroke-width="2"/>`;
const cactus = P("M34 140 V40 Q45 24 56 40 V84 H68 V62 Q76 54 84 62 V100 H56 V140Z", "#4a9a4a") + P("M34 108 H8 V74 Q15 66 22 74 V92 H34Z", "#4a9a4a");
const torch = P("M40 140 V62 H50 V140Z", "#6b3d10") + P("M32 64 H58 L52 46 H38Z", "#4a4a4a", 3) + `<path class="glow" d="M45 6 Q66 30 56 46 H34 Q24 30 45 6Z" fill="#ff8a1a" stroke="${K}" stroke-width="3"/><path d="M45 24 Q54 36 50 45 H40 Q36 36 45 24Z" fill="#ffe07a"/>`;
const pine = P("M40 140 V116 H52 V140Z", "#6b3d10", 3) + P("M46 10 L70 52 H60 L80 88 H68 L88 120 H4 L24 88 H12 L32 52 H22Z", "#3a7a6a") + `<path d="M46 10 L70 52 H60 L46 44 L32 52 H22Z M24 88 L32 74 L46 82 L60 74 L68 88 H80 L70 70 H22 L12 88Z" fill="#fff"/>`;
const rock = P("M4 140 L20 84 L44 62 L70 90 L88 140Z", "#3a201c") + `<path class="glow" d="M44 66 L36 96 L50 110 L40 138 M50 110 L68 132" stroke="#ff7a1a" stroke-width="6" fill="none" stroke-linecap="round"/>`;
const mill = P("M38 140 L42 50 H52 L56 140Z", "#e8dcc0") + `<g class="spin" style="transform-origin:47px 46px">${many([0, 90, 180, 270], a => `<path d="M47 46 L41 4 H57Z" transform="rotate(${a} 47 46)" fill="#ff8a7a" stroke="${K}" stroke-width="3" stroke-linejoin="round"/>`)}</g><circle cx="47" cy="46" r="6" fill="#ffd84a" stroke="${K}" stroke-width="3"/>`;
const lantern = P("M42 140 V40 H48 V140Z", "#241636", 3) + P("M46 40 Q46 20 70 24 V34 H64 V30 Q52 28 52 42Z", "#241636", 3) + `<circle class="glow" cx="67" cy="56" r="26" fill="#9a5aff" opacity=".45"/>` + P("M56 38 H78 V70 H56Z", "#d8b8ff", 3);
const trident = P("M41 140 V60 H49 V140Z", "#e0b84a", 3) + P("M41 64 Q12 62 12 24 L22 10 L28 24 Q28 44 39 46 V22 L45 4 L51 22 V46 Q62 44 62 24 L68 10 L78 24 Q78 62 49 64Z", "#ffd84a");
const fit = (s, x, y, k) => g(s, x, y, k);

const L = [
 { sky: "#59c3d8,#9fe3ea,#1b8aa0,#0c5b6c", sand: "#f6e0a8,#d4ad62", sun: "sun", bg: hills("#4aa86a", "#6fcf6a") + g(hut, 250, 184) + g(hut, 860, 178, .9), prop: palm },
 { sky: "#ff9ec4,#ffe0c8,#18b8b0,#0a6a78", sand: "#ffd8c8,#ef9a8a", sun: "sun", bg: many([40, 190, 330, 470, 700, 850, 980, 1120], (x, i) => g(coral(["#ff5a7a", "#ff9a3a", "#b05aff", "#ff7ab8"][i % 4]), x, H, 1 + (i % 3) * .25)), prop: fit(coral("#ff5a9a"), 34, 140, 1), wx: "bubble" },
 { sky: "#7ad0ff,#d8f4c8,#2a9a6a,#0f5a44", sand: "#e8d890,#b0a050", sun: "sun", bg: hills("#2f8a4a", "#4fae4a") + P(`M180 ${H} V120 H1020 V${H}Z`, "#8f8674") + many([150, 420, 720, 1000], x => g(tower, x, H, 1.15) + g(flag, x + 30, 66, .9)), prop: palm },
 { sky: "#ff9a4a,#ffdc9a,#c98a3a,#7a4a1a", sand: "#f8d080,#c98a3a", sun: "sun", bg: P(`M-10 ${H} V180 Q300 130 600 180 Q900 140 1210 176 V${H}Z`, "#e0a850") + g(pyr, 60, 200, 1.1) + g(pyr, 860, 200, 1.2) + g(pyr, 330, 205, .6) + g(column(), 520, H) + g(column(), 640, H, .8) + g(column(), 740, H, .9), prop: cactus, wx: "dust" },
 { sky: "#4a1a3a,#c8485a,#5a2a4a,#1f0f22", sand: "#a89a8a,#5a4a4a", sun: "moon", bg: P(`M-10 ${H} V170 L140 110 L300 176 L470 130 L640 180 L860 120 L1020 170 L1210 120 V${H}Z`, "#3a1a30") + g(skull, 250, H, 1.05) + g(skull, 940, H, .85), prop: torch, wx: "ember" },
 { sky: "#a8d8f8,#f0faff,#5a9ac8,#24507a", sand: "#ffffff,#b8d8f0", sun: "sun", bg: many([-60, 180, 420, 640, 880, 1040], (x, i) => g(peak, x, H, .9 + (i % 2) * .3)), prop: pine, wx: "snow" },
 { sky: "#23263f,#5a5f8a,#24405e,#0e1a2a", sand: "#8a90a0,#4a5060", sun: "", bg: many([-20, 160, 330, 560, 760, 900, 1080], (x, i) => g(spike(["#2a2d44", "#363a56"][i % 2]), x, H, 1 + (i % 3) * .2)), prop: fit(deadTree, 34, 140, .95), wx: "rain" },
 { sky: "#3a0f0f,#d8481a,#a82a0a,#3a0a05", sand: "#6a4038,#33201e", sun: "", bg: P(`M-10 ${H} V170 L200 130 L420 180 L700 140 L960 184 L1210 140 V${H}Z`, "#2a1412") + g(volcano, 40, H, 1.1) + g(volcano, 800, H, 1.05), prop: rock, wx: "ember" },
 { sky: "#4a9aff,#c8ecff,#e8f6ff,#9ac8ee", sand: "#a8e088,#5aa84a", sun: "sun", bg: g(floatIsle, 90, 80, 1.1) + g(floatIsle, 900, 60, 1.3) + g(floatIsle, 420, 110, .7) + many([-40, 170, 380, 620, 830, 1040], (x, i) => g(cloudB, x, H + 6, 1.1 + (i % 2) * .25)), prop: mill, wx: "wind" },
 { sky: "#12302e,#3a7a6a,#0f4a48,#04201f", sand: "#7a8a6a,#3a4a3a", sun: "", bg: many([60, 270, 470, 690, 880, 1080], (x, i) => g(tent(["#a83a5a", "#8a2a5a"][i % 2]), x, H + 4, .85 + (i % 3) * .16)), prop: fit(tent("#c04a6a"), 14, 140, .66), wx: "rain" },
 { sky: "#1a0f33,#5a3a8a,#241246,#0a0418", sand: "#5a4680,#2a1d44", sun: "moon", bg: P(`M-10 ${H} V176 Q200 140 420 180 Q640 150 860 182 Q1040 150 1210 176 V${H}Z`, "#2f1c4e") + many([60, 210, 380, 600, 790, 960, 1120], (x, i) => g(deadTree, x, 196, 1 + (i % 3) * .2)), prop: lantern, wx: "fog" },
 { sky: "#2a1a6a,#b88aff,#2a6ad8,#142a6a", sand: "#c8d8ff,#7a88d8", sun: "", bg: many([50, 190, 330, 520, 690, 840, 990, 1130], (x, i) => g(crystal(...[["#7af0ff", "#2ab0e0"], ["#ff9af0", "#c84ac8"], ["#b8a0ff", "#7048e0"]][i % 3]), x, H, 1.1 + (i % 3) * .28)), prop: fit(crystal("#7af0ff", "#2ab0e0"), 34, 140, 1.05), wx: "spark" },
 { sky: "#6a6a58,#d8c890,#5a6a58,#2a3428", sand: "#b0a888,#6a6450", sun: "sun", bg: P(`M-10 ${H} V176 Q300 140 600 182 Q900 146 1210 178 V${H}Z`, "#6a7a4a") + g(titan, 220, H, 1) + g(titan, 960, H, 1.05) + g(column("#a39d88"), 440, H, .9) + g(column("#a39d88"), 700, H, 1.1), prop: fit(column("#b0a888"), 18, 140, 1.15), wx: "dust" },
 { sky: "#020816,#0a2a5a,#04122e,#01040c", sand: "#2a4a6a,#0f2238", sun: "", bg: P(`M-10 ${H} V170 L160 120 L330 176 L560 130 L800 180 L1000 120 L1210 170 V${H}Z`, "#071a38") + many([60, 170, 300, 460, 640, 780, 930, 1070, 1160], (x, i) => g(kelp(["#1a8a6a", "#2ab8a0"][i % 2]), x, H, .8 + (i % 3) * .18)) + many([230, 540, 880], x => `<circle class="glow" cx="${x}" cy="84" r="20" fill="#5affd8" opacity=".35"/><circle cx="${x}" cy="84" r="6" fill="#d8fff4"/>`), prop: fit(kelp("#2ab8a0"), 45, 140, .66), wx: "bubble" },
 { sky: "#083a4a,#3ad8c8,#0a6a7a,#042a38", sand: "#ffe08a,#c89a2a", sun: "", bg: P(`M-10 ${H} V184 Q300 160 600 186 Q900 160 1210 184 V${H}Z`, "#0a4a58") + g(palace, 250, H, .95) + g(palace, 950, H, .95), prop: trident, wx: "spark" }
];
const N = { bubble: 14, dust: 14, ember: 18, snow: 34, rain: 40, wind: 8, fog: 5, spark: 18 };
const rnd = (i, k) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x); };
window.KS = {
  get: i => L[i],
  bg: (i, narrow) => `<svg viewBox="0 0 ${narrow ? 500 : W} ${H}" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${L[i].bg}</svg>`,
  prop: i => L[i].prop,
  wx: i => { const k = L[i].wx; return k ? Array.from({ length: N[k] }, (_, n) => `<i style="left:${(rnd(n, 1) * 100).toFixed(1)}%;top:${(rnd(n, 2) * 100).toFixed(1)}%;--s:${(.6 + rnd(n, 3)).toFixed(2)};animation-delay:-${(rnd(n, 4) * 8).toFixed(2)}s"></i>`).join("") : ""; }
};
})();
