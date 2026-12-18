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
const store = {
  get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} }
};
const qOf = (r, q) => Q.rounds[r]?.questions[q];
const qk = (r, q) => `${r}-${q}`;
const base = location.origin + location.pathname;
const teamLink = c => `${base}?c=${c}${LOCAL ? "&local=1" : ""}`;
const screenLink = c => `${base}?c=${c}${LOCAL ? "&local=1" : ""}#scherm`;

function applyTheme(r) {
  const t = (Q.rounds[r] || Q.rounds[0]).theme;
  const s = document.documentElement.style;
  for (const k in t) s.setProperty("--" + k, t[k]);
}
function answerText(q) {
  if (q.show) return q.show;
  return q.t === "mc" ? q.o[q.a] : q.a[0];
}
function shownAnswer(q, v) {
  if (v === undefined || v === null || v === "") return "";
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
window.__grade = grade; // voor tests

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

// =====================================================================
// QUIZMASTER
// =====================================================================
function hostView() {
  document.body.className = "host screen";
  const genCode = () => Array.from({ length: 4 }, () => "ABCDEFGHJKLMNPQRSTUVWXYZ"[Math.floor(Math.random() * 24)]).join("");
  const fresh = () => ({ code: genCode(), phase: "lobby", r: 0, q: 0, endsAt: 0, dur: Q.seconds, teams: {}, ans: {}, audioN: 0 });
  let H = store.get("lr-host") || fresh();
  let bus, pubTimer = 0, confirmReset = false;

  const score = id => Object.values(H.ans).reduce((s, a) => s + (a[id]?.ok ? 1 : 0), 0);
  const cur = () => qOf(H.r, H.q);
  function pub() {
    const k = qk(H.r, H.q);
    const a = H.ans[k] || {};
    const state = {
      v: 1, code: H.code, phase: H.phase, r: H.r, q: H.q, dur: H.dur, audioN: H.audioN,
      left: H.phase === "question" ? Math.max(0, H.endsAt - Date.now()) : 0,
      teams: Object.entries(H.teams).map(([id, t]) => ({ id, n: t.name, s: score(id) })),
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
      H.teams[m.id] = { name };
      return changed(true);
    }
    if (m.k === "answer") {
      if (!H.teams[m.id] && name) H.teams[m.id] = { name };
      if (!H.teams[m.id] || H.phase !== "question" || m.qk !== qk(H.r, H.q)) return;
      const q = cur();
      const v = q.t === "mc" ? Number(m.v) : String(m.v ?? "").slice(0, 80);
      if (q.t === "mc" && !(v >= 0 && v < q.o.length)) return;
      (H.ans[m.qk] ||= {})[m.id] = { v, ok: grade(q, v) };
      return changed(true);
    }
  }

  function startQuestion() {
    H.phase = "question";
    H.endsAt = Date.now() + H.dur * 1000;
    H.audioN++;
  }
  function next() {
    const last = Q.rounds[H.r].questions.length - 1;
    switch (H.phase) {
      case "lobby": H.phase = "intro"; H.r = 0; H.q = 0; break;
      case "intro": H.q = 0; startQuestion(); break;
      case "question": H.phase = "closed"; break;
      case "closed": H.phase = "reveal"; break;
      case "reveal": if (H.q < last) { H.q++; startQuestion(); } else H.phase = "scores"; break;
      case "scores": if (H.r < Q.rounds.length - 1) { H.r++; H.q = 0; H.phase = "intro"; } else H.phase = "end"; break;
      default: return;
    }
    changed();
  }
  function nextLabel() {
    const last = Q.rounds[H.r].questions.length - 1;
    return {
      lobby: "Start de quiz", intro: "Eerste vraag", question: "Stop de tijd", closed: "Toon het antwoord",
      reveal: H.q < last ? "Volgende vraag" : "Toon de stand",
      scores: H.r < Q.rounds.length - 1 ? `Naar ronde ${H.r + 2}` : "Toon de winnaar", end: "Quiz is klaar"
    }[H.phase];
  }

  let started = false, idle = 0;
  app.innerHTML = `<div id="scr" class="scr"></div>
    <div id="dock" class="dock"><i id="net" class="net"></i><span>Code <b id="dcode"></b></span>
      <button id="dockNext" class="primary"></button><button id="openPanel">Beheer</button></div>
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
        <div class="row"><button id="reset" class="ghost">Nieuwe quiz starten</button></div>
        <p class="small">Sneltoetsen: spatie = volgende, B = beheer, F = volledig scherm, P = +15 sec, R = fragment opnieuw.</p>
      </aside>
    </main></div>
    ${startOverlay("Klik om de quiz te starten", "Zet daarna dit scherm op de tv. Het geluid gaat dan ook aan.")}`;
  const scr = makeScreen(H.code, () => started);
  $("#go").addEventListener("click", () => { started = true; unlockAudio(); $("#go").remove(); scr.reset(); pub(); });
  addEventListener("keydown", e => {
    if (e.target.closest?.("input,select,textarea") || e.metaKey || e.ctrlKey || e.altKey) return;
    const k = e.key.toLowerCase();
    if (k === " " || k === "arrowright" || k === "enter") { e.preventDefault(); next(); }
    else if (k === "b") togglePanel();
    else if (k === "f") fs();
    else if (k === "p" && H.phase === "question") { H.endsAt += 15000; changed(); }
    else if (k === "r" && H.phase === "question") { H.audioN++; changed(); }
  });
  const wake = () => { $("#dock").classList.remove("hide"); clearTimeout(idle); idle = setTimeout(() => $("#dock").classList.add("hide"), 3000); };
  addEventListener("mousemove", wake); wake();
  function togglePanel(open) { const p = $("#panel"); p.hidden = open === undefined ? !p.hidden : !open; }

  function render() {
    applyTheme(H.r);
    $("#dcode").textContent = H.code;
    $("#dockNext").textContent = nextLabel();
    $("#dockNext").disabled = H.phase === "end";
    $("#linkTxt").textContent = teamLink(H.code);
    $("#dur").value = String(H.dur);
    $("#reset").textContent = confirmReset ? "Zeker weten? Klik nog een keer" : "Nieuwe quiz starten";
    const teams = Object.entries(H.teams).map(([id, t]) => ({ id, n: t.name, s: score(id) }));
    $("#teams").innerHTML = ranking(teams).map(t =>
      `<li><span>${esc(t.n)}</span><b>${t.s}</b><button class="x" data-del="${esc(t.id)}" title="Verwijder team">×</button></li>`).join("")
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
      body = `<p class="eyebrow">Ronde ${H.r + 1} · ${esc(round.title)} · vraag ${H.q + 1} van ${round.questions.length}</p>
        <h1>${esc(q.q)}</h1>
        ${q.t === "mc" ? `<ol class="opts small-opts">${q.o.map((o, i) => `<li class="${i === q.a ? "right" : ""}"><b>${LETTERS[i]}</b>${esc(o)}</li>`).join("")}</ol>` : ""}
        <p class="answer">Antwoord: <b>${esc(answerText(q))}</b></p>
        ${H.phase === "question" ? `<div class="hostTimer">${timerHtml()}</div>` : `<p class="muted">${H.phase === "closed" ? "Tijd is om. De antwoorden zijn dicht." : "Het antwoord staat op het scherm."}</p>`}
        <p class="small">${Object.keys(a).filter(id => H.teams[id]).length} van ${teams.length} teams hebben geantwoord. Klik op Goed of Fout om het nakijken te corrigeren.</p>
        <table class="ans"><thead><tr><th>Team</th><th>Antwoord</th><th>Nagekeken</th></tr></thead><tbody>${rows}</tbody></table>`;
    } else if (H.phase === "scores") {
      body = `<p class="eyebrow">Na ronde ${H.r + 1}</p><h1>De stand staat op het scherm</h1>`;
    } else {
      const top = ranking(teams)[0];
      body = `<p class="eyebrow">Einde</p><h1>${top ? esc(top.n) + " wint" : "Klaar"}</h1><p>Start rechts een nieuwe quiz als je nog een keer wilt spelen.</p>`;
    }
    const extra = H.phase === "question"
      ? `<button id="plus">+15 seconden</button>${q.audio ? '<button id="replay">Speel fragment opnieuw</button>' : ""}` : "";
    $("#stage").innerHTML = `${body}<div class="row main-actions"><button id="next" class="primary" ${H.phase === "end" ? "disabled" : ""}>${esc(nextLabel())}</button>${extra}</div>`;
    if (H.phase === "question") setTimer(Math.max(0, H.endsAt - Date.now()), H.dur);
    tick();
  }

  app.addEventListener("click", e => {
    const b = e.target.closest("button");
    if (!b) return;
    if (b.id !== "reset") confirmReset = false;
    if (b.id === "next" || b.id === "dockNext") next();
    else if (b.id === "openPanel") togglePanel(true);
    else if (b.id === "closePanel") togglePanel(false);
    else if (b.id === "plus") { H.endsAt += 15000; changed(); }
    else if (b.id === "replay") { H.audioN++; changed(); }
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

  function start() {
    bus = makeBus(H.code, ["team"], onMsg, ok => { statusDot(ok); if (ok) pub(); });
  }
  setInterval(() => {
    if (H.phase === "question" && Date.now() >= H.endsAt) { H.phase = "closed"; changed(); }
  }, 250);
  setInterval(pub, 15000);
  start();
  render();
  pub();
}

// =====================================================================
// PRESENTATIESCHERM
// =====================================================================
const fs = () => document.documentElement.requestFullscreen?.().catch(() => {});
function unlockAudio() {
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
    const k = `${S.phase}|${S.r}|${S.q}`;
    if (k !== key) {
      key = k;
      if (S.phase === "lobby") {
        scr.innerHTML = `<div class="split"><div class="pane">
          <p class="eyebrow">Pubquiz</p><h1 class="mega">${esc(Q.name)}</h1>
          <div class="join"><div class="qr">${qrSvg(teamLink(code))}</div>
          <div><p>Scan de code met één telefoon per team en kies een teamnaam.</p><p class="codebig">Code <b>${esc(code)}</b></p></div></div>
          <p class="small" id="teamcount"></p><div class="chips" id="chips"></div></div>
          <div class="photo" style="background-image:url('${px(Q.rounds[0].hero, 1600)}')"></div></div>`;
      } else if (S.phase === "intro") {
        scr.innerHTML = `<div class="hero" style="background-image:url('${px(round.hero, 1920)}')"><div class="herotext">
          <p class="eyebrow">Ronde ${S.r + 1} van ${Q.rounds.length}</p><h1 class="mega">${esc(round.title)}</h1><p class="sub">${esc(round.sub)}</p></div></div>`;
      } else if (["question", "closed", "reveal"].includes(S.phase)) {
        const media = q.img
          ? `<div class="photo" style="background-image:url('${px(q.img, 1600)}')"></div>`
          : `<div class="photo dim" style="background-image:url('${px(round.hero, 1600)}')">${q.audio ? '<div class="eq"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>' : ""}</div>`;
        const opts = q.t === "mc"
          ? `<ol class="opts">${q.o.map((o, i) => `<li class="${S.phase === "reveal" ? (i === q.a ? "right" : "fade") : ""}"><b>${LETTERS[i]}</b>${esc(o)}</li>`).join("")}</ol>` : "";
        const foot = S.phase === "question"
          ? `<div class="foot">${timerHtml()}<span id="gotcount"></span></div>`
          : S.phase === "closed" ? `<div class="foot"><span class="stamp">Tijd is om</span><span id="gotcount"></span></div>`
          : `<div class="reveal"><p class="eyebrow">Het goede antwoord</p><p class="big">${esc(answerText(q))}</p><p class="small" id="winners"></p></div>`;
        scr.innerHTML = `<div class="split q"><div class="pane">
          <p class="eyebrow">${esc(round.title)} · vraag ${S.q + 1} van ${round.questions.length}</p>
          <h1>${esc(q.q)}</h1>${opts}${foot}</div>${media}</div>`;
      } else if (S.phase === "scores" || S.phase === "end") {
        scr.innerHTML = `<div class="board"><p class="eyebrow">${S.phase === "end" ? "Eindstand" : `Stand na ronde ${S.r + 1}`}</p>
          <h1 id="lead"></h1><ol class="bars" id="bars"></ol></div>`;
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
  let S = null, key = "", bus, sentAt = 0;

  app.innerHTML = `<header class="bar"><strong class="logo">${esc(Q.name)}</strong><span id="tname"></span><b id="tscore"></b><i id="net" class="net"></i></header><main id="tm" class="tm"></main>`;

  function joined() { return me && S?.teams.some(t => t.id === me.id); }
  function sendJoin() { if (me) bus.send("team", { k: "join", id: me.id, name: me.name }); }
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
    if (!me) k = "name";
    else if (!S) k = "wait";
    else if (!joined()) k = "joining";
    else k = `${S.phase}|${S.r}|${S.q}`;
    if (k !== key) {
      key = k;
      if (k === "name") {
        tm.innerHTML = `<div class="card"><p class="eyebrow">Doe mee</p><h1>Kies een teamnaam</h1>
          <form id="nameF"><input id="teamName" maxlength="24" autocomplete="off" placeholder="Bijvoorbeeld De Bierviltjes" required>
          <button class="primary">Doe mee</button></form></div>`;
        $("#nameF").addEventListener("submit", e => {
          e.preventDefault();
          const name = $("#teamName").value.trim();
          if (!name) return;
          me = { id: "t" + Math.random().toString(36).slice(2, 10), name };
          store.set(meKey, me);
          navigator.wakeLock?.request("screen").catch(() => {});
          sendJoin(); draw();
        });
      } else if (k === "wait" || k === "joining") {
        tm.innerHTML = `<div class="card"><p class="eyebrow">Even geduld</p><h1>Verbinden met de quiz</h1><p class="muted">Code ${esc(code)}</p></div>`;
      } else {
        const round = Q.rounds[S.r], q = qOf(S.r, S.q), ak = qk(S.r, S.q);
        if (S.phase === "lobby") {
          tm.innerHTML = `<div class="card"><p class="eyebrow">Je bent binnen</p><h1>${esc(me.name)}</h1><p>Kijk naar het grote scherm. De quiz begint zo.</p></div>`;
        } else if (S.phase === "intro") {
          tm.innerHTML = `<div class="tphoto" style="background-image:url('${px(round.hero, 900)}')"></div>
            <div class="card"><p class="eyebrow">Ronde ${S.r + 1} van ${Q.rounds.length}</p><h1>${esc(round.title)}</h1><p>${esc(round.sub)}</p></div>`;
        } else if (S.phase === "question") {
          const img = q.img ? `<div class="tphoto" style="background-image:url('${px(q.img, 900)}')"></div>` : "";
          const input = q.t === "mc"
            ? `<div class="tops">${q.o.map((o, i) => `<button class="opt" data-v="${i}"><b>${LETTERS[i]}</b>${esc(o)}</button>`).join("")}</div>`
            : `<form id="openF"><input id="openA" maxlength="80" autocomplete="off" placeholder="Jullie antwoord"><button class="primary">Verstuur</button></form>`;
          tm.innerHTML = `${img}<div class="card"><p class="eyebrow">${esc(round.title)} · vraag ${S.q + 1} van ${round.questions.length}</p>
            <h1>${esc(q.q)}</h1>${q.audio ? '<p class="muted">Luister naar het fragment op het grote scherm.</p>' : ""}
            ${input}<p class="status" id="st"></p>${timerHtml()}</div>`;
          if (q.t === "open") {
            if (mine[ak] !== undefined) $("#openA").value = mine[ak];
            $("#openF").addEventListener("submit", e => {
              e.preventDefault();
              const v = $("#openA").value.trim();
              if (!v) return;
              mine[ak] = v; store.set(meKey + "-ans", mine); sendAnswer(); $("#openA").blur(); update();
            });
          }
        } else if (S.phase === "closed" || S.phase === "reveal") {
          const v = mine[ak];
          tm.innerHTML = `<div class="card"><p class="eyebrow">${esc(round.title)} · vraag ${S.q + 1}</p><h1>${esc(q.q)}</h1>
            <p>Jullie antwoord: <b>${v === undefined ? "geen" : esc(shownAnswer(q, v))}</b></p><div id="verdict"></div></div>`;
        } else if (S.phase === "scores" || S.phase === "end") {
          tm.innerHTML = `<div class="card"><p class="eyebrow">${S.phase === "end" ? "Eindstand" : `Stand na ronde ${S.r + 1}`}</p>
            <h1 id="place"></h1><p id="pts"></p><p class="muted">Kijk op het grote scherm voor de hele stand.</p></div>`;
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
    if (ver) ver.innerHTML = S.phase === "closed" ? `<p class="muted">Tijd is om. Het antwoord komt zo op het scherm.</p>`
      : `<p class="verdict ${S.res?.[me.id] ? "ok" : "no"}">${S.res?.[me.id] ? "Goed!" : "Helaas, fout"}</p><p>Antwoord: <b>${esc(answerText(q))}</b></p>`;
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
