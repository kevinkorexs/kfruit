// Pets, crew and achievements: names, numbers and artwork. The rules that use them live in game.js.
window.KX = (() => {
const O = "#1a0d05";
const PET_RANKS = ["Common", "Uncommon", "Rare", "Legendary", "Mythical"];
const PET_BASE = [.1, .2, .35, .6, 1];
const PET_BONUS = { dmg: "damage", money: "money", xp: "Exp", luck: "drop luck" };
const EGGS = {
  sea: { name: "Sea Egg", odds: [.5, .28, .15, .06, .01], c1: "#8fe3ff", c2: "#2a8ed8" },
  gold: { name: "Golden Egg", odds: [0, .35, .4, .2, .05], c1: "#ffe07a", c2: "#e0a21c" }
};
const PETS = [
  { id: "crab", n: "Snippy Crab", rk: 0, b: "dmg", c: "#ff5a3c" },
  { id: "gull", n: "Greedy Gull", rk: 0, b: "money", c: "#f4f7fa" },
  { id: "turtle", n: "Wise Turtle", rk: 0, b: "xp", c: "#6fcf5a" },
  { id: "monkey", n: "Deck Monkey", rk: 1, b: "money", c: "#a8683a" },
  { id: "puffer", n: "Puffy", rk: 1, b: "dmg", c: "#ffd04a" },
  { id: "parrot", n: "Captain's Parrot", rk: 1, b: "xp", c: "#35c46a" },
  { id: "octo", n: "Lucky Octo", rk: 2, b: "luck", c: "#ff7ab8" },
  { id: "shark", n: "Baby Shark", rk: 2, b: "dmg", c: "#5a9ad0" },
  { id: "chest", n: "Mimic Chest", rk: 2, b: "money", c: "#a8682e" },
  { id: "ghost", n: "Ghost Sailor", rk: 3, b: "xp", c: "#dfe9ff" },
  { id: "skull", n: "Cursed Skull", rk: 3, b: "dmg", c: "#efe9d6" },
  { id: "kraken", n: "Kraken Jr", rk: 4, b: "dmg", c: "#8a4ad8" },
  { id: "dragon", n: "Sea Dragon", rk: 4, b: "money", c: "#e0342a" },
  { id: "phoenix", n: "Storm Phoenix", rk: 4, b: "xp", c: "#ff9a2a" }
];

function petSvg(p) {
  const c = p.c, st = `stroke="${O}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`;
  const shape = (d, f) => `<path d="${d}" fill="${f}" ${st}/>`;
  const mirror = s => `${s}<g transform="translate(100 0) scale(-1 1)">${s}</g>`;
  const round = `<ellipse cx="50" cy="56" rx="28" ry="26" fill="${c}" ${st}/>`;
  const shine = `<ellipse cx="39" cy="42" rx="7" ry="4" fill="#fff" opacity=".45" transform="rotate(-25 39 42)"/>`;
  const eyes = (y = 50, dx = 11, dark = O) => [50 - dx, 50 + dx].map(x => `<rect x="${x - 5}" y="${y - 6}" width="10" height="12" rx="2" fill="#fff" stroke="${O}" stroke-width="2.5"/><rect x="${x - 1}" y="${y - 3}" width="5" height="7" fill="${dark}"/>`).join("");
  const smile = (y = 64) => `<path d="M43 ${y} Q50 ${y + 7} 57 ${y}" fill="none" ${st}/>`;
  const beak = f => shape("M42 58 H58 L50 70Z", f);
  const wing = f => mirror(shape("M24 52 Q4 40 6 62 Q14 74 28 68Z", f));
  const legs = mirror(`<path d="M42 80 V90 H36" fill="none" ${st}/>`);
  const tentacles = [26, 38, 50, 62, 74].map((x, i) => `<path d="M${x} 72 Q${x - 6} 84 ${x + (i % 2 ? 5 : -5)} 92" fill="none" stroke="${O}" stroke-width="13" stroke-linecap="round"/><path d="M${x} 72 Q${x - 6} 84 ${x + (i % 2 ? 5 : -5)} 92" fill="none" stroke="${c}" stroke-width="6" stroke-linecap="round"/>`).join("");
  const art = {
    crab: () => mirror(shape("M24 48 Q8 46 10 28 L18 34 L22 22 Q34 34 26 48Z", c) + `<path d="M28 74 L18 84 M36 78 L30 90" fill="none" ${st}/>`) + `<ellipse cx="50" cy="60" rx="30" ry="21" fill="${c}" ${st}/>` + shine + eyes(52) + smile(68),
    gull: () => legs + wing("#b8c4d0") + round + shine + eyes() + beak("#ffb020"),
    turtle: () => mirror(shape("M26 74 Q12 76 14 88 H30Z", c)) + shape("M16 70 Q18 28 50 28 Q82 28 84 70Z", "#8a5a2a") + `<path d="M50 28 V46 M34 34 L38 48 M66 34 L62 48" ${st}/>` + `<ellipse cx="50" cy="66" rx="24" ry="19" fill="${c}" ${st}/>` + eyes(62) + smile(74),
    monkey: () => mirror(`<circle cx="20" cy="50" r="10" fill="${c}" ${st}/><circle cx="20" cy="50" r="4" fill="#f2c79a"/>`) + round + shape("M30 56 Q30 42 50 46 Q70 42 70 56 Q72 78 50 78 Q28 78 30 56Z", "#f2c79a") + eyes(54) + smile(68) + shape("M26 38 Q50 16 74 38 Q50 32 26 38Z", "#c8322a"),
    puffer: () => [0, 40, 80, 120, 160, 200, 240, 280, 320].map(a => `<path d="M44 32 L50 16 L56 32Z" fill="#e08a1a" ${st} transform="rotate(${a} 50 56)"/>`).join("") + round + `<ellipse cx="50" cy="70" rx="17" ry="9" fill="#fff6d8"/>` + shine + eyes() + `<circle cx="50" cy="66" r="4" fill="${O}"/>`,
    parrot: () => shape("M44 34 Q36 12 54 14 Q48 22 58 32Z", "#ff4b5c") + legs + wing("#2a8ed8") + round + `<ellipse cx="50" cy="72" rx="14" ry="8" fill="#ffe07a"/>` + shine + eyes() + shape("M40 56 Q50 50 60 56 Q58 72 48 72 Q50 64 40 56Z", "#ffb020"),
    octo: () => tentacles + shape("M20 68 Q14 20 50 20 Q86 20 80 68 Q50 80 20 68Z", c) + shine + eyes(52) + smile(64),
    shark: () => shape("M42 34 L54 10 L62 36Z", c) + mirror(shape("M26 62 L8 74 L28 76Z", c)) + round + `<path d="M28 66 Q50 58 72 66 Q66 82 50 82 Q34 82 28 66Z" fill="#fff"/>` + shine + eyes(48) + shape("M36 66 H64 L58 74 L53 67 L48 74 L43 67 L40 73Z", "#fff"),
    chest: () => shape("M18 58 H82 V86 H18Z", c) + shape("M18 52 Q18 24 50 24 Q82 24 82 52Z", c) + shape("M22 52 H78 V60 L70 54 L62 60 L54 54 L46 60 L38 54 L30 60 L22 54Z", "#fff") + `<path d="M30 28 V50 M70 28 V50 M30 62 V86 M70 62 V86" stroke="#ffd84a" stroke-width="6"/>` + eyes(42) + `<rect x="43" y="62" width="14" height="14" rx="2" fill="#ffd84a" ${st}/>`,
    ghost: () => shape("M22 86 V48 Q22 18 50 18 Q78 18 78 48 V86 L69 78 L60 88 L50 78 L40 88 L31 78Z", c) + shine + eyes(46) + `<ellipse cx="50" cy="66" rx="6" ry="8" fill="${O}"/>` + shape("M30 28 Q50 4 70 28 Q50 22 30 28Z", "#1d1d1d"),
    skull: () => shape("M20 50 Q20 18 50 18 Q80 18 80 50 Q80 62 68 66 V82 H32 V66 Q20 62 20 50Z", c) + [38, 62].map(x => `<rect x="${x - 8}" y="40" width="16" height="17" rx="4" fill="${O}"/><rect x="${x - 3}" y="46" width="6" height="6" fill="#ff3030"/>`).join("") + `<path d="M50 58 l-4 7 h8Z" fill="${O}"/><path d="M42 72 V82 M50 72 V82 M58 72 V82" stroke="${O}" stroke-width="3"/>`,
    kraken: () => tentacles + shape("M16 68 Q8 14 50 12 Q92 14 84 68 Q50 82 16 68Z", c) + `<circle cx="32" cy="32" r="5" fill="#c9a0ff"/><circle cx="66" cy="26" r="6" fill="#c9a0ff"/>` + shape("M34 22 L38 6 L46 16 L50 2 L54 16 L62 6 L66 22Z", "#ffd84a") + eyes(50, 13, "#8a1010") + smile(66),
    dragon: () => mirror(shape("M26 46 L4 24 L8 50 L2 62 L28 68Z", "#ffb020") + shape("M36 34 L28 12 L46 28Z", "#fff3d2")) + round + `<ellipse cx="50" cy="72" rx="15" ry="9" fill="#ffd98a"/>` + shine + eyes(50, 11, "#8a1010") + `<circle cx="45" cy="64" r="2" fill="${O}"/><circle cx="55" cy="64" r="2" fill="${O}"/>` + shape("M40 70 H60 L56 76 L50 71 L44 76Z", "#fff"),
    phoenix: () => shape("M38 34 Q34 14 44 18 Q48 2 54 16 Q66 10 62 34Z", "#ffe07a") + wing("#ff4b2a") + mirror(shape("M44 78 Q36 90 28 96 Q46 98 50 82Z", "#ff4b2a")) + round + shine + eyes() + beak("#ffe07a")
  }[p.id];
  return `<svg viewBox="0 0 100 100" aria-hidden="true">${art()}</svg>`;
}

const eggSvg = e => `<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M50 8 Q84 42 80 66 Q74 92 50 92 Q26 92 20 66 Q16 42 50 8Z" fill="${e.c1}" stroke="${O}" stroke-width="5"/><path d="M22 58 L34 48 L44 60 L56 48 L66 60 L78 50 L80 66 Q50 80 20 66Z" fill="${e.c2}" stroke="${O}" stroke-width="3" stroke-linejoin="round"/><ellipse cx="38" cy="32" rx="6" ry="10" fill="#fff" opacity=".5" transform="rotate(25 38 32)"/></svg>`;

// lv: level needed to hire. rate: % of your tap damage dealt every second, per crew level.
const CREW = [
  { id: "cabin", n: "Cabin Boy Finn", lv: 1, rate: 2, look: { hat: "band", band: "#2a8ed8", coat: "#3a8ed8", stripes: "#2a4a8a" } },
  { id: "cook", n: "Cook Marlow", lv: 50, rate: 2, look: { hat: "band", band: "#f4f7fa", coat: "#e8e8e8", beard: "#c98a4a" } },
  { id: "gunner", n: "Gunner Pip", lv: 150, rate: 3, look: { hat: "tri", coat: "#3f8a3f", patch: 1, skin: "#c98e5e" } },
  { id: "medic", n: "Doc Coral", lv: 300, rate: 4, look: { hat: "cap", hatc: "#f4f7fa", feather: "#ff7ab8", coat: "#e86aa0" } },
  { id: "navi", n: "Navigator Isla", lv: 600, rate: 5, look: { hat: "cap", hatc: "#6a2bd9", feather: "#ffd84a", coat: "#7a3ab8", skin: "#8a5a3a" } },
  { id: "bosun", n: "Bosun Grit", lv: 1000, rate: 6, look: { hat: "band", band: "#1d1d1d", coat: "#5a3a20", beard: "#1a1a1a", angry: 1 } },
  { id: "bones", n: "Bones", lv: 1600, rate: 8, look: { skull: 1, skin: "#efe9d6", hat: "tri", coat: "#2a2a3a" } },
  { id: "legend", n: "The Old Legend", lv: 2200, rate: 10, look: { hat: "crown", coat: "#b3261e", beard: "#f4f7fa", skin: "#e0b088" } }
];

// m: which counter it checks. t: the title it unlocks.
const ACH = [
  { id: "k1", n: "First Blood", d: "Beat 10 enemies", m: "kills", g: 10, gems: 3 },
  { id: "k2", n: "Pirate Hunter", d: "Beat 500 enemies", m: "kills", g: 500, gems: 10, t: "Pirate Hunter" },
  { id: "k3", n: "Terror of the Seas", d: "Beat 10,000 enemies", m: "kills", g: 10000, gems: 50, t: "Terror of the Seas" },
  { id: "b1", n: "Boss Breaker", d: "Beat 5 bosses", m: "boss", g: 5, gems: 5 },
  { id: "b2", n: "Captain Slayer", d: "Beat 100 bosses", m: "boss", g: 100, gems: 40, t: "Captain Slayer" },
  { id: "l1", n: "Getting Stronger", d: "Reach level 100", m: "top", g: 100, gems: 10 },
  { id: "l2", n: "Grand Pirate", d: "Reach level 1,000", m: "top", g: 1000, gems: 40, t: "Grand Pirate" },
  { id: "l3", n: "Pirate Legend", d: "Reach level 3,000", m: "top", g: 3000, gems: 150, t: "Pirate Legend" },
  { id: "f1", n: "Fruit Taster", d: "Find 5 different fruits", m: "fruits", g: 5, gems: 8 },
  { id: "f2", n: "Fruit Master", d: "Find 20 different fruits", m: "fruits", g: 20, gems: 30, t: "Fruit Master" },
  { id: "f3", n: "Full Fruit Index", d: "Find every fruit", m: "fruits", g: 43, gems: 150, t: "Fruit King" },
  { id: "p1", n: "Best Friends", d: "Hatch 3 different pets", m: "pets", g: 3, gems: 8 },
  { id: "p2", n: "Zookeeper", d: "Hatch every pet", m: "pets", g: 14, gems: 100, t: "Zookeeper" },
  { id: "r1", n: "Raider", d: "Reach raid floor 10", m: "raid", g: 10, gems: 10 },
  { id: "r2", n: "Raid Boss", d: "Reach raid floor 100", m: "raid", g: 100, gems: 60, t: "Raid Boss" },
  { id: "c1", n: "Combo King", d: "Hit a 100 combo", m: "combo", g: 100, gems: 10, t: "Combo King" },
  { id: "n1", n: "Born Again", d: "Rebirth once", m: "rb", g: 1, gems: 20, t: "Reborn" },
  { id: "n2", n: "Immortal", d: "Rebirth 10 times", m: "rb", g: 10, gems: 150, t: "Immortal" }
];

return { PETS, PET_RANKS, PET_BASE, PET_BONUS, EGGS, CREW, ACH, petSvg, eggSvg };
})();
