(function () {
  "use strict";

  var FICHES = window.FICHES || {};
  var TABS = [
    { id: "f1", n: 1, title: "Hiérarchie des normes", sub: "Sources et articulation" },
    { id: "f2", n: 2, title: "Recrutement", sub: "Statut, contrats, coût",
      topics: ["Contrat de travail et subordination", "CDI et période d’essai", "CDD : motifs, durée, carence", "Requalification", "Intérim", "Apprentissage", "Coût CDD vs intérim", "Offre et promesse d’embauche"] },
    { id: "f3", n: 3, title: "Durée du travail", sub: "Temps, repos, planning",
      topics: ["Temps de travail effectif", "35 h et heures supplémentaires", "Contingent", "Durées maximales", "Repos quotidien et hebdomadaire", "Nuit et dimanche", "Temps partiel", "Forfaits et preuve"] },
    { id: "f4", n: 4, title: "Pouvoir disciplinaire", sub: "Sanctions et procédure",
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
  function pct(x) { return Math.round(x * 100); }
  function pts(x) { return (Math.round(x * 10) / 10).toString().replace(".", ","); }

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
    var main = $("#main");
    var F = FICHES[state.tab];
    if (!F) main.innerHTML = soonHTML(state.tab);
    else main.innerHTML = '<div class="layout">' + sideHTML(state.tab) + '<div class="stage">' +
      (state.view[state.tab] === "result" ? resultHTML(state.tab) : quizHTML(state.tab)) + "</div></div>";
    var sum = 0, tot = 0, done = 0;
    Object.keys(FICHES).forEach(function (k) { var x = ficheStats(k); sum += x.sum; tot += x.total; done += x.done; });
    $("#total").innerHTML = "<strong>" + pts(sum) + "</strong><span>" + (sum < 2 ? "point" : "points") + " sur " + tot + " · " + done + " questions faites</span>";
    save();
  }

  function renderTabs() {
    $("#tabs").innerHTML = TABS.map(function (t) {
      var st = ficheStats(t.id), sel = state.tab === t.id;
      var tail = FICHES[t.id] ? (st && st.done ? '<span class="pct">' + pct(st.done / st.total) + " %</span>" : "") : "<small>bientôt</small>";
      return '<button class="tab" role="tab" id="tab-' + t.id + '" aria-selected="' + sel + '" data-tab="' + t.id + '">' +
        '<span class="n">' + t.n + "</span><b>" + esc(t.title) + "</b>" + tail + "</button>";
    }).join("");
  }

  function soonHTML(id) {
    var t = TABS.filter(function (x) { return x.id === id; })[0];
    return '<section class="card soon-card" role="tabpanel" aria-labelledby="tab-' + id + '">' +
      '<span class="chip">Pas encore ouverte</span><h2 style="margin-top:12px">Fiche ' + t.n + " · " + esc(t.title) + "</h2>" +
      "<p>On avance fiche par fiche : celle-ci s’ouvre quand tu as fini la fiche 1 et que tu me dis go. Elle reprendra le même principe, du plus simple au plus dur, avec une explication après chaque réponse.</p>" +
      '<ul class="topics">' + t.topics.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul></section>";
  }

  /* ───────── écran de question ───────── */
  function currentQ(id) {
    var F = FICHES[id], i = state.cur[id] || 0;
    if (i < 0) i = 0; if (i >= F.questions.length) i = F.questions.length - 1;
    state.cur[id] = i; return F.questions[i];
  }

  function quizHTML(id) {
    var F = FICHES[id], A = state.ans[id] || (state.ans[id] = {});
    var q = currentQ(id), idx = state.cur[id], a = A[q.id], done = !!(a && a.done);
    var st = ficheStats(id);
    var h = '<section role="tabpanel" aria-labelledby="tab-' + id + '">';

    h += '<article class="card l' + q.level + '">';
    h += '<div class="qhead"><span class="chip lvl">Niveau ' + q.level + " · " + esc(F.levels[q.level - 1].name) + '</span><span class="chip">' + typeLabel(q) + '</span><span class="qcount">Question ' + (idx + 1) + " / " + F.questions.length + "</span></div>";
    h += '<h2 class="qtext" id="qtext">' + esc(q.q) + "</h2>";
    h += '<div class="qlist" role="' + (q.type === "single" ? "radiogroup" : "group") + '" aria-labelledby="qtext">' + answerHTML(q, a, done) + "</div>";
    if (done) h += feedbackHTML(q, a);
    h += actionsHTML(q, id, idx, done);
    h += "</article>";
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
          else if (isRight && !on) { cls += " missed"; tag = q.type === "multi" ? "À cocher : tu l’as oubliée" : "C’était celle-ci"; }
          else if (!isRight && on) { cls += " wrong"; tag = q.type === "multi" ? "À ne pas cocher" : "Ton choix"; if (q.why && q.why[oi]) extra = '<span class="why">' + esc(q.why[oi]) + "</span>"; }
        } else if (on) cls += " sel";
        h += '<button class="' + cls + '" data-opt="' + oi + '" role="' + (q.type === "single" ? "radio" : "checkbox") + '" aria-checked="' + on + '"' + (done ? " disabled" : "") + ">" +
          '<span class="lt">' + (q.fixed ? (oi === 0 ? "V" : "F") : LETTERS[pos]) + '</span><span class="tx">' + esc(q.opts[oi]) + (tag ? '<span class="tag">' + tag + "</span>" : "") + extra + "</span></button>";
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
    var h = '<div class="fb ' + s + '" aria-live="polite"><div class="vd"><b>' + head + "</b><span>" + pts(a.score) + " point sur 1</span></div>";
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
    h += '<button class="btn ghost" data-act="prev"' + (idx === 0 ? " disabled" : "") + ">← Précédente</button>";
    if (!done) {
      var hint = q.type === "multi" ? "Coche toutes les bonnes réponses, puis valide." : q.type === "order" ? "Utilise ▲ ▼ pour déplacer, puis valide." : q.type === "match" ? "Choisis une réponse pour chaque ligne." : "";
      h += '<span class="hint">' + hint + '</span><button class="btn" data-act="validate"' + (canValidate(q) ? "" : " disabled") + ">Valider</button>";
    } else {
      h += '<span class="hint"></span><button class="btn" data-act="next">' + (last ? "Voir mon bilan" : "Question suivante →") + "</button>";
    }
    return h + "</div>";
  }

  function sideHTML(id) {
    var F = FICHES[id], A = state.ans[id] || {}, st = ficheStats(id), cur = currentQ(id);
    var inResult = state.view[id] === "result";
    var tabInfo = TABS.filter(function (x) { return x.id === id; })[0];
    var open = !!draft.__mapOpen;
    var h = '<aside class="side' + (open ? " open" : "") + '" aria-label="Progression et plan des questions">';
    h += '<div class="sh"><div class="ring" style="--p:' + pct(st.done / st.total) + '"><span>' + pct(st.done / st.total) + '%</span></div>' +
      '<div class="tt"><b>Fiche ' + tabInfo.n + " · " + esc(tabInfo.title) + "</b><small>" + st.done + " / " + st.total + " faites · " + pts(st.sum) + " pt</small></div>" +
      '<button class="tog" data-act="toggle-map" aria-expanded="' + open + '">Plan ' + (open ? "▴" : "▾") + "</button></div>";
    h += '<div class="sbody">';
    F.levels.forEach(function (l) {
      var s = st.lv[l.n - 1];
      h += '<div class="sg l' + l.n + '"><div class="gh"><b>Niveau ' + l.n + "</b><span>" + esc(l.name) + "</span><em>" + s.done + "/" + s.total + '</em></div>' +
        '<div class="gb"><i style="width:' + (s.total ? pct(s.done / s.total) : 0) + '%"></i></div><div class="dots">';
      F.questions.forEach(function (q, i) {
        if (q.level !== l.n) return;
        var a = A[q.id], c = "dot" + (a && a.done ? " " + status(a.score) : "") + (!inResult && q.id === cur.id ? " cur" : "");
        h += '<button class="' + c + '" data-go="' + i + '" aria-label="Question ' + (i + 1) + '">' + (i + 1) + "</button>";
      });
      h += "</div></div>";
    });
    h += '<div class="legend"><span><i style="border-color:var(--good);background:var(--good-soft)"></i>juste</span><span><i style="border-color:var(--warn);background:var(--warn-soft)"></i>partielle</span><span><i style="border-color:var(--bad);background:var(--bad-soft)"></i>ratée</span></div>';
    return h + "</div></aside>";
  }

  /* ───────── bilan ───────── */
  function resultHTML(id) {
    var F = FICHES[id], A = state.ans[id] || {}, st = ficheStats(id), p = st.sum / st.total;
    var tabInfo = TABS.filter(function (x) { return x.id === id; })[0], nextTab = TABS[tabInfo.n];
    var msg = p >= 0.9 ? "Solide. La fiche " + tabInfo.n + " est dans la poche, on peut passer à la suite." :
      p >= 0.7 ? "Bon niveau. Quelques points à reprendre avant de passer à la suite." :
      p >= 0.5 ? "La base est là, mais certains points méritent une relecture. Refais les questions ratées." :
      "On reprend la fiche " + tabInfo.n + " tranquillement, puis on refait le quiz. Les explications sont là pour ça.";
    var h = '<section role="tabpanel" aria-labelledby="tab-' + id + '"><article class="card res"><span class="chip">Bilan · Fiche ' + tabInfo.n + '</span>';
    h += '<div class="big" style="margin-top:12px">' + pts(st.sum) + "<small> / " + st.total + "</small></div>";
    h += '<p class="msg">' + pct(p) + " % de réussite. " + msg + "</p>";
    h += '<div class="rl">' + F.levels.map(function (l) {
      var s = st.lv[l.n - 1], v = s.total ? s.sum / s.total : 0;
      return '<div class="row l' + l.n + '"><span>Niveau ' + l.n + " · " + esc(l.name) + '</span><span class="bar"><i style="width:' + pct(v) + '%"></i></span><span class="v">' + pts(s.sum) + " / " + s.total + "</span></div>";
    }).join("") + "</div>";
    var missed = F.questions.map(function (q, i) { return { q: q, i: i }; }).filter(function (x) { var a = A[x.q.id]; return !a || !a.done || a.score < 0.999; });
    h += '<div class="row-actions">' +
      (missed.length ? '<button class="btn" data-act="redo">Refaire les ' + missed.length + " ratées</button>" : "") +
      '<button class="btn ghost" data-act="reset">' + (confirmReset ? "Sûr ? Clique encore pour tout effacer" : "Tout recommencer") + "</button>" +
      (nextTab ? (FICHES[nextTab.id] ? '<button class="btn" data-tab="' + nextTab.id + '">Fiche ' + nextTab.n + " suivante →</button>" : '<button class="btn ghost" disabled>Fiche ' + nextTab.n + " · bientôt</button>") : "") + "</div>";
    if (missed.length) {
      h += '<div class="review"><h3>À revoir</h3>' + missed.map(function (x) {
        var a = A[x.q.id];
        return '<div class="rv"><span class="qq">' + (x.i + 1) + ". " + esc(x.q.q) + '</span><span class="sc">' + (a && a.done ? pts(a.score) + " pt" : "non faite") + '</span><button data-go="' + x.i + '">Revoir</button></div>';
      }).join("") + "</div>";
    }
    return h + "</article></section>";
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
    var id = state.tab; draft.__mapOpen = false; state.cur[id] = i; state.view[id] = "q"; render();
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
    var t = e.target.closest("button"); if (!t || t.disabled) return;
    var id = state.tab, F = FICHES[id], q;
    if (t.dataset.tab) { state.tab = t.dataset.tab; confirmReset = false; render(); return; }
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
  function start(d) { restore(d); render(); }
  if (hot && hot.ready) hot.ready(function (d) { start(d); });
  else start(null);
})();
