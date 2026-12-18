{
// ---------- basis ----------
const Q = window.QUIZ;
const $ = s => document.querySelector(s);
const app = $("#app");
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const px = (id, w) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;
const params = new URLSearchParams(location.search);
const LOCAL = params.has("local");
const BROKER = params.get("b") === "hivemq" ? "wss://broker.hivemq.com:8884/mqtt" : "wss://broker.emqx.io:8084/mqtt";
const view = location.hash === "#scherm" ? "screen" : location.hash === "#quizmaster" ? "host" : "team";
const LETTERS = ["A", "B", "C", "D"];

// ---------- altijd de nieuwste vragen ----------
// GitHub Pages laat browsers index.html 10 minuten bewaren. Is er intussen een
// nieuwere versie online, dan halen we index.html vers op en laden we opnieuw.
(async function checkVersion() {
  try {
    const txt = await (await fetch("questions.js?nocache=" + Date.now(), { cache: "no-store" })).text();
    const live = (txt.match(/QUIZ_VERSION = "([^"]*)"/) || [])[1];
    if (!live || live === window.QUIZ_VERSION) return;
    const key = "lr-upd-" + live;
    if (sessionStorage.getItem(key)) return;   // al een keer geprobeerd: geen eindeloze lus
    sessionStorage.setItem(key, "1");
    await fetch(location.pathname, { cache: "reload" });
    location.reload();
  } catch (e) { /* offline of geblokkeerd: gewoon doorgaan */ }
})();
const store = {
  get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} }
};
const qOf = (r, q) => Q.rounds[r]?.questions[q];
const qk = (r, q) => `${r}-${q}`;
// "Schattingsvraag" of "vraag 3 van 8" (de schattingsvraag telt niet mee in de nummering).
function qLabel(r, i) {
  const qs = Q.rounds[r]?.questions || [];
  if (qs[i]?.t === "est") return "Schattingsvraag";
  const n = qs.slice(0, i).filter(q => q.t !== "est").length + 1;
  return `vraag ${n} van ${qs.filter(q => q.t !== "est").length}`;
}
const base = location.origin + location.pathname;
const teamLink = c => `${base}?c=${c}${LOCAL ? "&local=1" : ""}`;
const screenLink = c => `${base}?c=${c}${LOCAL ? "&local=1" : ""}#scherm`;

function applyTheme(r) {
  const t = (Q.rounds[r] || Q.rounds[0]).theme;
  const s = document.documentElement.style;
  for (const k in t) s.setProperty("--" + k, t[k]);
}
// Getallen voor schattingsvragen: "1.250", "1250", "3,5" en "3.5" mogen allemaal.
function parseNum(v) {
  let t = String(v ?? "").toLowerCase().replace(/\s/g, "");
  // woorden als "2,5 miljoen", "72k" of "3 mld" mogen ook
  const mult = [[/miljard|mld|billion|bn/, 1e9], [/miljoen|mln|million|mio/, 1e6], [/duizend|thousand|k$/, 1e3]].find(([re]) => re.test(t))?.[1] || 1;
  t = t.replace(/[^0-9.,-]/g, "");
  if (/^-?\d{1,3}(\.\d{3})+$/.test(t)) t = t.replace(/\./g, "");
  t = t.replace(",", ".");
  const n = /^-?\d*\.?\d+$/.test(t) ? parseFloat(t) : NaN;
  return Number.isFinite(n) ? Math.round(n * mult * 100) / 100 : null;
}
const fmtNum = n => Number(n).toLocaleString("nl-NL", { maximumFractionDigits: 2, useGrouping: Math.abs(n) >= 10000 });
// Leesbare grote getallen: 2.923.706.026 wordt "2,92 miljard".
const bigNum = n => { const a = Math.abs(n); return a >= 1e9 ? fmtNum(Math.round(n / 1e7) / 100) + " miljard" : a >= 1e6 ? fmtNum(Math.round(n / 1e4) / 100) + " miljoen" : fmtNum(n); };
const withUnit = (q, n) => bigNum(n) + (q.unit ? " " + q.unit : "");
function answerText(q) {
  if (q.show) return q.show;
  if (q.t === "est") return withUnit(q, q.a);
  return q.t === "mc" ? q.o[q.a] : q.a[0];
}
function shownAnswer(q, v) {
  if (v === undefined || v === null || v === "") return "";
  if (q.t === "est") return withUnit(q, v);
  return q.t === "mc" ? `${LETTERS[v] || ""}. ${q.o[v] ?? ""}` : String(v);
}

// ---------- nakijken ----------
const norm = s => String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")
  .replace(/[^a-z0-9 ]/g, " ").replace(/\b(de|het|een|the|a)\b/g, " ").replace(/\s+/g, " ").trim();
