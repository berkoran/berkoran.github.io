(function () {
  "use strict";
  var C = window.EXPERT_FORM, root = document.getElementById("expert-form");
  if (!C || !root) return;

  var DECISIONS = ["Keep", "Revise", "Drop"];
  var LAST = C.sections.length + 1;            /* step 0 = start, 1..n = sections, LAST = finish */
  var items = [];
  C.sections.forEach(function (s) { s.items.forEach(function (i) { items.push(i); }); });
  var state, KEY;

  function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* storage is off */ } }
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
    box.append(about,
      field("Your field and position (optional)", "eo-role", state.role, function (v) { state.role = v; }),
      field("Years of experience in the field (optional)", "eo-years", state.years, function (v) { state.years = v; }));
    return box;
  }

  function sectionStep(s) {
    var box = el("div", {}, el("p", {}, s.description));
    if (s.periods) {
      var dl = el("dl", { className: "eo-periods" });
      s.periods.forEach(function (p) { dl.append(el("dt", {}, p[0]), el("dd", {}, p[1])); });
      box.append(dl);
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
    var consent = el("input", { type: "checkbox", checked: state.consent });
    consent.addEventListener("change", function () { state.consent = consent.checked; save(); });
    var status = el("p", { role: "status", className: "eo-status" });
    var send = el("button", { type: "button", className: "eo-main" }, "Send my opinion");
    var copy = el("button", { type: "button" }, "Download a copy");
    copy.addEventListener("click", download);
    send.addEventListener("click", function () {
      if (missingList()) { status.textContent = "Please finish the items listed above first."; return; }
      if (!state.consent) { status.textContent = "Please tick the box if you agree. Without it, your opinion can't be used."; consent.focus(); return; }
      submit(send, status);
    });
    box.append(el("label", { className: "eo-check" }, consent,
      el("span", {}, "I agree that my comments may be used to revise these instruments and may be described in the paper without my name.")),
      el("p", { className: "eo-note" }, "Your answers are e-mailed to Berk Oran through Web3Forms, the same service as the contact page."),
      el("div", { className: "eo-actions" }, send, copy), status);
    return box;
  }

  function submit(button, status) {
    var p = payload();
    button.disabled = true; status.textContent = "Sending…";
    fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify({ access_key: C.accessKey, from_name: "berkoran.com expert panel", subject: "Expert panel: answers from " + p.reviewer, message: emailText(p) })
    })
      .then(function (r) { return r.json(); })
      .then(function (r) {
        if (!r.success) throw new Error();
        status.textContent = "Your answers were sent. Thank you! If you change something, you can send them again and the latest version will be used.";
      })
      .catch(function () {
        status.textContent = "Your answers could not be sent, but they are still saved here. Try again, or download a copy and e-mail it to " + C.contactEmail + ".";
      })
      .then(function () { button.disabled = false; });
  }

  function payload() {
    return {
      version: C.version, submittedAt: new Date().toISOString(),
      reviewer: state.id, role: state.role.trim(), years: state.years.trim(),
      answers: items.map(function (i) { var a = answer(i.id); return { id: i.id, text: i.text, tr: i.tr || "", decision: a.decision, comment: a.comment.trim() }; }),
      sections: C.sections.map(function (s) { return { id: s.id, title: s.title, comment: (state.sections[s.id] || "").trim() }; }),
      overall: state.overall.trim()
    };
  }

  /* One tab-separated line per item, so the e-mail can be pasted into a spreadsheet */
  function emailText(p) {
    var flat = function (v) { return v.replace(/\s+/g, " "); };
    var lines = ["Expert: " + p.reviewer, "Field and position: " + (p.role || "-"), "Years of experience: " + (p.years || "-"),
      "Instrument version: " + p.version, "Agreed to the use of comments: yes", ""];
    p.answers.forEach(function (a) { lines.push([a.id, a.decision, flat(a.comment) || "-", a.text].join("\t")); });
    lines.push("");
    p.sections.forEach(function (s) { lines.push([s.id, "Section comment", flat(s.comment) || "-", s.title].join("\t")); });
    lines.push(["ALL", "Overall comment", flat(p.overall) || "-"].join("\t"));
    return lines.join("\n");
  }

  function download() {
    var p = payload(), q = function (v) {
      v = String(v == null ? "" : v);
      if (/^[=+\-@\t\r]/.test(v)) v = "'" + v;
      return '"' + v.replace(/"/g, '""') + '"';
    };
    var lead = [p.submittedAt, p.version, p.reviewer, p.role, p.years];
    var rows = [["submitted_at", "version", "expert", "role", "years", "item", "text", "text_tr", "decision", "comment"]];
    p.answers.forEach(function (a) { rows.push(lead.concat([a.id, a.text, a.tr, a.decision, a.comment])); });
    p.sections.forEach(function (s) { rows.push(lead.concat([s.id, s.title, "", "Section comment", s.comment])); });
    rows.push(lead.concat(["ALL", "Overall", "", "Overall comment", p.overall]));
    var csv = "\ufeff" + rows.map(function (r) { return r.map(q).join(","); }).join("\r\n");
    var url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
    var link = el("a", { href: url, download: "expert-panel-" + p.reviewer + ".csv" });
    document.body.append(link); link.click(); link.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 10000);
  }

  function go(step, toMissing) {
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
      step === 0 ? startStep() : step === LAST ? finishStep() : sectionStep(s), nav);
    var target = toMissing && root.querySelector(".eo-missing");
    if (target) target.scrollIntoView({ block: "center" });
    else if (go.ready) { heading.focus({ preventScroll: true }); window.scrollTo(0, 0); }
    go.ready = true;
  }

  function begin(id) {
    KEY = "expert-opinion:" + C.version + ":" + id;
    state = { id: id, step: 0, role: "", years: "", consent: false, checked: false, answers: {}, sections: {}, overall: "" };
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

  root.textContent = "Loading…";
  ExpertLogin.fromLink().catch(function () { return null; }).then(function (id) {
    id = id || ExpertLogin.current();
    if (id) begin(id); else locked();
  });
})();
