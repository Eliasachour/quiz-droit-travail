(function () {
  "use strict";

  var FICHES = window.FICHES || {};
  var TABS = [
    { id: "f1", n: 1, title: "Hiérarchie des normes", count: 62 },
    { id: "f2", n: 2, title: "Recrutement", count: 53,
      topics: ["Contrat de travail et subordination", "CDI et période d’essai", "CDD : motifs, durée, carence", "Requalification", "Intérim", "Apprentissage", "Coût CDD vs intérim", "Offre et promesse d’embauche"] },
    { id: "f3", n: 3, title: "Durée du travail", count: 62,
      topics: ["Temps de travail effectif", "35 h et heures supplémentaires", "Contingent", "Durées maximales", "Repos quotidien et hebdomadaire", "Nuit et dimanche", "Temps partiel", "Forfaits et preuve"] },
    { id: "f4", n: 4, title: "Pouvoir disciplinaire", count: 51,
      topics: ["Définition de la sanction", "Faute simple, grave, lourde", "Échelle des sanctions", "Délais de 2 mois et 3 ans", "Procédure et jours ouvrables", "Mise à pied", "Contrôle du juge"] }
  ];
  var KEY = "quiz-droit-travail-v1";
  var LETTERS = "ABCDEF";

  var state = { tab: "f1", cur: {}, ans: {}, view: {} };
  var draft = {};          // réponses en cours, pas encore validées
  var confirmReset = false;

  /* ───────── outils ───────── */
  function $(s, r) { return (r || document).querySelector(s); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function hash(s) { var h = 1779033703 ^ s.length; for (var i = 0; i < s.length; i++) { h = Math.imul(h ^ s.charCodeAt(i), 3432918353); h = (h << 13) | (h >>> 19); } return h >>> 0; }
  function rng(seed) { return function () { seed |= 0; seed = (seed + 0x6D2B79F5) | 0; var t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  function shuffled(n, seed, avoidIdentity) {
    var a = [], i, j, r = rng(hash(seed));
    for (i = 0; i < n; i++) a.push(i);
    for (i = n - 1; i > 0; i--) { j = Math.floor(r() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    if (avoidIdentity && n > 1 && a.every(function (v, k) { return v === k; })) a.push(a.shift());
    return a;
  }

  var IC = {
    ok: '<svg class="i-ok" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"></path></svg>',
    ko: '<svg class="i-ko" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"></path></svg>',
    part: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" aria-hidden="true"><path d="M5 12h14"></path></svg>',
    left: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"></path></svg>',
    right: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"></path></svg>',
    chev: '<svg class="chev" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"></path></svg>'
  };
  function mapOpen() { return draft.__mapOpen !== undefined ? draft.__mapOpen : window.innerWidth >= 900; }
  function pct(x) { return Math.round(x * 100); }
  function pts(x) { return (Math.round(x * 10) / 10).toString().replace(".", ","); }

  /* ───────── chargement à la demande des fiches ───────── */
  var loads = {};   // id -> "loading" | "ok" | "error"
  function loadFiche(id) {
    if (FICHES[id]) { loads[id] = "ok"; return Promise.resolve(); }
    if (loads[id] === "loading" && loads["p" + id]) return loads["p" + id];
    loads[id] = "loading";
    loads["p" + id] = new Promise(function (resolve) {
      var sc = document.createElement("script");
      sc.src = "fiche" + id.slice(1) + ".js"; sc.async = true;
      sc.onload = function () { loads[id] = FICHES[id] ? "ok" : "error"; resolve(); };
      sc.onerror = function () { loads[id] = "error"; resolve(); };
      document.head.appendChild(sc);
    });
    return loads["p" + id];
  }
  function ensure(id) {
    if (FICHES[id] || loads[id] === "error") return;
    loadFiche(id).then(function () { if (state.tab === id) render(); });
  }
  function prefetchRest() {
    var rest = TABS.map(function (t) { return t.id; }).filter(function (id) { return !FICHES[id]; });
    (function step() {
      var id = rest.shift(); if (!id) return;
      if (loads[id]) { step(); return; }
      loadFiche(id).then(function () { renderTabs(); step(); });
    })();
  }
  function tabCount(id) { return TABS.filter(function (x) { return x.id === id; })[0].count; }
  function doneOf(id) {
    var A = state.ans[id] || {}, d = 0, sum = 0;
    Object.keys(A).forEach(function (k) { if (A[k] && A[k].done) { d++; sum += A[k].score; } });
    return { done: d, sum: sum };
  }

  /* ───────── persistance ───────── */
  var hot = window.claude && window.claude.hot;
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {}
    try { if (hot && hot.snapshot) hot.snapshot(function () { return JSON.parse(JSON.stringify(state)); }); } catch (e) {}
  }
  function restore(d) {
    var s = null;
    if (d && d.ans) s = d;
    else { try { s = JSON.parse(localStorage.getItem(KEY) || "null"); } catch (e) {} }
    if (s && s.ans) {
      state.tab = s.tab || "f1"; state.cur = s.cur || {}; state.ans = s.ans || {}; state.view = s.view || {};
    }
  }

  /* ───────── données dérivées ───────── */
  var prep = {};
  function prepare(q) {
    if (prep[q.id]) return prep[q.id];
    var p = {};
    if (q.type === "single" || q.type === "multi") {
      p.perm = q.fixed ? q.opts.map(function (_, i) { return i; }) : shuffled(q.opts.length, "o" + q.id, false);
    } else if (q.type === "order") {
      p.start = shuffled(q.items.length, "r" + q.id, true);
    } else if (q.type === "match") {
      p.uniq = [];
      q.pairs.forEach(function (pr) { if (p.uniq.indexOf(pr[1]) < 0) p.uniq.push(pr[1]); });
      p.rights = shuffled(p.uniq.length, "m" + q.id, false);
    }
    prep[q.id] = p; return p;
  }
  function scoreOf(q, sel) {
    var i, ok;
    if (q.type === "single") return sel === q.correct ? 1 : 0;
    if (q.type === "multi") {
      var c = {}; q.correct.forEach(function (k) { c[k] = 1; });
      var good = 0, bad = 0; sel.forEach(function (k) { if (c[k]) good++; else bad++; });
      return Math.max(0, (good - bad) / q.correct.length);
    }
    if (q.type === "order") { ok = 0; for (i = 0; i < sel.length; i++) if (sel[i] === i) ok++; return ok / q.items.length; }
    if (q.type === "match") { var u = prepare(q).uniq; ok = 0; for (i = 0; i < sel.length; i++) if (sel[i] > -1 && u[sel[i]] === q.pairs[i][1]) ok++; return ok / q.pairs.length; }
    return 0;
  }
  function status(sc) { return sc >= 0.999 ? "ok" : sc > 0 ? "part" : "ko"; }

  function ficheStats(id) {
    var F = FICHES[id]; if (!F) return null;
    var A = state.ans[id] || {}, tot = F.questions.length, done = 0, sum = 0;
    var lv = F.levels.map(function (l) { return { n: l.n, total: 0, done: 0, sum: 0 }; });
    F.questions.forEach(function (q) {
      var L = lv[q.level - 1]; L.total++;
      if (A[q.id] && A[q.id].done) { done++; sum += A[q.id].score; L.done++; L.sum += A[q.id].score; }
    });
    return { total: tot, done: done, sum: sum, lv: lv };
  }

  /* ───────── rendu général ───────── */
  function render() {
    renderTabs();
    var main = $("#main"), id = state.tab, F = FICHES[id];
    if (!F) { ensure(id); main.innerHTML = loadingHTML(id); }
    else {
      var result = state.view[id] === "result";
      main.innerHTML = '<div class="cols"><div class="mainc">' + levelsHTML(id, result) + (result ? resultHTML(id) : quizHTML(id)) + "</div>" + mapHTML(id) + "</div>";
    }
    var sum = 0, tot = 0;
    TABS.forEach(function (t) { sum += doneOf(t.id).sum; tot += t.count; });
    var dn = doneOf(id);
    $("#total").innerHTML = '<div><div class="lbl">Score</div><div class="val">' + pts(sum) + ' <span>/ ' + tot + " pts</span></div></div>" +
      '<div class="sep" aria-hidden="true"></div><div><div class="lbl">Faites</div><div class="val">' + dn.done + " <span>/ " + tabCount(id) + "</span></div></div>";
    save();
  }

  function loadingHTML(id) {
    var t = TABS.filter(function (x) { return x.id === id; })[0];
    if (loads[id] === "error") return '<section class="card" role="alert"><h2 class="qtext">Impossible de charger la fiche ' + t.n + '</h2><p class="hint">Vérifie ta connexion, puis réessaie.</p><div><button class="btn" data-act="retry">Réessayer</button></div></section>';
    return '<section class="card skel" aria-busy="true" aria-label="Chargement de la fiche ' + t.n + '"><div class="sk s1"></div><div class="sk s2"></div><div class="sk s3"></div><div class="sk s3"></div><div class="sk s3"></div><p class="hint">Chargement de la fiche ' + t.n + " · " + esc(t.title) + "…</p></section>";
  }

  function renderTabs() {
    $("#tabs").innerHTML = TABS.map(function (t) {
      var d = doneOf(t.id), sel = state.tab === t.id;
      var tail = d.done ? '<span class="pct">' + pct(d.done / t.count) + " %</span>" : "";
      return '<button class="tab" role="tab" id="tab-' + t.id + '" aria-selected="' + sel + '" data-tab="' + t.id + '">' +
        '<span class="n" aria-hidden="true">' + t.n + "</span>" + esc(t.title) + tail + "</button>";
    }).join("");
  }

  function soonHTML(id) {
    var t = TABS.filter(function (x) { return x.id === id; })[0];
    return '<section class="card soon-card" role="tabpanel" aria-labelledby="tab-' + id + '">' +
      '<span class="chip">Pas encore ouverte</span><h2>Fiche ' + t.n + " · " + esc(t.title) + "</h2>" +
      "<p>Cette fiche arrive bientôt, avec le même principe : du plus simple au plus dur, une explication après chaque réponse.</p>" +
      (t.topics ? '<ul class="topics">' + t.topics.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>" : "") + "</section>";
  }

  function levelsHTML(id, inResult) {
    var F = FICHES[id], st = ficheStats(id), cur = inResult ? null : currentQ(id);
    return '<ol class="lvls" aria-label="Niveaux de difficulté">' + F.levels.map(function (l) {
      var s = st.lv[l.n - 1], on = cur && cur.level === l.n;
      return '<li class="lv l' + l.n + (on ? " on" : "") + '"' + (on ? ' aria-current="true"' : "") + '><div class="lh"><span class="ln">Niveau ' + l.n + '</span><span class="lc">' + s.done + "/" + s.total + '</span></div>' +
        '<div class="lname">' + esc(l.name) + '</div><div class="lbar" aria-hidden="true"><i style="width:' + (s.total ? pct(s.done / s.total) : 0) + '%"></i></div></li>';
    }).join("") + "</ol>";
  }

  /* ───────── écran de question ───────── */
  function currentQ(id) {
    var F = FICHES[id], i = state.cur[id] || 0;
    if (i < 0) i = 0; if (i >= F.questions.length) i = F.questions.length - 1;
    state.cur[id] = i; return F.questions[i];
  }

  function quizHTML(id) {
    var F = FICHES[id], A = state.ans[id] || (state.ans[id] = {});
    var q = currentQ(id), idx = state.cur[id], a = A[q.id], done = !!(a && a.done), n = F.questions.length;
    var h = '<section class="card l' + q.level + '" role="tabpanel" aria-labelledby="tab-' + id + '">';
    h += '<div class="qtop"><div class="qhead"><div class="chips"><span class="chip lvl">Niveau ' + q.level + " · " + esc(F.levels[q.level - 1].name) + '</span><span class="chip">' + typeLabel(q) + '</span></div>' +
      '<span class="qcount">Question ' + (idx + 1) + ' <span>sur ' + n + "</span></span></div>" +
      '<div class="pbar" role="progressbar" aria-label="Progression" aria-valuemin="0" aria-valuemax="' + n + '" aria-valuenow="' + (idx + 1) + '"><i style="width:' + ((idx + 1) / n * 100) + '%"></i></div></div>';
    h += '<h2 class="qtext" id="qtext">' + esc(q.q) + "</h2>";
    h += '<div class="qlist" role="' + (q.type === "single" ? "radiogroup" : "group") + '" aria-labelledby="qtext">' + answerHTML(q, a, done) + "</div>";
    if (done) h += feedbackHTML(q, a);
    h += actionsHTML(q, id, idx, done);
    return h + "</section>";
  }

  function typeLabel(q) {
    if (q.type === "single") return q.fixed ? "Vrai ou faux" : "Une seule bonne réponse";
    if (q.type === "multi") return "Plusieurs bonnes réponses";
    if (q.type === "order") return "Remets dans l’ordre";
    return "Associe";
  }

  function answerHTML(q, a, done) {
    var p = prepare(q), h = "", k, i;
    if (q.type === "single" || q.type === "multi") {
      var d = draft[q.id] !== undefined ? draft[q.id] : (q.type === "single" ? null : []);
      var sel = done ? a.sel : d;
      var cset = {}; if (q.type === "multi") q.correct.forEach(function (c) { cset[c] = 1; });
      p.perm.forEach(function (oi, pos) {
        var on = q.type === "single" ? sel === oi : sel.indexOf(oi) > -1, cls = "opt" + (q.type === "multi" ? " multi" : ""), extra = "", tag = "";
        if (done) {
          var isRight = q.type === "single" ? oi === q.correct : !!cset[oi];
          if (isRight && on) { cls += " right"; tag = q.type === "multi" ? "Bonne réponse, tu l’as cochée" : "Bonne réponse"; }
          else if (isRight && !on) { if (q.type === "multi") { cls += " missed"; tag = "À cocher : tu l’as oubliée"; } else { cls += " right reveal"; tag = "C’était celle-ci"; } }
          else if (!isRight && on) { cls += " wrong"; tag = q.type === "multi" ? "À ne pas cocher" : "Ton choix"; if (q.why && q.why[oi]) extra = '<span class="why">' + esc(q.why[oi]) + "</span>"; }
        } else if (on) cls += " sel";
        h += '<button class="' + cls + '" data-opt="' + oi + '" role="' + (q.type === "single" ? "radio" : "checkbox") + '" aria-checked="' + on + '"' + (done ? " disabled" : "") + ">" +
          '<span class="lt" aria-hidden="true">' + (q.fixed ? (oi === 0 ? "V" : "F") : LETTERS[pos]) + '</span><span class="tx">' + esc(q.opts[oi]) + (tag ? '<span class="tag">' + tag + "</span>" : "") + extra + "</span>" +
          '<span class="dot" aria-hidden="true">' + IC.ok + IC.ko + "</span></button>";
      });
    } else if (q.type === "order") {
      var arr = done ? a.sel : (draft[q.id] || (draft[q.id] = p.start.slice()));
      arr.forEach(function (it, pos) {
        var cls = "ord", mv = "";
        if (done) cls += it === pos ? " right" : " wrong";
        else mv = '<span class="mv"><button class="mvb" data-mv="-1" data-pos="' + pos + '" aria-label="Monter"' + (pos === 0 ? " disabled" : "") + '>▲</button><button class="mvb" data-mv="1" data-pos="' + pos + '" aria-label="Descendre"' + (pos === arr.length - 1 ? " disabled" : "") + ">▼</button></span>";
        h += '<div class="' + cls + '"><span class="pos">' + (pos + 1) + '</span><span class="tx">' + esc(q.items[it]) + "</span>" + mv + "</div>";
      });
      if (done) h += '<div class="solution"><b>Ordre correct</b><ol>' + q.items.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ol></div>";
    } else if (q.type === "match") {
      var ms = done ? a.sel : (draft[q.id] || (draft[q.id] = q.pairs.map(function () { return -1; })));
      q.pairs.forEach(function (pr, li) {
        var cls = "mrow", fix = "";
        if (done) { var ok = ms[li] > -1 && p.uniq[ms[li]] === pr[1]; cls += ok ? " right" : " wrong"; if (!ok) fix = '<div class="fix">Bonne réponse : ' + esc(pr[1]) + "</div>"; }
        var o = '<option value="-1"' + (ms[li] === -1 ? " selected" : "") + ">Choisis…</option>";
        p.rights.forEach(function (ri) { o += '<option value="' + ri + '"' + (ms[li] === ri ? " selected" : "") + ">" + esc(p.uniq[ri]) + "</option>"; });
        h += '<div class="' + cls + '"><span>' + esc(pr[0]) + '</span><select data-left="' + li + '" aria-label="' + esc(pr[0]) + '"' + (done ? " disabled" : "") + ">" + o + "</select>" + fix + "</div>";
      });
    }
    return h;
  }

  function feedbackHTML(q, a) {
    var s = status(a.score), head = s === "ok" ? "Exact !" : s === "part" ? "Presque" : "Pas cette fois";
    var h = '<div class="fb ' + s + '" aria-live="polite"><div class="vd"><b>' + head + "</b><span>" + pts(a.score) + (a.score >= 2 ? " points" : " point") + " sur 1</span></div>";
    h += "<p>" + esc(q.exp) + "</p>";
    if (q.tip) h += '<div class="tip"><b>À retenir.</b> ' + esc(q.tip) + "</div>";
    return h + "</div>";
  }

  function canValidate(q) {
    var d = draft[q.id];
    if (q.type === "single") return d !== undefined && d !== null;
    if (q.type === "multi") return !!(d && d.length);
    if (q.type === "order") return true;
    if (q.type === "match") return !!d && d.every(function (v) { return v !== -1; });
    return false;
  }

  function actionsHTML(q, id, idx, done) {
    var F = FICHES[id], last = idx === F.questions.length - 1, h = '<div class="actions">';
    h += '<button class="btn ghost" data-act="prev"' + (idx === 0 ? " disabled" : "") + ">" + IC.left + "Précédente</button>";
    h += '<div class="right">';
    if (!done) {
      var d = draft[q.id], hint;
      if (q.type === "single") hint = d == null ? "Choisis une réponse pour valider" : "Réponse " + (q.fixed ? (d === 0 ? "V" : "F") : LETTERS[prepare(q).perm.indexOf(d)]) + " sélectionnée";
      else if (q.type === "multi") hint = d && d.length ? d.length + " réponse" + (d.length > 1 ? "s" : "") + " cochée" + (d.length > 1 ? "s" : "") : "Coche toutes les bonnes réponses, puis valide";
      else if (q.type === "order") hint = "Utilise ▲ ▼ pour déplacer, puis valide";
      else hint = canValidate(q) ? "Tout est rempli, tu peux valider" : "Choisis une réponse pour chaque ligne";
      h += '<p class="hint" aria-live="polite">' + hint + '</p><button class="btn" data-act="validate"' + (canValidate(q) ? "" : " disabled") + ">Valider</button>";
    } else {
      h += '<p class="hint" aria-live="polite">Réponse enregistrée</p><button class="btn" data-act="next">' + (last ? "Voir mon bilan" : "Suivante") + IC.right + "</button>";
    }
    return h + "</div></div>";
  }

  function mapHTML(id) {
    var F = FICHES[id], A = state.ans[id] || {}, st = ficheStats(id), cur = currentQ(id);
    var inResult = state.view[id] === "result", open = mapOpen();
    var h = '<aside class="map" aria-label="Carte des questions"><details' + (open ? " open" : "") + '>';
    h += '<summary data-act="toggle-map" id="map-sum"><span class="t">Carte des questions</span><span class="r">' + st.done + " / " + st.total + IC.chev + "</span></summary>";
    h += '<div class="mbody">';
    F.levels.forEach(function (l) {
      var s = st.lv[l.n - 1];
      h += '<section class="mg l' + l.n + '" aria-label="Niveau ' + l.n + '"><div class="gh"><b>Niveau ' + l.n + " <span>· " + esc(l.name) + "</span></b><em>" + s.done + "/" + s.total + '</em></div><div class="tiles">';
      F.questions.forEach(function (q, i) {
        if (q.level !== l.n) return;
        var a = A[q.id], stt = a && a.done ? status(a.score) : "", isCur = !inResult && q.id === cur.id;
        var lab = "Question " + (i + 1) + (stt === "ok" ? ", juste" : stt === "part" ? ", partielle" : stt === "ko" ? ", ratée" : "");
        h += '<button class="tile ' + stt + (isCur ? " cur" : "") + '"' + (isCur ? ' aria-current="true"' : "") + ' data-go="' + i + '" aria-label="' + lab + '">' + (i + 1) + "</button>";
      });
      h += "</div></section>";
    });
    h += '<ul class="legend" aria-label="Légende"><li><span style="color:var(--ok)">' + IC.ok.replace('class="i-ok"', "") + '</span>juste</li><li><span style="color:var(--part)">' + IC.part + '</span>partielle</li><li><span style="color:var(--bad)">' + IC.ko.replace('class="i-ko"', "") + "</span>ratée</li></ul>";
    return h + "</div></details></aside>";
  }

  /* ───────── bilan ───────── */
  function resultHTML(id) {
    var F = FICHES[id], A = state.ans[id] || {}, st = ficheStats(id), p = st.sum / st.total;
    var tabInfo = TABS.filter(function (x) { return x.id === id; })[0], nextTab = TABS[tabInfo.n];
    var msg = p >= 0.9 ? "Solide. La fiche " + tabInfo.n + " est dans la poche, on peut passer à la suite." :
      p >= 0.7 ? "Bon niveau. Quelques points à reprendre avant de passer à la suite." :
      p >= 0.5 ? "La base est là, mais certains points méritent une relecture. Refais les questions ratées." :
      "On reprend la fiche " + tabInfo.n + " tranquillement, puis on refait le quiz. Les explications sont là pour ça.";
    var h = '<div class="card res" role="tabpanel" aria-labelledby="tab-' + id + '"><span class="chip lvl">Bilan · Fiche ' + tabInfo.n + '</span>';
    h += '<div class="big">' + pts(st.sum) + "<small> / " + st.total + "</small></div>";
    h += '<p class="msg">' + pct(p) + " % de réussite. " + msg + "</p>";
    h += '<div class="rl">' + F.levels.map(function (l) {
      var s = st.lv[l.n - 1], v = s.total ? s.sum / s.total : 0;
      return '<div class="row l' + l.n + '"><span class="nm"><b>Niveau ' + l.n + "</b> · " + esc(l.name) + '</span><span class="bar"><i style="width:' + pct(v) + '%"></i></span><span class="v">' + pts(s.sum) + " / " + s.total + "</span></div>";
    }).join("") + "</div>";
    var missed = F.questions.map(function (q, i) { return { q: q, i: i }; }).filter(function (x) { var a = A[x.q.id]; return !a || !a.done || a.score < 0.999; });
    h += '<div class="row-actions">' +
      (missed.length ? '<button class="btn" data-act="redo">Refaire les ' + missed.length + " ratées</button>" : "") +
      '<button class="btn ghost" data-act="reset">' + (confirmReset ? "Sûr ? Clique encore pour tout effacer" : "Tout recommencer") + "</button>" +
      (nextTab ? '<button class="btn" data-tab="' + nextTab.id + '">Fiche ' + nextTab.n + " suivante" + IC.right + "</button>" : "") + "</div>";
    if (missed.length) {
      h += '<div class="review"><h3>À revoir</h3>' + missed.map(function (x) {
        var a = A[x.q.id];
        return '<div class="rv"><span class="qq">' + (x.i + 1) + ". " + esc(x.q.q) + '</span><span class="sc">' + (a && a.done ? pts(a.score) + " pt" : "non faite") + '</span><button data-go="' + x.i + '">Revoir</button></div>';
      }).join("") + "</div>";
    }
    return h + "</div>";
  }

  /* ───────── actions ───────── */
  function refocus(sel) { var el = sel && $(sel); if (el && el.focus) el.focus({ preventScroll: true }); }
  function validate() {
    var id = state.tab, q = currentQ(id), p = prepare(q), d = draft[q.id];
    if (!canValidate(q)) return;
    var A = state.ans[id] || (state.ans[id] = {});
    var sel = q.type === "multi" ? d.slice() : q.type === "order" || q.type === "match" ? d.slice() : d;
    A[q.id] = { done: true, sel: sel, score: scoreOf(q, sel) };
    delete draft[q.id]; render();
    var fb = $(".fb"); if (fb && fb.scrollIntoView) fb.scrollIntoView({ block: "nearest", behavior: "auto" });
    refocus('[data-act="next"]');
  }
  function go(i) {
    var id = state.tab; if (window.innerWidth < 900) draft.__mapOpen = false; state.cur[id] = i; state.view[id] = "q"; render();
    var el = $(".card"); if (el && el.scrollIntoView) el.scrollIntoView({ block: "start", behavior: "auto" });
  }
  function next() {
    var id = state.tab, F = FICHES[id], i = state.cur[id] || 0;
    if (i >= F.questions.length - 1) { state.view[id] = "result"; render(); window.scrollTo(0, 0); }
    else go(i + 1);
  }
  function redo() {
    var id = state.tab, F = FICHES[id], A = state.ans[id] || {}, first = -1;
    F.questions.forEach(function (q, i) {
      var a = A[q.id];
      if (!a || !a.done || a.score < 0.999) { delete A[q.id]; if (first < 0) first = i; }
    });
    state.ans[id] = A; go(first < 0 ? 0 : first);
  }

  document.addEventListener("click", function (e) {
    var sm = e.target.closest("summary[data-act]");
    if (sm) { e.preventDefault(); draft.__mapOpen = !mapOpen(); render(); refocus("#map-sum"); return; }
    var t = e.target.closest("button"); if (!t || t.disabled) return;
    var id = state.tab, F = FICHES[id], q;
    if (t.dataset.tab) { state.tab = t.dataset.tab; confirmReset = false; render(); return; }
    if (t.dataset.act === "retry") { loads[id] = undefined; loads["p" + id] = undefined; render(); return; }
    if (!F) return;
    q = currentQ(id);
    if (t.dataset.opt !== undefined) {
      var oi = +t.dataset.opt;
      if (q.type === "single") draft[q.id] = oi;
      else { var d = draft[q.id] || []; var k = d.indexOf(oi); if (k > -1) d.splice(k, 1); else d.push(oi); draft[q.id] = d; }
      render(); refocus('[data-opt="' + oi + '"]'); return;
    }
    if (t.dataset.mv) {
      var arr = draft[q.id], pos = +t.dataset.pos, to = pos + +t.dataset.mv;
      if (arr && to >= 0 && to < arr.length) { var tmp = arr[pos]; arr[pos] = arr[to]; arr[to] = tmp; }
      render(); refocus('[data-mv="' + t.dataset.mv + '"][data-pos="' + to + '"]') || refocus('[data-pos="' + to + '"]'); return;
    }
    if (t.dataset.go !== undefined) { go(+t.dataset.go); return; }
    switch (t.dataset.act) {
      case "validate": validate(); break;
      case "next": next(); break;
      case "prev": go(Math.max(0, (state.cur[id] || 0) - 1)); break;
      case "redo": redo(); break;
      case "toggle-map": draft.__mapOpen = !draft.__mapOpen; render(); break;
      case "reset":
        if (!confirmReset) { confirmReset = true; render(); setTimeout(function () { confirmReset = false; if (state.tab === id && state.view[id] === "result") render(); }, 4000); }
        else { confirmReset = false; state.ans[id] = {}; state.cur[id] = 0; state.view[id] = "q"; draft = {}; render(); window.scrollTo(0, 0); }
        break;
    }
  });

  function warm(e) { var t = e.target.closest && e.target.closest("[data-tab]"); if (t) ensure(t.dataset.tab); }
  document.addEventListener("pointerover", warm); document.addEventListener("focusin", warm);

  document.addEventListener("change", function (e) {
    var s = e.target.closest("select[data-left]"); if (!s) return;
    var q = currentQ(state.tab), d = draft[q.id] || (draft[q.id] = q.pairs.map(function () { return -1; }));
    var li = s.dataset.left; d[+li] = +s.value; render(); refocus('select[data-left="' + li + '"]');
  });

  document.addEventListener("keydown", function (e) {
    if (e.target !== document.body || e.metaKey || e.ctrlKey || e.altKey) return;
    var id = state.tab, F = FICHES[id]; if (!F || state.view[id] === "result") return;
    var q = currentQ(id), a = (state.ans[id] || {})[q.id], done = !!(a && a.done);
    if (e.key === "Enter") { e.preventDefault(); if (done) next(); else if (canValidate(q)) validate(); return; }
    if (!done && (q.type === "single" || q.type === "multi") && /^[1-6]$/.test(e.key)) {
      var p = prepare(q), pos = +e.key - 1; if (pos >= p.perm.length) return;
      var oi = p.perm[pos];
      if (q.type === "single") draft[q.id] = oi;
      else { var d = draft[q.id] || [], k = d.indexOf(oi); if (k > -1) d.splice(k, 1); else d.push(oi); draft[q.id] = d; }
      render();
    }
  });

  /* ───────── démarrage ───────── */
  function hideBoot() {
    var b = document.getElementById("boot"); if (!b || b.classList.contains("hide")) return;
    b.classList.add("hide"); setTimeout(function () { if (b.parentNode) b.parentNode.removeChild(b); }, 500);
  }
  function start(d) {
    restore(d);
    if (!TABS.some(function (t) { return t.id === state.tab; })) state.tab = "f1";
    // on charge d'abord la fiche affichée, le reste arrive en arrière-plan
    loadFiche(state.tab).then(function () {
      render(); requestAnimationFrame(function () { requestAnimationFrame(hideBoot); });
      var idle = window.requestIdleCallback || function (f) { return setTimeout(f, 250); };
      idle(prefetchRest);
    });
    setTimeout(hideBoot, 3000);
  }
  if (hot && hot.ready) hot.ready(function (d) { start(d); });
  else start(null);
})();