function lev(a, b) {
  const m = a.length, n = b.length;
  if (Math.abs(m - n) > 2) return 9;
  let prev = Array.from({ length: n + 1 }, (_, j) => j);
  for (let i = 1; i <= m; i++) {
    const cur = [i];
    for (let j = 1; j <= n; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    prev = cur;
  }
  return prev[n];
}
function grade(q, v) {
  if (q.t === "est") return false; // pas na de vraag bekend: wie zat het dichtst bij
  if (q.t === "mc") return Number(v) === q.a;
  const g = norm(v);
  if (!g) return false;
  return q.a.some(x => {
    const n = norm(x);
    if (g === n) return true;
    const tol = n.length >= 9 ? 2 : n.length >= 5 ? 1 : 0;
    if (tol && lev(g, n) <= tol) return true;
    const words = g.split(" ").length;
    return words <= n.split(" ").length + 2 && (` ${g} `).includes(` ${n} `);
  });
}
window.__grade = grade; window.__parseNum = parseNum; // voor tests

// ---------- verbinding ----------
// Host publiceert de stand op ".../state" (bewaard voor nieuwkomers); teams sturen op ".../team".
function makeBus(code, listen, onMsg, onStatus) {
  const pre = `laatsteronde/v1/${code}/`;
  if (LOCAL) {
    const bc = new BroadcastChannel("lr-" + code);
    bc.onmessage = e => { if (listen.includes(e.data.k)) onMsg(e.data.k, e.data.m); };
    setTimeout(() => {
      onStatus(true);
      const r = store.get("lr-ret-" + code);
      if (r && listen.includes("state")) onMsg("state", r);
    }, 30);
    return { send(k, m, retain) { if (retain) store.set("lr-ret-" + code, m); bc.postMessage({ k, m }); } };
  }
  const c = window.mqtt.connect(BROKER, {
    clientId: "lr" + Math.random().toString(36).slice(2, 12), keepalive: 30, reconnectPeriod: 2000, connectTimeout: 8000
  });
  c.on("connect", () => { onStatus(true); c.subscribe(listen.map(k => pre + k), { qos: 1 }); });
  for (const ev of ["close", "offline"]) c.on(ev, () => onStatus(false));
  c.on("message", (t, p) => { try { onMsg(t.slice(pre.length), JSON.parse(p.toString())); } catch {} });
  return { send(k, m, retain) { c.publish(pre + k, JSON.stringify(m), { qos: 1, retain: !!retain }); } };
}
function statusDot(ok) {
  const d = $("#net");
  if (d) { d.className = ok ? "net on" : "net"; d.title = ok ? "Verbonden" : "Geen verbinding"; }
}

// ---------- audio (presentatiescherm) ----------
const audio = new Audio();
audio.preload = "auto";
let audioQ = null, lookupN = 0;
function playClip(q) {
  if (!q?.audio) return;
  audioQ = q;
  audio.src = q.audio.fresh || q.audio.url;
  audio.currentTime = 0;
  audio.volume = 1;
  // Vertraagd of versneld afspelen (rate in questions.js); de toonhoogte schuift mee, dat maakt het lastiger.
  const rate = q.audio.rate || 1;
  for (const k of ["preservesPitch", "mozPreservesPitch", "webkitPreservesPitch"]) if (k in audio) audio[k] = rate === 1;
  audio.defaultPlaybackRate = rate;
  audio.playbackRate = rate;
  audio.play().catch(() => {});
}
audio.addEventListener("error", () => {
  const q = audioQ;
  if (!q || q.audio.fresh) return;
  const cb = "lrCb" + (++lookupN);
  window[cb] = d => {
    const u = d?.results?.[0]?.previewUrl;
    if (u && u.startsWith("https://")) { q.audio.fresh = u; playClip(q); }
    delete window[cb];
  };
  const s = document.createElement("script");
  s.src = `https://itunes.apple.com/lookup?id=${q.audio.id}&country=NL&callback=${cb}`;
  document.body.append(s);
});
function fadeOut() {
  if (audio.paused) return;
  const t = setInterval(() => {
    audio.volume = Math.max(0, audio.volume - 0.1);
    if (audio.volume <= 0.01) { audio.pause(); clearInterval(t); }
  }, 80);
}

// ---------- gedeelde stukjes ----------
function timerHtml() { return `<div class="timer"><i></i></div><b class="tnum"></b>`; }
let deadline = 0, total = 1;
function setTimer(left, dur) { deadline = Date.now() + left; total = dur * 1000; }
function tick() {
  const left = Math.max(0, deadline - Date.now());
  document.querySelectorAll(".timer i").forEach(b => b.style.width = (100 * left / total) + "%");
  document.querySelectorAll(".tnum").forEach(n => n.textContent = Math.ceil(left / 1000));
}
setInterval(tick, 200);
function ranking(teams) {
  return [...teams].sort((a, b) => b.s - a.s || a.n.localeCompare(b.n));
}
function placeOf(teams, id) {
  const r = ranking(teams);
  const me = r.find(t => t.id === id);
  return me ? 1 + r.filter(t => t.s > me.s).length : 0;
}

// ---------- drankspel ----------
// Elke ronde: de schattingsvraag bepaalt per team het rondeshotje (een ander team kiest het),
// daarna om en om een shotvraag (fout = rondeshotje) en een biervraag (fout = glaasje bier).
// "rad": daarbij draait de laagste rondescore ook nog het Rad van de Kater.
const DR = window.DRANK || { shots: [{ a: "Shotje", f: "Shotje fris" }], who: ["het hele team"] };
DR.beer ||= { a: "glaasje bier", f: "glaasje 0.0-bier" };
const LEVELS = { uit: "Uit", aan: "Aan", rad: "Aan + Rad van de Kater" };
// "shot", "bier" of null (schattingsvraag): om en om, te beginnen met een shotvraag.
function kindOf(r, i) {
  const qs = Q.rounds[r]?.questions || [];
  if (!qs[i] || qs[i].t === "est") return null;
  const n = qs.slice(0, i).filter(q => q.t !== "est").length;
  return n % 2 === 0 ? "shot" : "bier";
}
const beerName = free => free ? DR.beer.f : DR.beer.a;
const SPIN_MS = 6500;
function hsh(s) { let h = 2166136261; for (const c of String(s)) { h ^= c.codePointAt(0); h = Math.imul(h, 16777619); } return h >>> 0; }
const shotIdx = DR.shots.map((s, i) => i).filter(i => !DR.shots[i].give);
const shotName = (i, free) => { const s = DR.shots[i]; return s ? (free ? s.f : s.a) : ""; };
const whoText = i => DR.who[i] || "het hele team";
function rulesText(dk, qm) {
  if (!dk || dk === "uit") return "";
  const r = ["Elke ronde begint met een schattingsvraag. Wie het dichtst bij zit, kiest als eerste het rondeshotje voor een ander team, dan de rest op volgorde.",
    "Daarna om en om een shotvraag (fout = je rondeshotje) en een biervraag (fout = een glaasje bier)."];
  if (qm) r.push("De quizmaster krijgt ook een rondeshotje (gekozen door wie het dichtst bij zat) en drinkt mee als alle teams het goed of alle teams het fout hebben.");
  if (dk === "rad") r.push("De laagste score van de ronde draait ook nog het Rad van de Kater.");
  return r.join(" ");
}
const QM = "QM"; // de quizmaster als 'team' in het drankspel
const teamName = (S, id) => id === QM ? "Quizmaster" : S.teams.find(t => t.id === id)?.n || "?";
const isFree = (S, id) => !!S.teams.find(t => t.id === id)?.f;
// Tekstregels voor de straffen na een vraag (reveal) en na het rad (drink).
function drinkLines(S) {
  if (S.phase === "reveal" && S.drinks) {
    return S.drinks.map(x => ({ id: x.id, html: x.id === QM
      ? `<b>Quizmaster</b> drinkt ${x.s === null ? `een <b>${esc(beerName(false))}</b>` : `het rondeshotje: <b>${esc(shotName(x.s, false))}</b>`} (${x.all ? "iedereen had hem goed" : "iedereen had hem fout"})`
      : x.s === null
      ? `<b>${esc(teamName(S, x.id))}</b> drinkt een <b>${esc(beerName(isFree(S, x.id)))}</b>, en wel ${esc(whoText(x.w))}`
      : `<b>${esc(teamName(S, x.id))}</b> drinkt het rondeshotje: <b>${esc(shotName(x.s, isFree(S, x.id)))}</b>, en wel ${esc(whoText(x.w))}` }));
  }
  if (S.phase === "drink" && S.spin) {
    const seg = DR.shots[S.spin.seg] || {};
    return S.spin.losers.map(x => ({ id: x.id, html: seg.give
      ? `<b>${esc(teamName(S, x.id))}</b> mag een shotje uitdelen aan een ander team`
      : `<b>${esc(teamName(S, x.id))}</b> drinkt een <b>${esc(shotName(S.spin.seg, isFree(S, x.id)))}</b>, en wel ${esc(whoText(x.w))}` }));
  }
  return [];
}
function qTag(S, q) {
  if (q?.t === "est") return `<p class="shottag est">Schattingsvraag${S.dk && S.dk !== "uit" ? " · wie het dichtst bij zit, deelt als eerste een shotje uit" : " · wie het dichtst bij zit, krijgt het punt"}</p>`;
  if (!S.dk || S.dk === "uit" || !S.kind) return "";
  return S.kind === "shot" ? `<p class="shottag">Shotvraag · fout = je rondeshotje</p>` : `<p class="shottag beer">Biervraag · fout = een glaasje bier</p>`;
}
function estLines(S, q, max = 12) {
  const E = S.est || [];
  return E.slice(0, max).map((x, i) => `<li><span class="pl">${i + 1}</span><b>${esc(teamName(S, x.id))}</b> ${x.v === null ? "<span class='muted'>geen antwoord</span>" : `${esc(withUnit(q, x.v))} <span class="muted">(${x.d === 0 ? "precies goed!" : esc(bigNum(x.d)) + " ernaast"}${E[i - 1] && E[i - 1].d === x.d ? ", gelijk maar later" : E[i + 1] && E[i + 1].d === x.d ? ", gelijk maar eerder" : ""})</span>`}</li>`).join("");
}
function pickLines(S) {
  const P = S.pick; if (!P) return "";
  const qmLine = P.qmOn ? `<li class="${P.qmTurn ? "turn" : ""}"><span class="pl">+</span><b>Quizmaster</b> ${P.qm !== undefined && P.qm !== null
    ? `krijgt <b>${esc(shotName(P.buffet[P.qm], false))}</b> van <b>${esc(teamName(S, P.order[0]))}</b>`
    : P.qmTurn ? `<b>${esc(teamName(S, P.order[0]))}</b> kiest nu...` : "<span class='muted'>wacht</span>"}</li>` : "";
  return qmLine + P.order.map((id, i) => {
    const to = P.to?.[id];
    const what = P.got[id] !== undefined && to
      ? `kiest <b>${esc(shotName(P.buffet[P.got[id]], isFree(S, to)))}</b> voor <b>${esc(teamName(S, to))}</b>`
      : P.turn === id ? "kiest nu..." : "<span class='muted'>wacht</span>";
    return `<li class="${P.turn === id ? "turn" : ""}"><span class="pl">${i + 1}</span><b>${esc(teamName(S, id))}</b> ${what}</li>`;
  }).join("");
}
// Tikgeluid voor het rad (alleen op het tv-scherm).
let actx = null;
function tickSound() {
  try {
    if (!actx) return;
    const o = actx.createOscillator(), g = actx.createGain();
    o.type = "square"; o.frequency.value = 1400;
    g.gain.setValueAtTime(0.06, actx.currentTime); g.gain.exponentialRampToValueAtTime(0.001, actx.currentTime + 0.04);
    o.connect(g).connect(actx.destination); o.start(); o.stop(actx.currentTime + 0.05);
  } catch {}
}
function wheelHtml() {
  const n = DR.shots.length, seg = 360 / n;
  const cols = ["var(--accent)", "var(--panel)", "color-mix(in srgb, var(--accent) 55%, var(--panel))", "var(--panel)"];
  const grad = DR.shots.map((s, i) => `${cols[i % cols.length]} ${i * seg}deg ${(i + 1) * seg}deg`).join(",");
  const labels = DR.shots.map((s, i) => `<span style="transform:rotate(${i * seg + seg / 2}deg)"><em>${esc(s.a)}</em></span>`).join("");
  return `<div class="wheelbox"><i class="pointer"></i><div class="wheel" id="wheel" style="background:conic-gradient(${grad})">${labels}<b class="hub"></b></div></div>`;
}
function wheelTarget(spin) {
  const n = DR.shots.length, seg = 360 / n;
  const jitter = ((hsh("j" + spin.n) % 100) / 100 - 0.5) * seg * 0.6;
  return 360 * 7 - (spin.seg * seg + seg / 2 + jitter);
}
// Laat het rad draaien tot de uitslag; roept done() aan als hij stilstaat.
function spinWheel(spin, withSound, done) {
  const w = $("#wheel");
  if (!w) return;
  const target = wheelTarget(spin), left = spin.left;
  if (left < 300) { w.style.transform = `rotate(${target}deg)`; done(); return; }
  const start = target - 360 * 7 * Math.min(1, left / SPIN_MS);
  w.style.transform = `rotate(${start}deg)`;
  requestAnimationFrame(() => requestAnimationFrame(() => {
    w.style.transition = `transform ${left}ms cubic-bezier(.15,.65,.12,1)`;
    w.style.transform = `rotate(${target}deg)`;
  }));
  const seg = 360 / DR.shots.length;
  let lastSeg = null;
  const t0 = Date.now();
  (function frame() {
    if (!w.isConnected) return;
    if (withSound) {
      const m = getComputedStyle(w).transform;
      if (m && m !== "none") {
        const [a, b] = m.slice(7, -1).split(",").map(Number);
        const deg = (Math.atan2(b, a) * 180 / Math.PI + 360) % 360;
        const s = Math.floor(deg / seg);
        if (lastSeg !== null && s !== lastSeg) tickSound();
        lastSeg = s;
      }
    }
    if (Date.now() - t0 < left + 100) requestAnimationFrame(frame); else done();
  })();
}

// =====================================================================
// QUIZMASTER
// =====================================================================
function hostView() {
  document.body.className = "host screen";
  const genCode = () => Array.from({ length: 4 }, () => "ABCDEFGHJKLMNPQRSTUVWXYZ"[Math.floor(Math.random() * 24)]).join("");
  const fresh = () => ({ code: genCode(), phase: "lobby", r: 0, q: 0, endsAt: 0, dur: Q.seconds, teams: {}, ans: {}, audioN: 0,
    drank: "aan", rshot: {}, spin: null });
  let H = store.get("lr-host") || fresh();
  if (!LEVELS[H.drank]) H.drank = "aan";
  H.rshot ||= {};
  let bus, pubTimer = 0, confirmReset = false;

  const score = id => Object.values(H.ans).reduce((s, a) => s + (a[id]?.ok ? 1 : 0), 0);
  const roundScore = (id, r) => Object.entries(H.ans).reduce((s, [k, a]) => s + (k.startsWith(r + "-") && a[id]?.ok ? 1 : 0), 0);
  const cur = () => qOf(H.r, H.q);
  const drankOn = () => H.drank !== "uit";
  // Rondeshotje van een team (uit het uitdelen; anders een vast willekeurig shotje).
  const roundShot = (id, r = H.r) => H.rshot[r]?.[id] ?? shotIdx[hsh(H.code + "r" + r + id) % shotIdx.length];
  // Schattingsvraag: rangorde op afstand tot het goede getal (zonder antwoord achteraan).
  function estRank() {
    const q = cur(), a = H.ans[qk(H.r, H.q)] || {};
    return Object.keys(H.teams).map(id => {
      const v = a[id]?.v;
      return { id, v: typeof v === "number" ? v : null, d: typeof v === "number" ? Math.abs(v - q.a) : Infinity, t: a[id]?.t || 0 };
    }).sort((x, y) => x.d - y.d || x.t - y.t);
  }
  function finalizeEst() {
    if (cur()?.t !== "est") return;
    const a = H.ans[qk(H.r, H.q)] || {}, rank = estRank(), best = rank[0]?.d;
    // Bij een gelijke afstand wint wie het eerst antwoordde (de rangorde is daar al op gesorteerd).
    for (const x of rank) if (a[x.id]) a[x.id].ok = Number.isFinite(best) && x.id === rank[0].id;
  }
  function closeQ() { H.phase = "closed"; finalizeEst(); }
  // Shotjes kiezen na de schattingsvraag: dichtstbij kiest eerst.
  function startPick() {
    const order = estRank().map(x => x.id);
    const pool = [...shotIdx].sort(() => Math.random() - 0.5), buffet = [];
    while (buffet.length < order.length + (qmOn() ? 1 : 0)) buffet.push(pool[buffet.length % pool.length]);
    H.pick = { k: qk(H.r, H.q), order, buffet, got: {}, to: {} };
    H.phase = "pick";
  }
  const qmOn = () => drankOn() && H.qm !== false;
  const takenPos = () => new Set([...Object.values(H.pick?.got || {}), ...(H.pick?.qm !== undefined ? [H.pick.qm] : [])]);
  // Eerst kiest het team dat het dichtst bij zat het rondeshotje van de quizmaster, daarna de teams op volgorde.
  const qmStep = () => !!(qmOn() && H.pick && H.pick.qm === undefined && H.pick.order.some(id => H.teams[id])
    && H.pick.buffet.some((x, i) => !takenPos().has(i)) && H.pick.buffet.length > H.pick.order.length);
  const pickTurn = () => qmStep() ? H.pick.order.find(id => H.teams[id]) : H.pick?.order.find(id => H.teams[id] && H.pick.got[id] === undefined);
  // Aan wie mag dit team een shotje geven? Ieder team krijgt er precies één, nooit van zichzelf
  // (behalve als er maar één team is), en de laatste kiezer mag nooit alleen zichzelf overhouden.
  function allowedTargets(picker) {
    const P = H.pick; if (!P) return [];
    if (qmStep()) return [QM];
    P.to ||= {};
    const active = P.order.filter(id => H.teams[id]);
    const targeted = new Set(Object.values(P.to));
    const open = active.filter(id => !targeted.has(id));
    if (active.length === 1) return open;
    const laterPickers = active.filter(id => id !== picker && P.got[id] === undefined);
    return open.filter(t => {
      if (t === picker) return false;
      const rest = open.filter(x => x !== t);
      return !(laterPickers.length === 1 && rest.length === 1 && rest[0] === laterPickers[0]);
    });
  }
  function pickFor(id, pos, to) {
    if (!H.pick || pickTurn() !== id || takenPos().has(pos) || !(pos >= 0 && pos < H.pick.buffet.length)) return false;
    const ok = allowedTargets(id);
    if (to === undefined) to = ok[Math.floor(Math.random() * ok.length)];
    if (!ok.includes(to)) return false;
    if (to === QM) { H.pick.qm = pos; (H.rshot[H.r] ||= {})[QM] = H.pick.buffet[pos]; return true; }
    H.pick.got[id] = pos; H.pick.to[id] = to;
    (H.rshot[H.r] ||= {})[to] = H.pick.buffet[pos];
    return true;
  }
  function pickRest() {
    let id;
    while ((id = pickTurn())) {
      const free = H.pick.buffet.map((s, i) => i).filter(i => !takenPos().has(i));
      if (!free.length || !pickFor(id, free[Math.floor(Math.random() * free.length)])) break;
    }
  }
  // Wie drinkt er na deze vraag?
  function revealDrinks() {
    if (!drankOn()) return null;
    const k = qk(H.r, H.q), a = H.ans[k] || {}, kind = kindOf(H.r, H.q), out = [];
    if (!kind) return out;
    const ids = Object.keys(H.teams);
    for (const id of ids) {
      if (a[id]?.ok) continue;
      out.push({ id, s: kind === "shot" ? roundShot(id) : null, w: hsh(H.code + k + id + "w") % DR.who.length });
    }
    // De quizmaster drinkt mee als alle teams het goed of alle teams het fout hebben.
    if (qmOn() && ids.length && (out.length === 0 || out.length === ids.length))
      out.push({ id: QM, s: kind === "shot" ? roundShot(QM) : null, w: 0, all: out.length === 0 });
    return out;
  }
  // Laagste score van de ronde (bij gelijke stand: allemaal).
  function losers() {
    const ids = Object.keys(H.teams);
    if (!ids.length) return { ids: [], tie: false };
    const sc = ids.map(id => roundScore(id, H.r)), min = Math.min(...sc);
    return { ids: ids.filter((id, i) => sc[i] === min), tie: ids.length > 1 && sc.every(x => x === min) };
  }
  function spinNow() { H.spin = { n: (H.spin?.n || 0) + 1, r: H.r, seg: Math.floor(Math.random() * DR.shots.length), at: Date.now() }; }
  function pub() {
    const k = qk(H.r, H.q);
    const a = H.ans[k] || {};
    const state = {
      v: 1, code: H.code, phase: H.phase, r: H.r, q: H.q, dur: H.dur, audioN: H.audioN,
      left: H.phase === "question" ? Math.max(0, H.endsAt - Date.now()) : 0,
      teams: Object.entries(H.teams).map(([id, t]) => ({ id, n: t.name, s: score(id), f: !!t.free })),
      dk: H.drank, kind: kindOf(H.r, H.q), qm: qmOn(),
      rshot: H.phase === "lobby" ? {} : Object.fromEntries([...Object.keys(H.teams), ...(qmOn() ? [QM] : [])].map(id => [id, roundShot(id)])),
      est: ["reveal", "pick"].includes(H.phase) && cur()?.t === "est" ? estRank().map(x => ({ id: x.id, v: x.v, d: Number.isFinite(x.d) ? x.d : null })) : null,
      pick: H.phase === "pick" && H.pick ? { order: H.pick.order.filter(id => H.teams[id]), buffet: H.pick.buffet, got: H.pick.got, to: H.pick.to || {},
        turn: pickTurn() || null, allowed: pickTurn() ? allowedTargets(pickTurn()) : [],
        qmOn: qmOn() && H.pick.buffet.length > H.pick.order.length, qm: H.pick.qm ?? null, qmTurn: qmStep() } : null,
      drinks: H.phase === "reveal" ? revealDrinks() : null,
      spin: H.phase === "drink" && H.spin ? (() => {
        const L = losers();
        return { n: H.spin.n, seg: H.spin.seg, left: Math.max(0, H.spin.at + SPIN_MS - Date.now()), tie: L.tie,
          losers: L.ids.map(id => ({ id, w: hsh(H.code + "rad" + H.spin.n + id) % DR.who.length })) };
      })() : null,
      got: Object.keys(a).filter(id => H.teams[id]),
      res: H.phase === "reveal" ? Object.fromEntries(Object.entries(a).map(([id, x]) => [id, !!x.ok])) : null
    };
    scr?.draw(state);
    bus?.send("state", state, true);
  }
  function save() { store.set("lr-host", H); }
  function changed(soon) {
    save();
    if (soon) { clearTimeout(pubTimer); pubTimer = setTimeout(pub, 250); } else pub();
    render();
  }

  function onMsg(k, m) {
    if (k !== "team" || !m || typeof m.id !== "string" || m.id.length > 40) return;
    const name = String(m.name || "").trim().slice(0, 24);
    if (m.k === "join" && name) {
      H.teams[m.id] = { name, free: H.teams[m.id] ? !!H.teams[m.id].free : !!m.free };
      return changed(true);
    }
    if (m.k === "answer") {
      if (!H.teams[m.id] && name) H.teams[m.id] = { name };
      if (!H.teams[m.id] || H.phase !== "question" || m.qk !== qk(H.r, H.q)) return;
      const q = cur();
      const v = q.t === "mc" ? Number(m.v) : q.t === "est" ? parseNum(m.v) : String(m.v ?? "").slice(0, 80);
      if (q.t === "mc" && !(v >= 0 && v < q.o.length)) return;
      if (q.t === "est" && v === null) return;
      (H.ans[m.qk] ||= {})[m.id] = { v, ok: grade(q, v), t: Date.now() };
      return changed(true);
    }
    if (m.k === "pick") {
      if (H.phase !== "pick" || H.pick?.k !== m.qk) return;
      if (pickFor(m.id, Number(m.pos), String(m.to ?? ""))) changed();
      else changed(true); // stuur de stand opnieuw zodat de telefoon bijwerkt
    }
  }

  function startQuestion() {
    H.phase = "question";
    H.endsAt = Date.now() + H.dur * 1000;
    H.audioN++;
    (H.done ||= {})[qk(H.r, H.q)] = true;
  }
  // Is deze vraag al gespeeld? Dan tonen we hem met antwoord, zodat niemand opnieuw kan antwoorden.
  const played = (r, q) => !!(H.done?.[qk(r, q)] || Object.keys(H.ans[qk(r, q)] || {}).length);
  function openQ(r, q) {
    H.r = r; H.q = q;
    if (played(r, q)) H.phase = "reveal"; else startQuestion();
  }
  // Zijn de rondeshotjes van deze ronde al verdeeld?
  const pickDone = r => Object.keys(H.teams).length > 0 && Object.keys(H.teams).every(id => H.rshot[r]?.[id] !== undefined);

  // ---------- overzicht (als de dia-sorteerder van een slideshow) ----------
  // Dia's: per ronde het titelscherm, alle vragen en de stand.
  const slides = [{ k: "lobby" }];
  Q.rounds.forEach((rd, r) => {
    slides.push({ k: "intro", r });
    rd.questions.forEach((_, q) => slides.push({ k: "q", r, q }));
    slides.push({ k: "scores", r });
  });
  slides.push({ k: "end" });
  function slideNow() {
    const ph = H.phase;
    return slides.findIndex(d =>
      ph === "lobby" ? d.k === "lobby" : ph === "end" ? d.k === "end"
      : ph === "intro" ? d.k === "intro" && d.r === H.r
      : ph === "scores" || ph === "drink" ? d.k === "scores" && d.r === H.r
      : d.k === "q" && d.r === H.r && d.q === H.q);
  }
  function goSlide(i) {
    const d = slides[i];
    if (!d) return;
    if (H.phase === "question") {                  // lopende vraag netjes afsluiten, antwoorden blijven bewaard
      closeQ();
      // Per ongeluk geopend en nog niemand geantwoord? Dan telt hij niet als gespeeld.
      if (!Object.keys(H.ans[qk(H.r, H.q)] || {}).length) delete H.done[qk(H.r, H.q)];
    }
    if (d.k === "lobby") H.phase = "lobby";
    else if (d.k === "end") H.phase = "end";
    else if (d.k === "intro") { H.r = d.r; H.q = 0; H.phase = "intro"; }
    else if (d.k === "scores") { H.r = d.r; H.q = Q.rounds[d.r].questions.length - 1; H.phase = "scores"; }
    else openQ(d.r, d.q);
    toggleNav(false);
    changed();
  }
  function prevSlide() { const i = slideNow(); if (i > 0) goSlide(i - 1); }
  function navHtml() {
    const now = slideNow();
    const tile = (i, label, sub, cls = "") => `<button class="tile ${cls} ${i === now ? "now" : ""}" data-slide="${i}"><b>${label}</b>${sub ? `<small>${sub}</small>` : ""}</button>`;
    const kindTxt = (r, q) => !drankOn() ? "" : kindOf(r, q) === "shot" ? "shot" : kindOf(r, q) === "bier" ? "bier" : "";
    const typeTxt = x => x.t === "est" ? "schatting" : x.audio ? "muziek" : x.img ? "foto" : x.t === "mc" ? "keuze" : "open";
    let html = `<div class="navrow">${tile(0, "Aanmelden", "QR-code", "wide xl")}</div>`;
    Q.rounds.forEach((rd, r) => {
      html += `<div class="navround"><p class="eyebrow">Ronde ${r + 1} · ${esc(rd.title)}${pickDone(r) ? " · rondeshotjes verdeeld" : ""}</p><div class="navrow">`;
      slides.forEach((d, i) => {
        if (d.r !== r) return;
        if (d.k === "intro") html += tile(i, "Titel", "", "wide");
        else if (d.k === "scores") html += tile(i, "Stand", "", "wide");
        else {
          const x = rd.questions[d.q];
          const n = x.t === "est" ? "S" : String(rd.questions.slice(0, d.q).filter(y => y.t !== "est").length + 1);
          html += tile(i, n, [typeTxt(x), kindTxt(r, d.q)].filter(Boolean).join(" · "), (played(r, d.q) ? "done" : "") + (x.t === "est" ? " est" : ""));
        }
      });
      html += `</div></div>`;
    });
    html += `<div class="navrow">${tile(slides.length - 1, "Einde", "winnaar", "wide xl")}</div>`;
    return html;
  }
  function toggleNav(open) {
    const p = $("#nav"); p.hidden = open === undefined ? !p.hidden : !open;
    if (!p.hidden) { togglePanel(false); $("#navGrid").innerHTML = navHtml(); }
  }
  function next() {
    const last = Q.rounds[H.r].questions.length - 1;
    switch (H.phase) {
      case "lobby": H.phase = "intro"; H.q = 0; break;
      case "intro": openQ(H.r, 0); break;
      case "question": closeQ(); break;
      case "closed": H.phase = "reveal"; break;
      case "reveal":
        if (cur().t === "est" && drankOn() && Object.keys(H.teams).length && !pickDone(H.r)) { startPick(); break; }
        if (H.q < last) openQ(H.r, H.q + 1); else H.phase = "scores"; break;
      case "pick":
        if (pickTurn()) { pickRest(); break; }
        if (H.q < last) openQ(H.r, H.q + 1); else H.phase = "scores"; break;
      case "scores":
        if (H.drank === "rad" && Object.keys(H.teams).length) { H.phase = "drink"; spinNow(); break; }
      // fallthrough: zonder drankspel meteen door
      case "drink": if (H.r < Q.rounds.length - 1) { H.r++; H.q = 0; H.phase = "intro"; } else H.phase = "end"; break;
      default: return;
    }
    changed();
  }
  function nextLabel() {
    const last = Q.rounds[H.r].questions.length - 1;
    return {
      lobby: "Start de quiz", intro: Q.rounds[H.r].questions[0]?.t === "est" ? "Start met de schattingsvraag" : "Eerste vraag", question: "Stop de tijd", closed: "Toon het antwoord",
      reveal: cur()?.t === "est" && drankOn() && Object.keys(H.teams).length && !pickDone(H.r) ? "Rondeshotjes kiezen" : H.q < last ? "Volgende vraag" : "Toon de stand",
      pick: pickTurn() ? "Verdeel de rest willekeurig" : H.q < last ? "Volgende vraag" : "Toon de stand",
      scores: H.drank === "rad" && Object.keys(H.teams).length ? "Draai het Rad van de Kater" : H.r < Q.rounds.length - 1 ? `Naar ronde ${H.r + 2}` : "Toon de winnaar",
      drink: H.r < Q.rounds.length - 1 ? `Naar ronde ${H.r + 2}` : "Toon de winnaar", end: "Quiz is klaar"
    }[H.phase];
  }

  let started = false, idle = 0;
  app.innerHTML = `<div id="scr" class="scr"></div>
    <div id="dock" class="dock"><i id="net" class="net"></i><span>Code <b id="dcode"></b></span>
      <button id="dockPrev" title="Vorige (pijltje links)">Vorige</button><button id="dockNext" class="primary"></button><button id="openNav">Overzicht</button><button id="openPanel">Beheer</button></div>
    <div id="nav" class="panel nav" hidden>
      <header class="bar"><strong class="logo">${esc(Q.name)}</strong><span>Overzicht</span><span class="warn">Klik op een dia om erheen te gaan · Ook op de tv te zien</span><button id="closeNav" class="ghost">Sluiten</button></header>
      <main id="navGrid" class="navgrid"></main>
      <p class="small navhelp">Gespeelde vragen (doorgestreept) openen met het antwoord, zodat scores en rondeshotjes blijven kloppen. Nieuwe vragen starten met de tijd. Sneltoetsen: O = overzicht, pijltje links = vorige, Esc = sluiten.</p>
    </div>
    <div id="panel" class="panel" hidden>
    <header class="bar"><strong class="logo">${esc(Q.name)}</strong><span>Beheer</span><span class="warn">Let op: dit is ook op de tv te zien</span><button id="closePanel" class="ghost">Sluiten</button></header>
    <main class="hgrid">
      <section class="stage" id="stage"></section>
      <aside class="side">
        <h3>Teams</h3><ol id="teams" class="tlist"></ol>
        <h3>Scherm en links</h3>
        <div class="row"><button id="openScreen">Apart presentatiescherm</button><button id="copyLink">Kopieer deelnemerslink</button></div>
        <p class="small" id="linkTxt"></p>
        <h3>Instellingen</h3>
        <label class="small">Tijd per vraag
          <select id="dur">${[15, 20, 30, 45, 60].map(s => `<option value="${s}">${s} seconden</option>`).join("")}</select></label>
        <label class="small">Drankspel
          <select id="drank">${Object.entries(LEVELS).map(([k, v]) => `<option value="${k}">${v}</option>`).join("")}</select></label>
        <label class="check"><input type="checkbox" id="qmDrinks"> Quizmaster drinkt mee</label>
        <p class="small" id="drankUitleg"></p>
        <p class="small">Tik bij een team op 0.0 om het alcoholvrij te laten spelen.</p>
        <div class="row"><button id="reset" class="ghost">Nieuwe quiz starten</button></div>
        <p class="small">Sneltoetsen: spatie = volgende, pijltje links = vorige, O = overzicht, B = beheer, F = volledig scherm, P = +15 sec, R = fragment opnieuw, D = rad opnieuw draaien.</p>
        <p class="small">Versie ${esc(window.QUIZ_VERSION || "?")} · ${Q.rounds.reduce((n, r) => n + r.questions.filter(q => q.t === "est").length, 0)} schattingsvragen</p>
      </aside>
    </main></div>
    ${startOverlay("Klik om de quiz te starten", "Zet daarna dit scherm op de tv. Het geluid gaat dan ook aan.")}`;
  const scr = makeScreen(H.code, () => started);
  $("#go").addEventListener("click", () => { started = true; unlockAudio(); $("#go").remove(); scr.reset(); pub(); });
  addEventListener("keydown", e => {
    if (e.target.closest?.("input,select,textarea") || e.metaKey || e.ctrlKey || e.altKey) return;
    const k = e.key.toLowerCase();
    if (k === " " || k === "arrowright" || k === "enter") { e.preventDefault(); next(); }
    else if (k === "arrowleft") { e.preventDefault(); prevSlide(); }
    else if (k === "o") toggleNav();
    else if (k === "escape") { toggleNav(false); togglePanel(false); }
    else if (k === "b") togglePanel();
    else if (k === "f") fs();
    else if (k === "p" && H.phase === "question") { H.endsAt += 15000; changed(); }
    else if (k === "r" && H.phase === "question") { H.audioN++; changed(); }
    else if (k === "d" && H.phase === "drink") { spinNow(); changed(); }
  });
  const wake = () => { $("#dock").classList.remove("hide"); clearTimeout(idle); idle = setTimeout(() => $("#dock").classList.add("hide"), 3000); };
  addEventListener("mousemove", wake); wake();
  function togglePanel(open) { const p = $("#panel"); p.hidden = open === undefined ? !p.hidden : !open; if (!p.hidden) $("#nav").hidden = true; }

  function render() {
    applyTheme(H.r);
    $("#dcode").textContent = H.code;
    $("#dockNext").textContent = nextLabel();
    $("#dockNext").disabled = H.phase === "end";
    $("#dockPrev").disabled = slideNow() <= 0;
    if (!$("#nav").hidden) $("#navGrid").innerHTML = navHtml();
    $("#linkTxt").textContent = teamLink(H.code);
    $("#dur").value = String(H.dur);
    $("#drank").value = H.drank;
    $("#qmDrinks").checked = H.qm !== false;
    $("#drankUitleg").textContent = rulesText(H.drank, H.qm !== false) || "Het drankspel staat uit.";
    $("#reset").textContent = confirmReset ? "Zeker weten? Klik nog een keer" : "Nieuwe quiz starten";
    const teams = Object.entries(H.teams).map(([id, t]) => ({ id, n: t.name, s: score(id), f: !!t.free }));
    $("#teams").innerHTML = ranking(teams).map(t =>
      `<li><span>${esc(t.n)}</span><b>${t.s}</b><button class="free ${t.f ? "on" : ""}" data-free="${esc(t.id)}" title="${t.f ? "Speelt alcoholvrij" : "Drinkt alcohol"}">0.0</button><button class="x" data-del="${esc(t.id)}" title="Verwijder team">×</button></li>`).join("")
      || `<li class="muted">Nog geen teams. Zet het presentatiescherm aan zodat ze de QR-code zien.</li>`;

    const round = Q.rounds[H.r], q = cur(), k = qk(H.r, H.q);
    let body = "";
    if (H.phase === "lobby") {
      body = `<p class="eyebrow">Voor de start</p><h1>Teams melden zich aan</h1>
        <p>${teams.length} ${teams.length === 1 ? "team" : "teams"} binnen. Open het presentatiescherm op de beamer en start als iedereen er is.</p>`;
    } else if (H.phase === "intro") {
      body = `<p class="eyebrow">Ronde ${H.r + 1} van ${Q.rounds.length}</p><h1>${esc(round.title)}</h1><p>${esc(round.sub)}</p>`;
    } else if (["question", "closed", "reveal"].includes(H.phase)) {
      const a = H.ans[k] || {};
      const rows = teams.map(t => {
        const x = a[t.id];
        return `<tr><td>${esc(t.n)}</td><td>${x ? esc(shownAnswer(q, x.v)) : '<span class="muted">geen antwoord</span>'}</td>
          <td>${x ? `<button class="mark ${x.ok ? "ok" : "no"}" data-flip="${esc(t.id)}">${x.ok ? "Goed" : "Fout"}</button>` : ""}</td></tr>`;
      }).join("");
      body = `<p class="eyebrow">Ronde ${H.r + 1} · ${esc(round.title)} · ${esc(qLabel(H.r, H.q))}</p>
        <h1>${esc(q.q)}</h1>
        ${q.t === "mc" ? `<ol class="opts small-opts">${q.o.map((o, i) => `<li class="${i === q.a ? "right" : ""}"><b>${LETTERS[i]}</b>${esc(o)}</li>`).join("")}</ol>` : ""}
        <p class="answer">Antwoord: <b>${esc(answerText(q))}</b></p>
        ${H.phase === "question" ? `<div class="hostTimer">${timerHtml()}</div>` : `<p class="muted">${H.phase === "closed" ? "Tijd is om. De antwoorden zijn dicht." : "Het antwoord staat op het scherm."}</p>`}
        <p class="small">${Object.keys(a).filter(id => H.teams[id]).length} van ${teams.length} teams hebben geantwoord. Klik op Goed of Fout om het nakijken te corrigeren.</p>
        <table class="ans"><thead><tr><th>Team</th><th>Antwoord</th><th>Nagekeken</th></tr></thead><tbody>${rows}</tbody></table>
        ${drankOn() && kindOf(H.r, H.q) ? `<p class="shottag">${kindOf(H.r, H.q) === "shot" ? "Shotvraag: fout = rondeshotje" : "Biervraag: fout = glaasje bier"}</p>` : ""}
        ${H.phase === "reveal" ? hostDrinks() : ""}`;
    } else if (H.phase === "pick" && H.pick) {
      const turn = pickTurn(), taken = takenPos();
      body = `<p class="eyebrow">Rondeshotjes kiezen · ${esc(round.title)}</p><h1>${turn ? esc(H.teams[turn].name) + " kiest" : "Iedereen heeft een rondeshotje"}</h1>
        <p class="small">Teams kiezen op hun telefoon een shotje en een ander team dat het drinkt. Kies je hier voor het team dat aan de beurt is, dan wijst de app het andere team willekeurig aan.</p>
        ${turn ? `<div class="row">${H.pick.buffet.map((si, i) => taken.has(i) ? "" : `<button data-pick="${i}">${esc(shotName(si, H.teams[turn].free))}</button>`).join("")}</div>` : ""}
        <ol class="dlist">${H.pick.order.filter(id => H.teams[id]).map(id => `<li><b>${esc(H.teams[id].name)}</b> ${H.pick.got[id] !== undefined && H.teams[H.pick.to?.[id]] ? "kiest " + esc(shotName(H.pick.buffet[H.pick.got[id]], H.teams[H.pick.to[id]].free)) + " voor " + esc(H.teams[H.pick.to[id]].name) : "<span class='muted'>nog niet gekozen</span>"}</li>`).join("")}</ol>`;
    } else if (H.phase === "scores") {
      body = `<p class="eyebrow">Na ronde ${H.r + 1}</p><h1>De stand staat op het scherm</h1>`;
    } else if (H.phase === "drink") {
      body = `<p class="eyebrow">Rad van de Kater · ronde ${H.r + 1}</p><h1>Het rad draait op het scherm</h1>${hostDrinks()}`;
    } else {
      const top = ranking(teams)[0];
      body = `<p class="eyebrow">Einde</p><h1>${top ? esc(top.n) + " wint" : "Klaar"}</h1><p>Start rechts een nieuwe quiz als je nog een keer wilt spelen.</p>`;
    }
    const extra = H.phase === "question"
      ? `<button id="plus">+15 seconden</button>${q.audio ? '<button id="replay">Speel fragment opnieuw</button>' : ""}`
      : H.phase === "drink" ? `<button id="respin">Draai opnieuw</button>` : "";
    $("#stage").innerHTML = `${body}<div class="row main-actions"><button id="next" class="primary" ${H.phase === "end" ? "disabled" : ""}>${esc(nextLabel())}</button>${extra}</div>`;
    if (H.phase === "question") setTimer(Math.max(0, H.endsAt - Date.now()), H.dur);
    tick();
  }

  function hostDrinks() {
    const st = { phase: H.phase, teams: Object.entries(H.teams).map(([id, t]) => ({ id, n: t.name, f: !!t.free })), drinks: H.phase === "reveal" ? revealDrinks() : null };
    if (H.phase === "drink" && H.spin) { const L = losers(); st.spin = { seg: H.spin.seg, losers: L.ids.map(id => ({ id, w: hsh(H.code + "rad" + H.spin.n + id) % DR.who.length })) }; }
    const lines = drinkLines(st);
    return lines.length ? `<h3 class="dh">Drankspel</h3><ul class="dlist">${lines.map(l => `<li>${l.html}</li>`).join("")}</ul>` : "";
  }

  app.addEventListener("click", e => {
    const b = e.target.closest("button");
    if (!b) return;
    if (b.id !== "reset") confirmReset = false;
    if (b.id === "next" || b.id === "dockNext") next();
    else if (b.id === "openPanel") togglePanel(true);
    else if (b.id === "openNav") toggleNav(true);
    else if (b.id === "closeNav") toggleNav(false);
    else if (b.id === "dockPrev") prevSlide();
    else if (b.dataset.slide !== undefined) goSlide(Number(b.dataset.slide));
    else if (b.id === "closePanel") togglePanel(false);
    else if (b.id === "plus") { H.endsAt += 15000; changed(); }
    else if (b.id === "replay") { H.audioN++; changed(); }
    else if (b.id === "respin") { spinNow(); changed(); }
    else if (b.dataset.pick !== undefined && H.phase === "pick") { const t = pickTurn(); if (t && pickFor(t, Number(b.dataset.pick))) changed(); }
    else if (b.dataset.free) { const t = H.teams[b.dataset.free]; if (t) { t.free = !t.free; changed(); } }
    else if (b.id === "openScreen") window.open(screenLink(H.code), "lr-scherm");
    else if (b.id === "copyLink") {
      navigator.clipboard?.writeText(teamLink(H.code)).then(() => { b.textContent = "Gekopieerd"; setTimeout(() => b.textContent = "Kopieer deelnemerslink", 1500); }, () => {});
    } else if (b.id === "reset") {
      if (!confirmReset) { confirmReset = true; render(); return; }
      confirmReset = false; H = fresh(); save(); location.reload();
    } else if (b.dataset.del) { delete H.teams[b.dataset.del]; changed(); }
    else if (b.dataset.flip) {
      const x = H.ans[qk(H.r, H.q)]?.[b.dataset.flip];
      if (x) { x.ok = !x.ok; changed(); }
    }
  });
  $("#dur").addEventListener("change", e => { H.dur = Number(e.target.value); save(); pub(); });
  $("#qmDrinks").addEventListener("change", e => { H.qm = e.target.checked; changed(); });
  $("#drank").addEventListener("change", e => { H.drank = LEVELS[e.target.value] ? e.target.value : "uit"; changed(); });

  function start() {
    bus = makeBus(H.code, ["team"], onMsg, ok => { statusDot(ok); if (ok) pub(); });
  }
  setInterval(() => {
    if (H.phase === "question" && Date.now() >= H.endsAt) { closeQ(); changed(); }
  }, 250);
  setInterval(pub, 15000);
  save();
  start();
  render();
  pub();
}

// =====================================================================
// PRESENTATIESCHERM
// =====================================================================
const fs = () => document.documentElement.requestFullscreen?.().catch(() => {});
function unlockAudio() {
  try { actx ||= new (window.AudioContext || window.webkitAudioContext)(); actx.resume(); } catch {}
  audio.src = "data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=";
  audio.play().catch(() => {});
  fs();
}
const startOverlay = (t, s) => `<button id="go" class="startover"><span>${t}</span><small>${s}</small></button>`;
function makeScreen(code, isStarted) {
  let S = null, key = "", lastAudio = -1;
  function qrSvg(text) {
    try { const qr = window.qrcode(0, "M"); qr.addData(text); qr.make(); return qr.createSvgTag({ cellSize: 6, margin: 2, scalable: true }); }
    catch { return ""; }
  }
  function teamChips(teams) {
    return teams.map(t => `<span class="chip">${esc(t.n)}</span>`).join("");
  }
  function draw(state) {
    if (state) S = state;
    const scr = $("#scr");
    if (!S) {
      applyTheme(0);
      scr.innerHTML = `<div class="split"><div class="pane"><p class="eyebrow">${esc(Q.name)}</p><h1>Wachten op de quizmaster</h1><p>Code ${esc(code)}</p></div>
        <div class="photo" style="background-image:url('${px(Q.rounds[0].hero, 1600)}')"></div></div>`;
      return;
    }
    applyTheme(S.phase === "lobby" || S.phase === "end" ? 0 : S.r);
    const round = Q.rounds[S.r], q = qOf(S.r, S.q);
    const k = `${S.phase}|${S.r}|${S.q}|${S.spin?.n || ""}|${S.phase === "lobby" ? S.dk : ""}`;
    if (k !== key) {
      key = k;
      if (S.phase === "lobby") {
        scr.innerHTML = `<div class="split"><div class="pane">
          <p class="eyebrow">Pubquiz</p><h1 class="mega">${esc(Q.name)}</h1>
          <div class="join"><div class="qr">${qrSvg(teamLink(code))}</div>
          <div><p>Scan de code met één telefoon per team en kies een teamnaam.</p><p class="codebig">Code <b>${esc(code)}</b></p></div></div>
          ${S.dk && S.dk !== "uit" ? `<p class="rules"><b>Drankspel</b> ${esc(rulesText(S.dk, S.qm))}</p>` : ""}
          <p class="small" id="teamcount"></p><div class="chips" id="chips"></div></div>
          <div class="photo" style="background-image:url('${px(Q.rounds[0].hero, 1600)}')"></div></div>`;
      } else if (S.phase === "intro") {
        scr.innerHTML = `<div class="hero" style="background-image:url('${px(round.hero, 1920)}')"><div class="herotext">
          <p class="eyebrow">Ronde ${S.r + 1} van ${Q.rounds.length}</p><h1 class="mega">${esc(round.title)}</h1><p class="sub">${esc(round.sub)}</p>
          ${round.questions[0]?.t === "est" ? `<p class="sub">We beginnen met een schattingsvraag${S.dk && S.dk !== "uit" ? ": wie het dichtst bij zit, kiest als eerste een shotje voor een ander team" : ""}.</p>` : ""}</div></div>`;
      } else if (["question", "closed", "reveal"].includes(S.phase)) {
        const media = q.img
          ? `<div class="photo" style="background-image:url('${px(q.img, 1600)}')"></div>`
          : `<div class="photo dim" style="background-image:url('${px(round.hero, 1600)}')">${q.audio ? '<div class="eq"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>' : ""}</div>`;
        const opts = q.t === "mc"
          ? `<ol class="opts">${q.o.map((o, i) => `<li class="${S.phase === "reveal" ? (i === q.a ? "right" : "fade") : ""}"><b>${LETTERS[i]}</b>${esc(o)}</li>`).join("")}</ol>` : "";
        const rs = S.dk && S.dk !== "uit" && S.kind === "shot" && S.rshot && S.teams.length && S.phase !== "reveal"
          ? `<p class="small rshots">Rondeshotjes: ${S.teams.map(t => `${esc(t.n)} <b>${esc(shotName(S.rshot[t.id], t.f))}</b>`).join(" · ")}${S.qm && S.rshot[QM] !== undefined ? ` · Quizmaster <b>${esc(shotName(S.rshot[QM], false))}</b>` : ""}</p>` : "";
        const foot = rs + (S.phase === "question"
          ? `<div class="foot">${timerHtml()}<span id="gotcount"></span></div>`
          : S.phase === "closed" ? `<div class="foot"><span class="stamp">Tijd is om</span><span id="gotcount"></span></div>`
          : `<div class="reveal"><p class="eyebrow">Het goede antwoord</p><p class="big">${esc(answerText(q))}</p><p class="small" id="winners"></p><ul class="dlist" id="drinks"></ul>${q.t === "est" ? `<ol class="dlist rank" id="estlist"></ol>` : ""}</div>`);
        scr.innerHTML = `<div class="split q"><div class="pane">
          ${qTag(S, q)}
          <p class="eyebrow">${esc(round.title)} · ${esc(qLabel(S.r, S.q))}</p>
          <h1>${esc(q.q)}</h1>${opts}${foot}</div>${media}</div>`;
      } else if (S.phase === "scores" || S.phase === "end") {
        scr.innerHTML = `<div class="board"><p class="eyebrow">${S.phase === "end" ? "Eindstand" : `Stand na ronde ${S.r + 1}`}</p>
          <h1 id="lead"></h1><ol class="bars" id="bars"></ol>${S.phase === "end" && S.dk && S.dk !== "uit" ? `<p class="rules" id="handout"></p>` : ""}</div>`;
      } else if (S.phase === "pick" && S.pick) {
        scr.innerHTML = `<div class="split pickscr"><div class="pane">
          <p class="eyebrow">Rondeshotjes kiezen · ${esc(round.title)}</p><h1 id="pickH"></h1>
          <p class="muted">Wie het dichtst bij zat, kiest als eerste een shotje voor een ander team. Dat is het shotje waar dat team deze ronde voor speelt.</p>
          <ol class="dlist rank" id="pickList"></ol></div><div class="buffet" id="buffet"></div></div>`;
      } else if (S.phase === "drink" && S.spin) {
        const names = S.spin.losers.map(x => teamName(S, x.id));
        const title = S.spin.tie ? "Gelijke stand deze ronde: iedereen drinkt" : `Laagste score deze ronde: ${names.join(" en ")}`;
        scr.innerHTML = `<div class="split wheelscr"><div class="pane">
          <p class="eyebrow">Rad van de Kater · na ronde ${S.r + 1}</p><h1>${esc(title)}</h1>
          <p class="muted" id="wwait">Het rad bepaalt het shotje...</p><ul class="dlist big" id="wres" hidden></ul></div>
          <div class="wheelside">${wheelHtml()}</div></div>`;
        const spin = S.spin, snap = S;
        spinWheel(spin, isStarted(), () => {
          const res = $("#wres"); if (!res) return;
          res.innerHTML = drinkLines(snap).map(l => `<li>${l.html}</li>`).join("");
          res.hidden = false; $("#wwait").textContent = DR.shots[spin.seg]?.give ? "Uitdelen!" : `Het rad zegt: ${DR.shots[spin.seg]?.a || ""}`;
          $("#wwait").className = "stamp";
        });
      }
      // geluid
      if (S.phase === "question" && q?.audio && isStarted()) { lastAudio = S.audioN; playClip(q); }
      else if (S.phase !== "question") fadeOut();
    }
    // kleine updates zonder opnieuw te tekenen
    if (S.phase === "question" && q?.audio && S.audioN !== lastAudio && isStarted()) { lastAudio = S.audioN; playClip(q); }
    const n = S.teams.length;
    const cnt = $("#teamcount"); if (cnt) cnt.textContent = n ? `${n} ${n === 1 ? "team" : "teams"} binnen` : "Nog geen teams binnen";
    const chips = $("#chips"); if (chips) chips.innerHTML = teamChips(S.teams);
    const got = $("#gotcount"); if (got) got.textContent = `${S.got.length} van ${n} teams hebben geantwoord`;
    const win = $("#winners");
    if (win && S.res) {
      const goed = S.teams.filter(t => S.res[t.id]).map(t => t.n);
      win.textContent = goed.length ? `Goed: ${goed.join(", ")}` : "Niemand had hem goed";
    }
    const el = $("#estlist");
    if (el) el.innerHTML = estLines(S, q);
    if (S.phase === "pick" && S.pick && $("#buffet")) {
      const P = S.pick;
      $("#pickH").textContent = P.turn ? `${teamName(S, P.turn)} kiest` : "Dit zijn de rondeshotjes. Succes!";
      $("#pickList").innerHTML = pickLines(S);
      const owner = Object.fromEntries(Object.entries(P.got).map(([id, pos]) => [pos, P.to?.[id]]));
      if (P.qm !== null && P.qm !== undefined) owner[P.qm] = QM;
      $("#buffet").innerHTML = P.buffet.map((si, i) => `<div class="shotcard ${owner[i] && P.turn ? "taken" : ""}"><b>${esc(DR.shots[si]?.a || "")}</b><small>${owner[i] ? "voor " + esc(teamName(S, owner[i])) : "alcoholvrij: " + esc(DR.shots[si]?.f || "")}</small></div>`).join("");
    }
    const dl = $("#drinks");
    if (dl) dl.innerHTML = drinkLines(S).map(l => `<li>${l.html}</li>`).join("");
    const ho = $("#handout");
    if (ho) { const top = ranking(S.teams)[0]; ho.innerHTML = top ? `<b>${esc(top.n)}</b> mag als winnaar een shotje uitdelen aan een team naar keuze. Proost!` : ""; }
    const bars = $("#bars");
    if (bars) {
      const r = ranking(S.teams), max = Math.max(1, ...r.map(t => t.s));
      bars.innerHTML = r.slice(0, 12).map((t, i) => `<li><span class="pl">${1 + r.filter(x => x.s > t.s).length}</span>
        <span class="nm">${esc(t.n)}</span><span class="track"><i style="width:${Math.max(3, 100 * t.s / max)}%"></i></span><b>${t.s}</b></li>`).join("");
      const top = r[0];
      $("#lead").textContent = !top ? "Nog geen teams" : S.phase === "end" ? `${top.n} wint de quiz` : `${top.n} staat bovenaan`;
    }
    if (S.phase === "question") setTimer(S.left, S.dur);
    tick();
  }
  return { draw, reset() { key = ""; } };
}
function screenView(code) {
  document.body.className = "screen";
  let started = false;
  app.innerHTML = `<div id="scr" class="scr"></div><i id="net" class="net corner"></i>${startOverlay("Klik om het presentatiescherm te starten", "Zet daarna dit venster op de beamer of tv. Het geluid gaat dan ook aan.")}`;
  const scr = makeScreen(code, () => started);
  $("#go").addEventListener("click", () => { started = true; unlockAudio(); $("#go").remove(); scr.reset(); scr.draw(); });
  document.addEventListener("keydown", e => { if (e.key === "f") fs(); });
  makeBus(code, ["state"], (k, m) => {
    if (k !== "state" || !m || m.code !== code) return;
    scr.draw(m);
  }, statusDot);
  scr.draw();
}

// =====================================================================
// TEAM (telefoon)
// =====================================================================
function teamView(code) {
  document.body.className = "team";
  const meKey = "lr-team-" + code + (params.get("slot") || "");
  let me = store.get(meKey);
  let mine = store.get(meKey + "-ans") || {};
  let S = null, key = "", bus, sentAt = 0, pkSel = null, pkStep = "";

  app.innerHTML = `<header class="bar"><strong class="logo">${esc(Q.name)}</strong><span id="tname"></span><b id="tscore"></b><i id="net" class="net"></i></header><main id="tm" class="tm"></main>`;

  function joined() { return me && S?.teams.some(t => t.id === me.id); }
  function sendJoin() { if (me) bus.send("team", { k: "join", id: me.id, name: me.name, free: !!me.free }); }
  function sendAnswer() {
    const k = qk(S.r, S.q);
    if (me && mine[k] !== undefined) { bus.send("team", { k: "answer", id: me.id, name: me.name, qk: k, v: mine[k] }); sentAt = Date.now(); }
  }

  function draw() {
    const tm = $("#tm");
    applyTheme(S && S.phase !== "lobby" && S.phase !== "end" ? S.r : 0);
    $("#tname").textContent = me?.name || "";
    const myTeam = S?.teams.find(t => t.id === me?.id);
    $("#tscore").textContent = myTeam ? `${myTeam.s} pt` : "";
    let k;
    if (!me) k = "name|" + (S?.dk && S.dk !== "uit" ? 1 : 0);
    else if (!S) k = "wait";
    else if (!joined()) k = "joining";
    else k = `${S.phase}|${S.r}|${S.q}|${S.spin?.n || ""}`;
    if (k !== key) {
      key = k;
      if (k.startsWith("name")) {
        tm.innerHTML = `<div class="card"><p class="eyebrow">Doe mee</p><h1>Kies een teamnaam</h1>
          <form id="nameF"><input id="teamName" maxlength="24" autocomplete="off" placeholder="Bijvoorbeeld De Bierviltjes" required>
          ${k.endsWith("1") ? `<label class="check"><input type="checkbox" id="free"> Wij spelen het drankspel alcoholvrij</label>` : ""}
          <button class="primary">Doe mee</button></form></div>`;
        $("#nameF").addEventListener("submit", e => {
          e.preventDefault();
          const name = $("#teamName").value.trim();
          if (!name) return;
          me = { id: "t" + Math.random().toString(36).slice(2, 10), name, free: !!$("#free")?.checked };
          store.set(meKey, me);
          navigator.wakeLock?.request("screen").catch(() => {});
          sendJoin(); draw();
        });
      } else if (k === "wait" || k === "joining") {
        tm.innerHTML = `<div class="card"><p class="eyebrow">Even geduld</p><h1>Verbinden met de quiz</h1><p class="muted">Code ${esc(code)}</p></div>`;
      } else {
        const round = Q.rounds[S.r], q = qOf(S.r, S.q), ak = qk(S.r, S.q);
        if (S.phase === "lobby") {
          tm.innerHTML = `<div class="card"><p class="eyebrow">Je bent binnen</p><h1>${esc(me.name)}</h1><p>Kijk naar het grote scherm. De quiz begint zo.</p>
            ${S.dk && S.dk !== "uit" ? `<p class="rules"><b>Drankspel</b> ${esc(rulesText(S.dk, S.qm))}</p>` : ""}</div>`;
        } else if (S.phase === "intro") {
          tm.innerHTML = `<div class="tphoto" style="background-image:url('${px(round.hero, 900)}')"></div>
            <div class="card"><p class="eyebrow">Ronde ${S.r + 1} van ${Q.rounds.length}</p><h1>${esc(round.title)}</h1><p>${esc(round.sub)}</p></div>`;
        } else if (S.phase === "question") {
          const img = q.img ? `<div class="tphoto" style="background-image:url('${px(q.img, 900)}')"></div>` : "";
          const input = q.t === "mc"
            ? `<div class="tops">${q.o.map((o, i) => `<button class="opt" data-v="${i}"><b>${LETTERS[i]}</b>${esc(o)}</button>`).join("")}</div>`
            : q.t === "est"
            ? `<form id="openF"><input id="openA" maxlength="20" autocomplete="off" inputmode="decimal" placeholder="Jullie schatting${q.unit ? " in " + esc(q.unit) : ""} (bijv. 2,5 miljoen)"><button class="primary">Verstuur</button></form>`
            : `<form id="openF"><input id="openA" maxlength="80" autocomplete="off" placeholder="Jullie antwoord"><button class="primary">Verstuur</button></form>`;
          tm.innerHTML = `${img}<div class="card">${qTag(S, q)}<p class="eyebrow">${esc(round.title)} · ${esc(qLabel(S.r, S.q))}</p>
            <h1>${esc(q.q)}</h1>${q.audio ? '<p class="muted">Luister naar het fragment op het grote scherm.</p>' : ""}
            ${S.dk && S.dk !== "uit" && S.kind && S.rshot?.[me.id] !== undefined ? `<p class="muted">Jullie rondeshotje: <b>${esc(shotName(S.rshot[me.id], isFree(S, me.id)))}</b>${S.kind === "bier" ? ` · nu speel je voor een ${esc(beerName(isFree(S, me.id)))}` : ""}</p>` : ""}
            ${input}<p class="status" id="st"></p>${timerHtml()}</div>`;
          if (q.t === "open" || q.t === "est") {
            if (mine[ak] !== undefined) $("#openA").value = mine[ak];
            $("#openF").addEventListener("submit", e => {
              e.preventDefault();
              let v = $("#openA").value.trim();
              if (!v) return;
              if (q.t === "est") { v = parseNum(v); if (v === null) { $("#st").textContent = "Vul alleen een getal in"; return; } }
              mine[ak] = v; store.set(meKey + "-ans", mine); sendAnswer(); $("#openA").blur(); update();
            });
          }
        } else if (S.phase === "closed" || S.phase === "reveal") {
          const v = mine[ak];
          tm.innerHTML = `<div class="card"><p class="eyebrow">${esc(round.title)} · ${esc(qLabel(S.r, S.q))}</p><h1>${esc(q.q)}</h1>
            <p>Jullie antwoord: <b>${v === undefined ? "geen" : esc(shownAnswer(q, v))}</b></p><div id="verdict"></div></div>`;
        } else if (S.phase === "scores" || S.phase === "end") {
          tm.innerHTML = `<div class="card"><p class="eyebrow">${S.phase === "end" ? "Eindstand" : `Stand na ronde ${S.r + 1}`}</p>
            <h1 id="place"></h1><p id="pts"></p><p class="muted">Kijk op het grote scherm voor de hele stand.</p><p class="rules" id="thand"></p></div>`;
        } else if (S.phase === "pick" && S.pick) {
          pkSel = null;
          tm.innerHTML = `<div class="card"><p class="eyebrow">Rondeshotjes kiezen</p><h1 id="pkH"></h1><p class="muted" id="pkSub"></p>
            <div class="tops" id="pkOpts"></div><ol class="dlist rank" id="pkList"></ol></div>`;
        } else if (S.phase === "drink" && S.spin) {
          const hit = S.spin.losers.some(x => x.id === me.id);
          tm.innerHTML = `<div class="card"><p class="eyebrow">Rad van de Kater</p><h1>${hit ? "Jullie zijn aan de beurt" : "Jullie zijn veilig"}</h1>
            <p class="muted" id="twait">Kijk naar het rad op de tv...</p><ul class="dlist" id="tres" hidden></ul></div>`;
          const snap = S;
          setTimeout(() => {
            const res = $("#tres"); if (!res) return;
            const lines = drinkLines(snap);
            res.innerHTML = lines.map(l => `<li class="${l.id === me.id ? "me" : ""}">${l.html}</li>`).join("");
            res.hidden = false; $("#twait").textContent = hit ? "Proost!" : "Proost op de verliezers!";
          }, S.spin.left + 200);
        }
      }
    }
    update();
  }
  function update() {
    if (!S || !joined()) return;
    const q = qOf(S.r, S.q), ak = qk(S.r, S.q), v = mine[ak];
    document.querySelectorAll(".opt").forEach(b => b.classList.toggle("picked", String(v) === b.dataset.v));
    const st = $("#st");
    if (st) st.textContent = v === undefined ? "Nog geen antwoord gegeven" : S.got.includes(me.id) ? `Ontvangen: ${shownAnswer(q, v)}. Je mag nog wijzigen.` : "Versturen...";
    const ver = $("#verdict");
    if (ver) {
      const mineD = drinkLines(S).filter(l => l.id === me.id || l.ids?.includes(me.id));
      ver.innerHTML = S.phase === "closed" ? `<p class="muted">Tijd is om. Het antwoord komt zo op het scherm.</p>`
        : `<p class="verdict ${S.res?.[me.id] ? "ok" : "no"}">${S.res?.[me.id] ? (S.est ? "Het dichtst bij!" : "Goed!") : (S.est ? "Net niet" : "Helaas, fout")}</p><p>Antwoord: <b>${esc(answerText(q))}</b></p>
          ${mineD.length ? `<ul class="dlist">${mineD.map(l => `<li class="me">${l.ids ? "Neem een slok" : l.html}</li>`).join("")}</ul>` : ""}`;
    }
    const pkH = $("#pkH");
    if (pkH && S.pick) {
      const P = S.pick, mineTurn = P.turn === me.id, place = P.order.indexOf(me.id) + 1;
      const from = Object.keys(P.to || {}).find(id => P.to[id] === me.id);
      const got = from ? `Jullie spelen deze ronde voor: ${shotName(P.buffet[P.got[from]], isFree(S, me.id))} (gekozen door ${teamName(S, from)})` : "";
      const step = `${P.qmTurn}|${P.qm}|${Object.keys(P.got).length}`;
      if (!mineTurn || step !== pkStep) pkSel = null;
      pkStep = step;
      pkH.textContent = mineTurn && P.qmTurn ? (pkSel === null ? "Kies eerst het rondeshotje voor de quizmaster" : `De ${DR.shots[P.buffet[pkSel]]?.a || "shot"} voor de quizmaster?`)
        : mineTurn ? (pkSel === null ? "Kies een rondeshotje voor een ander team" : `Welk team speelt deze ronde voor de ${DR.shots[P.buffet[pkSel]]?.a || "shot"}?`) : got || (P.turn ? P.qmTurn ? `${teamName(S, P.turn)} kiest voor de quizmaster` : `${teamName(S, P.turn)} kiest nu` : "Iedereen heeft er een");
      $("#pkSub").textContent = (mineTurn && got ? got + ". " : "") + (place ? `Jullie zijn nummer ${place} van ${P.order.length}.` : "");
      const taken = new Set(Object.values(P.got));
      $("#pkOpts").innerHTML = !mineTurn ? ""
        : pkSel === null ? P.buffet.map((si, i) => taken.has(i) ? "" : `<button class="opt pk" data-pos="${i}">${esc(DR.shots[si]?.a || "")}<small class="muted">&nbsp;· 0.0: ${esc(DR.shots[si]?.f || "")}</small></button>`).join("")
        : (P.allowed || []).map(id => `<button class="opt pkto" data-to="${esc(id)}">${esc(teamName(S, id))}${isFree(S, id) ? ' <small class="muted">(0.0)</small>' : ""}</button>`).join("") + `<button class="ghost pkback">Ander shotje kiezen</button>`;
      $("#pkList").innerHTML = pickLines(S);
    }
    const ver2 = $("#verdict");
    if (ver2 && S.phase === "reveal" && S.est) {
      const i = S.est.findIndex(x => x.id === me.id), x = S.est[i];
      if (x && x.v !== null) ver2.insertAdjacentHTML("beforeend", `<p>Jullie zaten er ${x.d === 0 ? "precies op" : esc(bigNum(x.d)) + " naast"}: plek ${i + 1} van ${S.est.length}.${S.dk && S.dk !== "uit" ? " Zo meteen kiezen jullie een rondeshotje voor een ander team." : ""}</p>`);
    }
    const th = $("#thand");
    if (th) th.textContent = S.phase === "end" && S.dk && S.dk !== "uit" && placeOf(S.teams, me.id) === 1 ? "Als winnaar mogen jullie een shotje uitdelen aan een team naar keuze." : "";
    const pl = $("#place");
    if (pl) {
      const p = placeOf(S.teams, me.id), t = S.teams.find(x => x.id === me.id);
      pl.textContent = S.phase === "end" && p === 1 ? "Jullie hebben gewonnen!" : `Jullie staan ${p}e`;
      $("#pts").textContent = `${t?.s ?? 0} punten · ${S.teams.length} teams`;
    }
    if (S.phase === "question") setTimer(S.left, S.dur);
    tick();
  }
  $("#tm").addEventListener("click", e => {
    const pk = e.target.closest(".pk");
    if (pk && S?.phase === "pick") { pkSel = Number(pk.dataset.pos); update(); return; }
    if (e.target.closest(".pkback")) { pkSel = null; update(); return; }
    const pt = e.target.closest(".pkto");
    if (pt && S?.phase === "pick" && pkSel !== null) {
      bus.send("team", { k: "pick", id: me.id, qk: qk(S.r, S.q), pos: pkSel, to: pt.dataset.to });
      pt.disabled = true; pt.textContent += " ..."; return;
    }
    const b = e.target.closest(".opt");
    if (!b || !S || S.phase !== "question") return;
    mine[qk(S.r, S.q)] = Number(b.dataset.v);
    store.set(meKey + "-ans", mine);
    sendAnswer(); update();
  });

  bus = makeBus(code, ["state"], (k, m) => {
    if (k !== "state" || !m || m.code !== code) return;
    S = m; draw();
  }, ok => { statusDot(ok); if (ok) sendJoin(); });
  // opnieuw versturen als de quizmaster iets nog niet heeft
  setInterval(() => {
    if (!me || !S) return;
    if (!joined()) return sendJoin();
    if (S.phase === "question" && mine[qk(S.r, S.q)] !== undefined && !S.got.includes(me.id) && Date.now() - sentAt > 3000) sendAnswer();
  }, 1500);
  draw();
}

function codeView() {
  document.body.className = "team";
  applyTheme(0);
  app.innerHTML = `<main class="tm"><div class="tphoto" style="background-image:url('${px(Q.rounds[0].hero, 900)}')"></div>
    <div class="card"><p class="eyebrow">${esc(Q.name)}</p><h1>Vul de quizcode in</h1>
    <form id="codeF"><input id="codeIn" maxlength="4" autocomplete="off" autocapitalize="characters" placeholder="Bijvoorbeeld KPXR" required>
    <button class="primary">Verder</button></form>
    <p class="small"><a href="#quizmaster" id="hostLink">Ik ben de quizmaster</a></p></div></main>`;
  $("#codeF").addEventListener("submit", e => {
    e.preventDefault();
    const c = $("#codeIn").value.trim().toUpperCase();
    if (/^[A-Z]{4}$/.test(c)) location.href = teamLink(c) + location.hash;
  });
  $("#hostLink").addEventListener("click", e => { e.preventDefault(); location.hash = "#quizmaster"; location.reload(); });
}

const code = (params.get("c") || "").toUpperCase().replace(/[^A-Z]/g, "").slice(0, 4);
if (view === "host") hostView();
else if (code.length === 4) view === "screen" ? screenView(code) : teamView(code);
else codeView();
}
