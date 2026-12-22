// titles shown over your pirate and on the leaderboard: n name, f font, s colour style, m/g counter and goal, d how to get it
(() => {
const FONTS = [["pirata-one", "Pirate"], ["bangers", "Comic"], ["creepster", "Horror"], ["press-start-2p", "Pixel"], ["orbitron", "Sci-fi"], ["cinzel-decorative", "Royal"], ["permanent-marker", "Marker"], ["audiowide", "Racer"], ["uncial-antiqua", "Ancient"], ["luckiest-guy", "Cartoon"], ["monoton", "Neon"], ["rye", "Western"], ["black-ops-one", "Army"], ["", "Clean"], ["", "Clean italic"], ["", "Fancy"], ["", "Fancy italic"]].map(([id, n]) => ({ id, n }));
const COLORS = [["f0", "Green"], ["f1", "Lime"], ["f2", "Cyan"], ["f3", "Yellow"], ["f4", "Red"], ["god", "Rainbow"], ["secret", "Black and white"], ["og", "Black and yellow"], ["pirate", "Pirate gold"], ["taco", "Orange"], ["owner", "White shine"], ["ice", "Ice"], ["fire", "Fire"], ["toxic", "Toxic"], ["sea", "Ocean"], ["galaxy", "Galaxy"], ["candy", "Candy"], ["blood", "Blood"], ["gw", "White glow"], ["gb", "Blue glow"], ["gc", "Cyan glow"], ["gg", "Green glow"], ["gy", "Gold glow"], ["go", "Orange glow"], ["gr", "Red glow"], ["gp", "Purple glow"], ["gk", "Pink glow"], ["gd", "Dark glow"], ["emo", "No color (for emoji)"]].map(([id, n]) => ({ id, n }));
const T = [
  ["Landlubber", 6, "f0", "top", 1, "Start playing"],
  ["Deckhand", 11, "f1", "top", 25, "Reach level 25"],
  ["Swashbuckler", 0, "sea", "top", 250, "Reach level 250"],
  ["Sea Wolf", 12, "ice", "top", 500, "Reach level 500"],
  ["Grand Pirate", 0, "pirate", "top", 1000, "Reach level 1,000"],
  ["Sea Warlord", 8, "blood", "top", 2000, "Reach level 2,000"],
  ["Pirate Legend", 5, "f3", "top", 3000, "Reach level 3,000"],
  ["Pirate Hunter", 11, "taco", "kills", 500, "Beat 500 enemies"],
  ["Terror of the Seas", 2, "toxic", "kills", 10000, "Beat 10,000 enemies"],
  ["Grim Reaper", 2, "secret", "kills", 50000, "Beat 50,000 enemies"],
  ["Captain Slayer", 12, "blood", "boss", 100, "Beat 100 bosses"],
  ["Kraken Killer", 8, "sea", "boss", 500, "Beat 500 bosses"],
  ["Fruit Master", 9, "candy", "fruits", 20, "Find 20 different fruits"],
  ["Fruit King", 5, "god", "fruits", 43, "Find every fruit"],
  ["Zookeeper", 1, "f0", "pets", 14, "Hatch every pet"],
  ["Dungeon Runner", 3, "f1", "raid", 25, "Reach raid floor 25"],
  ["Raid Boss", 3, "fire", "raid", 100, "Reach raid floor 100"],
  ["Combo King", 1, "fire", "combo", 100, "Hit a 100 combo"],
  ["Fastest Hands", 7, "f2", "combo", 500, "Hit a 500 combo"],
  ["Reborn", 4, "ice", "rb", 1, "Rebirth once"],
  ["Ascended", 10, "galaxy", "rb", 5, "Rebirth 5 times"],
  ["Immortal", 5, "secret", "rb", 10, "Rebirth 10 times"],
  ["Pirate God", 0, "god", "rb", 25, "Rebirth 25 times"],
  ["Greenhorn", 14, "gg", "kills", 25, "Beat 25 enemies"],
  ["Storm Chaser", 14, "gb", "top", 700, "Reach World 2 (level 700)"],
  ["Abyss Walker", 15, "gp", "top", 1500, "Reach World 3 (level 1,500)"],
  ["Nightmare of the Navy", 13, "gr", "kills", 25000, "Beat 25,000 enemies"],
  ["Boss Bully", 13, "go", "boss", 25, "Beat 25 bosses"],
  ["Tide Breaker", 14, "gc", "boss", 250, "Beat 250 bosses"],
  ["The Precise", 16, "gw", "crit", 100, "Land 100 critical hits"],
  ["Sharpshooter", 13, "gy", "crit", 1000, "Land 1,000 critical hits"],
  ["Pocket Change", 13, "gg", "rich", 1e6, "Hold $1M at once"],
  ["Loaded", 13, "gy", "rich", 1e9, "Hold $1B at once"],
  ["Richer Than The King", 15, "pirate", "rich", 1e12, "Hold $1T at once"],
  ["The Fabulous", 15, "gk", "fruits", 30, "Find 30 different fruits"],
  ["Overconfident", 14, "go", "die", 5, "Get knocked out 5 times"],
  ["Fish Food", 16, "gc", "die", 50, "Get knocked out 50 times"],
  ["I Died 100 Times For This Title", 16, "gw", "die", 100, "Get knocked out 100 times"],
  ["Too Slow", 14, "gd", "esc", 5, "Let 5 bosses escape"],
  ["He Got Away Again", 15, "gb", "esc", 25, "Let 25 bosses escape"],
  ["🍎", 13, "emo", "fruits", 5, "Find 5 different fruits"],
  ["🦜", 13, "emo", "pets", 5, "Hatch 5 different pets"],
  ["💀", 13, "emo", "kills", 1000, "Beat 1,000 enemies"],
  ["⚓", 13, "emo", "top", 300, "Reach level 300"],
  ["🐙", 13, "emo", "boss", 50, "Beat 50 bosses"],
  ["💰", 13, "emo", "rich", 1e8, "Hold $100M at once"],
  ["👑", 13, "emo", "rb", 3, "Rebirth 3 times"],
  ["Beta Tester", 4, "toxic", null, 0, "Test the game early, an admin gives it out"],
  ["Lucky", 9, "f3", null, 0, "Get picked by an admin"],
  ["Event Winner", 1, "pirate", null, 0, "Win an event run by an admin"],
  ["VIP", 10, "candy", null, 0, "Be made a VIP by an admin"],
  ["OG", 9, "og", null, 0, "Be one of the first players, an admin gives it out"],
  ["Admin", 12, "taco", "admin", 0, "Be an admin of KFruit"],
  ["Owner", 5, "god", "owner", 0, "Be an owner of KFruit"]
].map(([n, f, s, m, g, d]) => ({ n, f, s, m, g, d, c: s === "emo" ? "emoji" : { top: "level", rb: "level", kills: "fight", boss: "fight", crit: "fight", combo: "fight", raid: "fight", fruits: "loot", pets: "loot", rich: "loot", die: "fun", esc: "fun" }[m] || "special" }));
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
// custom titles from admins are stored as "*font|colour|text"
const parse = v => {
  v = String(v || ""); if (!v) return null;
  const known = T.find(t => t.n === v); if (known) return known;
  const c = /^\*(\d+)\|(\d+)\|(.{1,24})$/.exec(v);
  return c && FONTS[c[1]] && COLORS[c[2]] ? { n: c[3], f: +c[1], s: COLORS[c[2]].id, d: "Made for you" } : { n: v.slice(0, 24), f: 0, s: "pirate", d: "" };
};
const html = v => { const t = typeof v === "object" && v ? v : parse(v); return t ? `<span class="rn tt ${t.s} ft${t.f}${t.n.length > 22 ? " xl" : t.n.length > 14 ? " long" : ""}" data-n="${esc(t.n)}">${esc(t.n)}</span>` : ""; };
window.KT = { T, FONTS, COLORS, parse, html };
})();
