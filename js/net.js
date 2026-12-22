(() => {
const CFG = window.KF_CONFIG || {};
const DOMAIN = "kfruit.game";
const DEF_GLOBAL = {ann:null,poll:null,boost:{x:1,until:0},party:0,timer:0,sound:null,update:{ver:"3.0",text:"300 rarities with moving colors, a different look for every island, titles, damage up to 1 billion, and you stay on the boss after you win!"}};
const clean = n => String(n || "").trim().toLowerCase();
const validName = n => /^[a-z0-9_]{3,16}$/.test(n);
const validPin = p => /^\d{4}$/.test(p);
const emitter = () => { const l = []; return { on: f => l.push(f), emit: v => l.forEach(f => f(v)) }; };
const events = () => ({ global: emitter(), gift: emitter(), ban: emitter(), role: emitter() });
const withGlobal = g => Object.assign({}, DEF_GLOBAL, g || {}, { boost: Object.assign({}, DEF_GLOBAL.boost, (g || {}).boost), update: Object.assign({}, DEF_GLOBAL.update, (g || {}).update) });

function FireNet() {
  firebase.initializeApp(CFG.firebase);
  const auth = firebase.auth(), db = firebase.database(), TS = firebase.database.ServerValue.TIMESTAMP;
  let offset = 0;
  db.ref(".info/serverTimeOffset").on("value", s => offset = s.val() || 0);
  const N = { online: true, me: null, ev: events(), serverNow: () => Date.now() + offset };
  N.isStaff = () => !!N.me && (N.me.role === "admin" || N.me.role === "owner");
  db.ref("global").on("value", s => N.ev.global.emit(withGlobal(s.val())));

  async function attach(user) {
    const name = (user.email || "").split("@")[0];
    N.me = { uid: user.uid, name, role: null };
    if ((CFG.ownerUsernames || []).map(clean).includes(name)) {
      const r = await db.ref("roles/" + user.uid).get();
      if (r.val() !== "owner") await db.ref("roles/" + user.uid).set("owner").catch(() => {});
    }
    await new Promise(res => db.ref("roles/" + user.uid).on("value", s => { N.me.role = s.val(); N.ev.role.emit(N.me.role); res(); }));
    db.ref("bans/" + user.uid).on("value", s => N.ev.ban.emit(!!s.val()));
    db.ref("gifts/" + user.uid).on("child_added", s => { const g = s.val(); s.ref.remove().catch(() => {}); N.ev.gift.emit(g); });
    return N.me;
  }

  N.restore = () => new Promise(res => { const off = auth.onAuthStateChanged(async u => { off(); res(u ? await attach(u) : null); }); });

  N.login = async (name, pin) => {
    name = clean(name); pin = String(pin || "").trim();
    if (!validName(name)) throw new Error("Username: 3 to 16 letters, numbers or _");
    if (!validPin(pin)) throw new Error("PIN must be 4 numbers");
    const email = name + "@" + DOMAIN, pw = "kfruit-" + pin;
    let cred;
    try { cred = await auth.signInWithEmailAndPassword(email, pw); }
    catch (e) {
      if (e.code === "auth/too-many-requests") throw new Error("Too many tries. Wait a bit and try again.");
      if (!["auth/user-not-found", "auth/invalid-credential", "auth/invalid-login-credentials", "auth/wrong-password"].includes(e.code)) throw new Error("Login failed: " + (e.code || e.message));
      try {
        cred = await auth.createUserWithEmailAndPassword(email, pw);
        await db.ref("pins/" + cred.user.uid).set({ name, pin });
      } catch (e2) {
        if (e2.code === "auth/email-already-in-use") throw new Error("Wrong PIN for that username");
        throw new Error("Sign up failed: " + (e2.code || e2.message));
      }
    }
    return attach(cred.user);
  };
  // online / idle / offline, only readable by admins and owners
  let mode = null, since = 0;
  const statRef = () => db.ref("status/" + N.me.uid);
  const pushStatus = () => { if (N.me && mode) statRef().set({ s: mode, at: TS, since: Math.min(since, N.serverNow() - 1000) }).catch(() => {}); };
  const armOff = () => { if (N.me && mode) return statRef().onDisconnect().set({ s: "off", at: TS, since: TS }).catch(() => {}); };
  db.ref(".info/connected").on("value", s => { if (s.val() && mode) { armOff(); pushStatus(); } });
  setInterval(pushStatus, 60000);
  N.setStatus = m => { if (!N.me || m === mode) return; const first = !mode; mode = m; since = N.serverNow(); if (first) armOff(); pushStatus(); };
  N.onStatus = (cb, fail) => { const ref = db.ref("status"), f = s => cb(s.val() || {}); ref.on("value", f, () => fail && fail()); return () => ref.off("value", f); };
  N.pin = async uid => { const v = (await db.ref("pins/" + uid).get()).val(); return v ? v.pin : null; };
  N.logout = async () => {
    if (N.me && mode) { mode = null; await statRef().set({ s: "off", at: TS, since: TS }).catch(() => {}); }
    await auth.signOut(); location.reload();
  };

  N.loadSave = async () => (await db.ref("saves/" + N.me.uid).get()).val();
  N.save = S => {
    if (!N.me) return;
    db.ref("saves/" + N.me.uid).set(JSON.parse(JSON.stringify(S))).catch(() => {});
    db.ref("players/" + N.me.uid).set({ name: N.me.name, lvl: S.lvl, kills: S.kills, at: TS, rb: S.rb || 0, title: S.title || null }).catch(() => {});
  };

  N.leaderboard = async () => {
    const s = await db.ref("players").get();
    const bans = (await db.ref("bans").get()).val() || {};
    const out = [];
    s.forEach(c => { if (!bans[c.key]) out.push({ uid: c.key, name: c.val().name, lvl: c.val().lvl, rb: c.val().rb || 0, title: c.val().title || null }); });
    return out;
  };
  N.players = async () => {
    const [p, r, b] = await Promise.all(["players", "roles", "bans"].map(k => db.ref(k).get()));
    const P = p.val() || {}, R = r.val() || {}, B = b.val() || {};
    return Object.entries(P).map(([uid, v]) => ({ uid, name: v.name, lvl: v.lvl, at: v.at || 0, kills: v.kills || 0, rb: v.rb || 0, title: v.title || null, role: R[uid] || "player", banned: !!B[uid] }));
  };
  N.setRole = (uid, role) => db.ref("roles/" + uid).set(role || null);
  N.setBan = (uid, on) => db.ref("bans/" + uid).set(on ? { by: N.me.name, at: TS } : null);

  N.codes = async () => (await db.ref("codes").get()).val() || {};
  N.createCode = (c, o) => db.ref("codes/" + c).set(o);
  N.deleteCode = c => db.ref("codes/" + c).remove();
  N.redeem = async c => {
    const mark = db.ref("redeemed/" + N.me.uid + "/" + c);
    if ((await mark.get()).exists()) return { msg: "You already used this code!" };
    const ref = db.ref("codes/" + c), keep = () => {};
    ref.on("value", keep);
    try {
      const cur = (await ref.get()).val();
      if (!cur || (cur.exp && cur.exp < N.serverNow())) return { msg: "Invalid or expired code" };
      let got = null;
      const r = await ref.transaction(v => {
        if (!v) return;
        if (!(v.left > 0)) { got = null; return; }
        got = v; return Object.assign({}, v, { left: v.left - 1 });
      });
      if (!r.committed || !got) return { msg: "Invalid or expired code" };
      await mark.set(true);
      return { reward: got };
    } finally { ref.off("value", keep); }
  };

  N.setGlobal = (k, v) => db.ref("global/" + k).set(v);
  N.resetAll = async t => { await db.ref("players").remove(); await db.ref("global/reset").set(t); };
  N.gift = (uid, g) => db.ref("gifts/" + uid).push(g);
  // the gift wipes their save the next time they play; only the player can delete their own save
  N.removePlayer = async uid => { await db.ref("gifts/" + uid).push({ type: "removed" }); await db.ref("roles/" + uid).remove(); await db.ref("players/" + uid).remove(); await db.ref("status/" + uid).remove().catch(() => {}); };
  N.wipe = () => Promise.all([db.ref("saves/" + N.me.uid).remove(), db.ref("players/" + N.me.uid).remove()]);
  N.vote = (id, i) => db.ref("votes/" + id + "/" + N.me.uid).set(i);
  N.onVotes = (id, cb) => { const ref = db.ref("votes/" + id), f = s => cb(s.val() || {}); ref.on("value", f, () => cb({})); return () => ref.off("value", f); };
  return N;
}

function LocalNet() {
  const K = "kfruit_net";
  let D = null;
  try { D = JSON.parse(localStorage.getItem(K)); } catch (e) {}
  if (!D) {
    D = { players: {}, roles: {}, bans: {}, pins: {}, codes: {}, redeemed: {}, global: {} };
    [["player_one",58],["fruitfan22",230],["blade_master",870]].forEach(([n, l], i) => {
      const u = "sample" + i; D.players[u] = { name: n, lvl: l, at: i ? Date.now() - i * 9e6 : Date.now(), kills: l * 12 }; D.pins[u] = { name: n, pin: String(1000 + Math.floor(Math.random() * 9000)) };
    });
  }
  const put = () => { try { localStorage.setItem(K, JSON.stringify(D)); } catch (e) {} };
  const N = { online: false, me: { uid: "local", name: "you", role: null }, ev: events(), serverNow: () => Date.now() };
  N.isStaff = () => N.me.role === "admin" || N.me.role === "owner";
  const pubG = () => N.ev.global.emit(withGlobal(D.global));
  N.restore = async () => { setTimeout(pubG); return N.me; };
  N.ownerLogin = code => {
    if (clean(code) !== clean(CFG.offlineOwnerCode || "kfruitowner")) return false;
    N.me.role = "owner"; N.ev.role.emit("owner"); return true;
  };
  N.logout = () => { N.me.role = null; N.ev.role.emit(null); };
  N.loadSave = async () => { try { return JSON.parse(localStorage.getItem("kfruit")); } catch (e) { return null; } };
  N.save = S => { try { localStorage.setItem("kfruit", JSON.stringify(S)); } catch (e) {} D.players.local = { name: "you", lvl: S.lvl, rb: S.rb || 0, title: S.title || null }; put(); };
  N.leaderboard = async () => Object.entries(D.players).filter(([u]) => !D.bans[u]).map(([uid, v]) => ({ uid, name: v.name, lvl: v.lvl, rb: v.rb || 0, title: v.title || null }));
  N.players = async () => Object.entries(D.players).filter(([u]) => u !== "x").map(([uid, v]) => ({ uid, name: v.name, lvl: v.lvl, at: v.at || 0, kills: v.kills || 0, rb: v.rb || 0, title: v.title || null, role: D.roles[uid] || "player", banned: !!D.bans[uid] }));
  N.setRole = async (u, r) => { if (r) D.roles[u] = r; else delete D.roles[u]; put(); };
  N.setBan = async (u, on) => { if (on) D.bans[u] = 1; else delete D.bans[u]; put(); };
  N.codes = async () => D.codes;
  N.createCode = async (c, o) => { D.codes[c] = o; put(); };
  N.deleteCode = async c => { delete D.codes[c]; put(); };
  N.redeem = async c => {
    if (D.redeemed[c]) return { msg: "You already used this code!" };
    const v = D.codes[c];
    if (!v || !(v.left > 0) || (v.exp && v.exp < Date.now())) return { msg: "Invalid or expired code" };
    v.left--; D.redeemed[c] = 1; put();
    return { reward: v };
  };
  N.setGlobal = async (k, v) => { const [a, b] = k.split("/"); if (b) { D.global[a] = Object.assign({}, D.global[a]); if (v === null) delete D.global[a][b]; else D.global[a][b] = v; } else D.global[k] = v; put(); pubG(); };
  N.resetAll = async t => { Object.keys(D.players).filter(u => !u.startsWith("sample")).forEach(u => delete D.players[u]); D.redeemed = {}; D.global.reset = t; put(); pubG(); };
  N.gift = async (u, g) => { if (u === "local") N.ev.gift.emit(g); };
  let mode = "on", since = Date.now(), statCb = null;
  const statAll = () => ({ local: { s: mode, at: Date.now(), since }, sample0: { s: "on", at: Date.now(), since: Date.now() - 12 * 6e4 }, sample1: { s: "idle", at: Date.now(), since: Date.now() - 7 * 6e4 }, sample2: { s: "off", at: Date.now() - 18e6, since: Date.now() - 18e6 } });
  N.setStatus = m => { if (m === mode) return; mode = m; since = Date.now(); if (statCb) statCb(statAll()); };
  N.onStatus = cb => { statCb = cb; setTimeout(() => cb(statAll())); return () => { statCb = null; }; };
  N.pin = async u => D.pins[u] ? D.pins[u].pin : null;
  N.removePlayer = async u => { delete D.players[u]; delete D.roles[u]; put(); };
  N.wipe = async () => localStorage.removeItem("kfruit");
  const voteCbs = {};
  N.vote = async (id, i) => {
    D.votes = D.votes || {};
    const v = D.votes[id] = D.votes[id] || {};
    if (v.local !== undefined) throw new Error("already voted");
    v.local = i;
    // offline test mode: the sample players vote too, so the bars have something to show
    Object.keys(D.players).filter(u => u.startsWith("sample")).forEach((u, k) => { if (v[u] === undefined) v[u] = (i + k + 1) % 2; });
    put(); (voteCbs[id] || []).forEach(f => f(Object.assign({}, v)));
  };
  N.onVotes = (id, cb) => { (voteCbs[id] = voteCbs[id] || []).push(cb); setTimeout(() => cb(Object.assign({}, (D.votes || {})[id] || {}))); return () => { voteCbs[id] = (voteCbs[id] || []).filter(f => f !== cb); }; };
  return N;
}

window.NET = CFG.firebase && window.firebase ? FireNet() : LocalNet();
})();
