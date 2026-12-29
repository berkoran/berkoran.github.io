(function () {
  "use strict";
  var C = window.EXPERT_FORM, root = document.getElementById("expert-form");
  if (!C || !root) return;

  var DECISIONS = ["Keep", "Revise", "Drop"];
  var LAST = C.sections.length + 1;            /* step 0 = start, 1..n = sections, LAST = finish */
  var items = [];
  C.sections.forEach(function (s) { s.items.forEach(function (i) { items.push(i); }); });
  var state, KEY, SENT, sentNow = {};

  /* Once an expert's answers have been sent, the form stays closed for that ID in this browser.
     The mark is tied to the version, so new wording can be reviewed again. The "test" ID never locks. */
  function isSent() {
    if (state.id === "test") return false;
    try { return !!(sentNow[state.id] || localStorage.getItem(SENT)); } catch (e) { return !!sentNow[state.id]; }
  }
  function markSent() {
    if (state.id !== "test") {
      sentNow[state.id] = true;
      try { localStorage.setItem(SENT, new Date().toISOString()); } catch (e) { /* storage is off */ }
    }
    try { localStorage.removeItem(KEY); } catch (e) { /* storage is off */ }
  }

  function save() { if (isSent()) return; try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* storage is off */ } }
  function answer(id) { return state.answers[id] || (state.answers[id] = { decision: "", comment: "" }); }
  function isDone(i) { var a = answer(i.id); return !!a.decision && (a.decision === "Keep" || !!a.comment.trim()); }

  function el(tag, props) {
    var n = document.createElement(tag), kids = [].slice.call(arguments, 2);
    Object.keys(props || {}).forEach(function (k) { if (k in n) n[k] = props[k]; else n.setAttribute(k, props[k]); });
    kids.forEach(function (c) { if (c) n.append(c); });
    return n;
  }

  function field(label, id, value, onInput, long) {
    var input = el(long ? "textarea" : "input", long ? { id: id, maxLength: 4000, rows: 3 } : { id: id, type: "text", maxLength: 200 });
    input.value = value || "";
    input.addEventListener("input", function () { onInput(input.value); save(); });
    return el("div", { className: "eo-field" }, el("label", { htmlFor: id }, label), input);
  }

  /* Keeps a blank ("…") on the same line as the word before it */
  function glue(t) { return t.replace(/ …/g, "\u00a0…"); }

  function itemCard(item, n, total) {
    var a = answer(item.id), wantsNote = !!a.comment;
    var comment = field("", "c-" + item.id, a.comment, function (v) { a.comment = v; mark(); }, true);
    var label = comment.querySelector("label");
    var add = el("button", { type: "button", className: "eo-link" }, "Add a comment");
    add.addEventListener("click", function () { wantsNote = true; sync(); comment.querySelector("textarea").focus(); });

    function sync() {
      var needs = a.decision === "Revise" || a.decision === "Drop";
      comment.style.display = needs || (a.decision && wantsNote) ? "" : "none";
      add.style.display = a.decision === "Keep" && !wantsNote ? "" : "none";
      label.textContent = a.decision === "Revise" ? "What should change? You can suggest new wording."
        : a.decision === "Drop" ? "Why should it be dropped?" : "Comment (optional)";
    }
    function mark() { if (isDone(item)) { card.classList.remove("eo-missing"); warn.textContent = ""; } }

    var choices = el("div", { className: "eo-choices" });
    DECISIONS.forEach(function (d) {
      var r = el("input", { type: "radio", name: "d-" + item.id, value: d, checked: a.decision === d });
      r.addEventListener("change", function () { a.decision = d; sync(); save(); mark(); });
      choices.append(el("label", {}, r, d));
    });
    var warn = el("p", { className: "eo-error" });
    var card = el("fieldset", { id: "item-" + item.id, className: "eo-card" },
      el("legend", {},
        el("span", { className: "eo-count" }, n + " of " + total),
        el("span", { className: "eo-en" }, glue(item.text)),
        item.tr ? el("span", { className: "eo-tr", lang: "tr" }, glue(item.tr)) : null),
      item.note ? el("p", { className: "eo-note" }, "Aim: " + item.note) : null,
      choices, add, comment, warn);
    sync();
    if (state.checked && !isDone(item)) {
      card.classList.add("eo-missing");
      warn.textContent = a.decision ? "Please add a short reason." : "Please choose Keep, Revise or Drop.";
    }
    return card;
  }

  function startStep() {
    var box = el("div");
    C.intro.forEach(function (t) { box.append(el("p", {}, t)); });
    var about = el("details", {}, el("summary", {}, C.about.title));
    C.about.paragraphs.forEach(function (t) { about.append(el("p", {}, t)); });
    about.append(el("p", {}, "Research questions:"));
    var ol = el("ol"); C.about.questions.forEach(function (t) { ol.append(el("li", {}, t)); });
    about.append(ol);
    box.append(about);
    if (state.id === "test") box.append(loader());
    return box;
  }

  /* Test ID only: fills the form from a saved answer file, which can then be checked and sent as usual.
     The file is JSON: { "version", "label", "answers": [{ "id", "decision", "comment" }], "sections": [{ "id", "comment" }], "overall" }
     The label says whose answers these are. It is shown on every step and goes into the e-mail and its subject. */
  function readAnswers(text) {
    var d, isText = function (v, max) { return typeof v === "string" && v.length <= max; };
    try { d = JSON.parse(text); } catch (e) { d = null; }
    if (!d || typeof d !== "object" || !Array.isArray(d.answers)) throw new Error("This is not an answer file.");
    if (d.version !== C.version) throw new Error("This file is for another version of the items (" + d.version + "). The form now shows " + C.version + ".");
    if (!isText(d.label, 150) || !d.label.trim()) throw new Error("The file has no label saying whose answers these are.");
    var byId = function (list) { var m = {}; (Array.isArray(list) ? list : []).forEach(function (x) { if (x && x.id) m[x.id] = x; }); return m; };
    var given = byId(d.answers), parts = byId(d.sections);
    var got = { answers: {}, sections: {}, overall: d.overall || "", source: d.label.replace(/\s+/g, " ").trim() };
    items.forEach(function (i) {
      var a = given[i.id] || {}, note = a.comment || "";
      if (DECISIONS.indexOf(a.decision) < 0) throw new Error("Item " + i.id + " has no valid answer.");
      if (!isText(note, 4000)) throw new Error("The comment on " + i.id + " is not valid.");
      if (a.decision !== "Keep" && !note.trim()) throw new Error("Item " + i.id + " needs a short reason.");
      got.answers[i.id] = { decision: a.decision, comment: note };
    });
    Object.keys(given).forEach(function (id) { if (!got.answers[id]) throw new Error("The form has no item " + id + "."); });
    C.sections.forEach(function (s) { got.sections[s.id] = (parts[s.id] || {}).comment || ""; });
    if (!isText(got.overall, 4000) || !C.sections.every(function (s) { return isText(got.sections[s.id], 4000); })) throw new Error("A general comment in the file is not valid.");
    return got;
  }

  function loader() {
    var status = el("p", { role: "status", className: "eo-status" });
    var input = el("input", { id: "eo-file", type: "file", accept: ".json,application/json" });
    input.addEventListener("change", function () {
      var file = input.files[0];
      if (!file) return;
      file.text().then(function (t) { Object.assign(state, readAnswers(t)); go(LAST); })
        .catch(function (e) { input.value = ""; status.textContent = e.message; });
    });
    return el("div", { className: "eo-field" }, el("label", { htmlFor: "eo-file" }, "Load an answer file (test ID only)"), input,
      el("p", { className: "eo-note" }, "This replaces the answers in the form. Nothing is sent until you press Send."), status);
  }

  function sectionStep(s) {
    var box = el("div", {}, el("p", {}, s.description));
    if (s.periods) {
      var dl = el("dl", { className: "eo-periods" });
      s.periods.forEach(function (p) { dl.append(el("dt", {}, p[0]), el("dd", {}, p[1])); });
      box.append(dl);
    }
    if (s.instructions) {
      box.append(el("details", {}, el("summary", {}, "Instructions the teacher reads first"),
        el("p", {}, s.instructions.text), el("p", { lang: "tr" }, s.instructions.tr),
        el("p", { className: "eo-note" }, "If these need changes, please say so at the end of this part.")));
    }
    s.items.forEach(function (i, n) {
      if (i.group) box.append(el("h3", {}, i.group));
      box.append(itemCard(i, n + 1, s.items.length));
    });
    box.append(field("Is anything missing, repeated or out of order in this part? (optional)", "s-" + s.id,
      state.sections[s.id], function (v) { state.sections[s.id] = v; }, true));
    return box;
  }

  function missingList() {
    var ul = el("ul", { className: "eo-todo" });
    C.sections.forEach(function (s, n) {
      var left = s.items.filter(function (i) { return !isDone(i); }).length;
      if (!left) return;
      var b = el("button", { type: "button", className: "eo-link" }, s.title);
      b.addEventListener("click", function () { state.checked = true; go(n + 1, true); });
      ul.append(el("li", {}, b, " (" + left + (left === 1 ? " item" : " items") + " left)"));
    });
    return ul.children.length ? ul : null;
  }

  function finishStep() {
    var box = el("div"), todo = missingList();
    if (todo) box.append(el("p", {}, "Some items still need an answer or a short reason:"), todo);
    box.append(field("Do the frames and the interview together answer the research questions? Any other comments? (optional)", "eo-overall",
      state.overall, function (v) { state.overall = v; }, true));
    var status = el("p", { role: "status", className: "eo-status" });
    var send = el("button", { type: "button", className: "eo-main" }, "Send my opinion");
    var copy = el("button", { type: "button" }, "Download a copy");
    copy.addEventListener("click", function () { download(payload()); });
    send.addEventListener("click", function () {
      if (missingList()) { status.textContent = "Please finish the items listed above first."; return; }
      status.textContent = "";
      confirmSend(status);
    });
    box.append(
      el("p", { className: "eo-note" }, "Your answers will be used to improve these instruments. The paper will only say that experts reviewed them and what changed. It will not include your name or your comments."),
      el("p", { className: "eo-note" }, "Your answers are e-mailed to Berk Oran through Web3Forms, the same service as the contact page."),
      el("div", { className: "eo-actions" }, send, copy), status);
    return box;
  }

  /* The last chance to go back. The box stays open while sending, so nothing can change meanwhile. */
  function confirmSend(status) {
    var yes = el("button", { type: "button", className: "eo-main" }, "Send now");
    var no = el("button", { type: "button" }, "Go back");
    var note = el("p", { role: "status" }), sending = false;
    var box = el("dialog", { className: "eo-login" }, el("h2", { id: "eo-confirm-title" }, "Send your answers?"),
      el("p", {}, "After you send them, you can't open or change your answers again."), note,
      el("div", { className: "eo-actions" }, yes, no));
    box.setAttribute("aria-labelledby", "eo-confirm-title");
    /* Browsers let a second Escape close any box, so open it again while a send is under way */
    box.addEventListener("cancel", function (e) { if (sending) e.preventDefault(); });
    box.addEventListener("close", function () { if (sending) box.showModal(); else box.remove(); });
    no.addEventListener("click", function () { box.close(); });
    yes.addEventListener("click", function () {
      if (isSent()) { box.close(); sentScreen(); return; }
      sending = yes.disabled = no.disabled = true; note.textContent = "Sending…";
      var p = payload();
      send(p).then(function () { sending = false; markSent(); box.close(); sentScreen(p); }, function () {
        sending = false;
        box.close();
        status.textContent = "Your answers could not be sent, but they are still saved here. Try again, or download a copy and e-mail it to " + C.contactEmail + ".";
      });
    });
    document.body.append(box); box.showModal();
  }

  function send(p) {
    return fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify({ access_key: C.accessKey, from_name: "berkoran.com expert panel", subject: "Expert panel: answers from " + p.reviewer, message: emailText(p) })
    })
      .then(function (r) { return r.json(); })
      .then(function (r) { if (!r.success) throw new Error(); });
  }

  /* p is there only right after sending, so a copy can be saved once */
  function sentScreen(p) {
    var heading = el("h2", { tabIndex: -1 }, "Thank you"), actions = el("div", { className: "eo-actions" });
    if (p) {
      var copy = el("button", { type: "button" }, "Download a copy");
      copy.addEventListener("click", function () { download(p); });
      actions.append(copy);
    }
    if (state.id === "test") {
      var again = el("button", { type: "button" }, "Start again (test ID only)");
      again.addEventListener("click", function () { begin("test"); });
      actions.append(again);
    }
    root.replaceChildren(heading,
      el("p", {}, "Your answers have been sent to Berk Oran, and the form is now closed."),
      el("p", {}, (p ? "If you want a copy for yourself, download it before you leave this page. " : "") +
        "If you need to correct something, please write to " + C.contactEmail + "."), actions);
    heading.focus({ preventScroll: true }); window.scrollTo(0, 0);
  }

  function payload() {
    return {
      version: C.version, submittedAt: new Date().toISOString(),
      reviewer: state.id + (state.source ? " (" + state.source + ")" : ""),
      answers: items.map(function (i) { var a = answer(i.id); return { id: i.id, text: i.text, tr: i.tr || "", decision: a.decision, comment: a.comment.trim() }; }),
      sections: C.sections.map(function (s) { return { id: s.id, title: s.title, comment: (state.sections[s.id] || "").trim() }; }),
      overall: state.overall.trim()
    };
  }

  /* One tab-separated line per item, so the e-mail can be pasted into a spreadsheet */
  function emailText(p) {
    var flat = function (v) { return v.replace(/\s+/g, " "); };
    var lines = ["Expert: " + p.reviewer, "Instrument version: " + p.version, ""];
    p.answers.forEach(function (a) { lines.push([a.id, a.decision, flat(a.comment) || "-", a.text].join("\t")); });
    lines.push("");
    p.sections.forEach(function (s) { lines.push([s.id, "Section comment", flat(s.comment) || "-", s.title].join("\t")); });
    lines.push(["ALL", "Overall comment", flat(p.overall) || "-"].join("\t"));
    return lines.join("\n");
  }

  function download(p) {
    var q = function (v) {
      v = String(v == null ? "" : v);
      if (/^[=+\-@\t\r]/.test(v)) v = "'" + v;
      return '"' + v.replace(/"/g, '""') + '"';
    };
    var lead = [p.submittedAt, p.version, p.reviewer];
    var rows = [["submitted_at", "version", "expert", "item", "text", "text_tr", "decision", "comment"]];
    p.answers.forEach(function (a) { rows.push(lead.concat([a.id, a.text, a.tr, a.decision, a.comment])); });
    p.sections.forEach(function (s) { rows.push(lead.concat([s.id, s.title, "", "Section comment", s.comment])); });
    rows.push(lead.concat(["ALL", "Overall", "", "Overall comment", p.overall]));
    var csv = "\ufeff" + rows.map(function (r) { return r.map(q).join(","); }).join("\r\n");
    var url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
    var link = el("a", { href: url, download: "expert-panel-" + state.id + ".csv" });
    document.body.append(link); link.click(); link.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 10000);
  }

  function go(step, toMissing) {
    if (isSent()) { sentScreen(); return; }
    state.step = step; save();
    var s = C.sections[step - 1];
    var title = step === 0 ? "Before you start" : step === LAST ? "Finish and send" : s.title;
    var bar = el("progress", { max: LAST + 1, value: step + 1 });
    bar.setAttribute("aria-label", "Progress");
    var heading = el("h2", { tabIndex: -1 }, title);
    var nav = el("div", { className: "eo-actions eo-nav" });
    if (step > 0) { var back = el("button", { type: "button" }, "Back"); back.addEventListener("click", function () { go(step - 1); }); nav.append(back); }
    if (step < LAST) { var next = el("button", { type: "button", className: "eo-main" }, step === 0 ? "Start" : "Next"); next.addEventListener("click", function () { go(step + 1); }); nav.append(next); }
    root.replaceChildren(
      el("p", { className: "eo-step" }, "Step " + (step + 1) + " of " + (LAST + 1)), bar, heading,
      state.source ? el("p", { className: "eo-note" }, "Loaded from a file: " + state.source) : "",
      step === 0 ? startStep() : step === LAST ? finishStep() : sectionStep(s), nav);
    var target = toMissing && root.querySelector(".eo-missing");
    if (target) target.scrollIntoView({ block: "center" });
    else if (go.ready) { heading.focus({ preventScroll: true }); window.scrollTo(0, 0); }
    go.ready = true;
  }

  function begin(id) {
    KEY = "expert-opinion:" + C.version + ":" + id;
    SENT = "expert-opinion:sent:" + C.version + ":" + id;
    state = { id: id, step: 0, checked: false, answers: {}, sections: {}, overall: "" };
    try {
      var saved = JSON.parse(localStorage.getItem(KEY));
      if (saved && saved.answers && saved.sections) state = Object.assign(state, saved, { id: id });
    } catch (e) { /* no saved draft */ }
    go(Math.min(Math.max(state.step | 0, 0), LAST));
  }

  function locked() {
    var b = el("button", { type: "button", className: "eo-main" }, "Log in");
    b.addEventListener("click", function () { ExpertLogin.open("en", begin); });
    root.replaceChildren(el("p", {}, "Please log in with the ID and password you were sent."), el("div", { className: "eo-actions" }, b));
    ExpertLogin.open("en", begin);
  }

  /* Close the form too if it was sent from another tab, or if the browser brings back an old page */
  function recheck() {
    if (!state || !root.querySelector(".eo-step") || !isSent()) return;
    var box = document.querySelector("dialog.eo-login[open]");
    if (box) box.close();
    sentScreen();
  }
  window.addEventListener("storage", recheck);
  window.addEventListener("pageshow", recheck);

  root.textContent = "Loading…";
  ExpertLogin.fromLink().catch(function () { return null; }).then(function (id) {
    id = id || ExpertLogin.current();
    if (id) begin(id); else locked();
  });
})();
