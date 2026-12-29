(function () {
  "use strict";
  var C = window.EXPERT_REVIEW, root = document.getElementById("expert-review");
  if (!C || !root) return;

  var DECISIONS = ["Keep", "Revise", "Drop"];
  var items = [];
  C.sections.forEach(function (s) { s.items.forEach(function (i) { items.push(i); }); });

  var linkCode = (new URLSearchParams(location.search).get("reviewer") || "").slice(0, 40);
  var KEY = "expert-review:" + C.version + ":" + linkCode;
  var state = { code: linkCode, role: "", years: "", consent: false, answers: {}, sections: {}, overall: "" };
  try {
    var saved = JSON.parse(localStorage.getItem(KEY));
    if (saved && saved.answers && saved.sections) state = Object.assign(state, saved);
  } catch (e) { /* no saved draft */ }
  if (linkCode) state.code = linkCode;

  function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* storage is off */ } }
  function answer(id) { return state.answers[id] || (state.answers[id] = { decision: "", comment: "" }); }

  function el(tag, props) {
    var n = document.createElement(tag), kids = [].slice.call(arguments, 2);
    Object.keys(props || {}).forEach(function (k) {
      if (k in n) n[k] = props[k]; else n.setAttribute(k, props[k]);
    });
    kids.forEach(function (c) { if (c) n.append(c); });
    return n;
  }

  function field(label, id, value, onInput, long) {
    var input = el(long ? "textarea" : "input", long ? { id: id, maxLength: 4000 } : { id: id, type: "text", maxLength: 200 });
    input.value = value || "";
    input.addEventListener("input", function () { onInput(input.value); save(); });
    return el("label", { className: "er-field", htmlFor: id }, el("span", {}, label), input);
  }

  function itemBlock(item) {
    var a = answer(item.id);
    var commentLabel = el("span", {}, "");
    var comment = field("", "c-" + item.id, a.comment, function (v) { a.comment = v; clearError(box); }, true);
    comment.replaceChild(commentLabel, comment.firstChild);

    function sync() {
      comment.hidden = !a.decision;
      comment.style.display = a.decision ? "" : "none";
      commentLabel.textContent = a.decision === "Revise" ? "What should change? You can suggest new wording."
        : a.decision === "Drop" ? "Why drop it?" : "Comment (optional)";
    }
    var choices = el("div", { className: "er-choices" });
    DECISIONS.forEach(function (d) {
      var r = el("input", { type: "radio", name: "d-" + item.id, value: d, checked: a.decision === d });
      r.addEventListener("change", function () { a.decision = d; sync(); save(); progress(); clearError(box); });
      choices.append(el("label", {}, r, d));
    });
    var box = el("fieldset", { id: "item-" + item.id },
      el("legend", {}, el("b", {}, item.id), " " + item.text, item.tr ? el("span", { className: "er-tr", lang: "tr" }, item.tr) : null),
      item.note ? el("p", { className: "er-note" }, "Aim: " + item.note) : null,
      choices, comment);
    sync();
    return box;
  }

  function showError(box, text) {
    clearError(box);
    box.append(el("p", { className: "er-error", role: "alert" }, text));
  }
  function clearError(box) { var e = box.querySelector(":scope > .er-error"); if (e) e.remove(); }

  var bar = el("p", { className: "er-progress" });
  function progress() {
    var n = items.filter(function (i) { return answer(i.id).decision; }).length;
    bar.textContent = n + " of " + items.length + " items reviewed.";
  }

  function payload() {
    return {
      version: C.version, submittedAt: new Date().toISOString(),
      reviewer: state.code.trim(), role: state.role.trim(), years: state.years.trim(), consent: state.consent,
      answers: items.map(function (i) {
        var a = answer(i.id);
        return { id: i.id, text: i.text, tr: i.tr || "", decision: a.decision, comment: a.comment.trim() };
      }),
      sections: C.sections.map(function (s) { return { id: s.id, title: s.title, comment: (state.sections[s.id] || "").trim() }; }),
      overall: state.overall.trim()
    };
  }

  function validate() {
    var first = null;
    function bad(box, text) { showError(box, text); first = first || box; }
    root.querySelectorAll(".er-error").forEach(function (e) { e.remove(); });
    if (!state.code.trim()) bad(who, "Please enter the reviewer code from your invitation.");
    items.forEach(function (i) {
      var a = answer(i.id), box = document.getElementById("item-" + i.id);
      if (!a.decision) bad(box, "Please choose keep, revise or drop.");
      else if (a.decision !== "Keep" && !a.comment.trim()) bad(box, "Please add a short reason.");
    });
    if (!state.consent) bad(consentBox, "Please tick the box if you agree. Without it, your review can't be used.");
    if (first) {
      first.scrollIntoView({ block: "center" });
      var f = first.querySelector("textarea:not([hidden]), input"); if (f) f.focus({ preventScroll: true });
    }
    return !first;
  }

  function download() {
    var p = payload(), q = function (v) {
      v = String(v == null ? "" : v);
      if (/^[=+\-@\t\r]/.test(v)) v = "'" + v;
      return '"' + v.replace(/"/g, '""') + '"';
    };
    var lead = [p.submittedAt, p.version, p.reviewer, p.role, p.years];
    var rows = [["submitted_at", "version", "reviewer", "role", "years", "item", "text", "text_tr", "decision", "comment"]];
    p.answers.forEach(function (a) { rows.push(lead.concat([a.id, a.text, a.tr, a.decision, a.comment])); });
    p.sections.forEach(function (s) { rows.push(lead.concat([s.id, s.title, "", "Section comment", s.comment])); });
    rows.push(lead.concat(["ALL", "Overall", "", "Overall comment", p.overall]));
    var csv = "\ufeff" + rows.map(function (r) { return r.map(q).join(","); }).join("\r\n");
    var url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
    var link = el("a", { href: url, download: "expert-review-" + (p.reviewer.replace(/[^\w-]/g, "") || "reviewer") + ".csv" });
    document.body.append(link); link.click(); link.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 10000);
  }

  /* The review as e-mail text: one tab-separated line per item, so it can be pasted into a spreadsheet */
  function emailText(p) {
    var flat = function (v) { return v.replace(/\s+/g, " "); };
    var lines = ["Reviewer: " + p.reviewer, "Field and position: " + (p.role || "-"), "Years of experience: " + (p.years || "-"),
      "Instrument version: " + p.version, "Agreed to the use of comments: yes", ""];
    p.answers.forEach(function (a) { lines.push([a.id, a.decision, flat(a.comment) || "-", a.text].join("\t")); });
    lines.push("");
    p.sections.forEach(function (s) { lines.push([s.id, "Section comment", flat(s.comment) || "-"].join("\t")); });
    lines.push(["ALL", "Overall comment", flat(p.overall) || "-"].join("\t"));
    return lines.join("\n");
  }

  var status = el("p", { role: "status" });
  var main = el("button", { type: "button", className: "er-main" }, "Send review");
  var copy = el("button", { type: "button" }, "Download a copy");
  copy.addEventListener("click", download);

  main.addEventListener("click", function () {
    status.textContent = "";
    if (!validate()) { status.textContent = "Some items still need an answer. They are marked above."; return; }
    var p = payload();
    main.disabled = true; status.textContent = "Sending…";
    fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify({ access_key: C.accessKey, from_name: "berkoran.com expert review", subject: "Expert review from " + p.reviewer, message: emailText(p) })
    })
      .then(function (r) { return r.json(); })
      .then(function (r) {
        if (!r.success) throw new Error();
        status.textContent = "Your review was sent. Thank you. If you change something, you can send it again and the latest version will be used.";
      })
      .catch(function () {
        status.textContent = "Your review could not be sent. Your answers are still here. Try again, or download a copy and e-mail it to " + C.contactEmail + ".";
      })
      .then(function () { main.disabled = false; });
  });

  /* Build the page */
  root.textContent = "";
  C.intro.forEach(function (t) { root.append(el("p", {}, t)); });

  var about = el("details", {}, el("summary", {}, C.about.title));
  C.about.paragraphs.forEach(function (t) { about.append(el("p", {}, t)); });
  about.append(el("p", {}, "Research questions:"));
  var ol = el("ol"); C.about.questions.forEach(function (t) { ol.append(el("li", {}, t)); });
  about.append(ol); root.append(about);

  var who = el("div", {},
    field("Reviewer code (from your invitation)", "er-code", state.code, function (v) { state.code = v; clearError(who); }),
    field("Your field and position (optional)", "er-role", state.role, function (v) { state.role = v; }),
    field("Years of experience in the field (optional)", "er-years", state.years, function (v) { state.years = v; }));
  root.append(el("h2", {}, "About you"), who);

  C.sections.forEach(function (s) {
    root.append(el("h2", {}, s.title), el("p", {}, s.description));
    s.items.forEach(function (i) {
      if (i.group) root.append(el("h3", {}, i.group));
      root.append(itemBlock(i));
    });
    root.append(field("Is anything missing, repeated or out of order in this part? (optional)", "s-" + s.id,
      state.sections[s.id], function (v) { state.sections[s.id] = v; }, true));
  });

  root.append(el("h2", {}, "Overall"),
    field("Do the frames and the interview together answer the research questions? Any other comments? (optional)", "er-overall", state.overall, function (v) { state.overall = v; }, true));

  var consent = el("input", { type: "checkbox", checked: state.consent });
  consent.addEventListener("change", function () { state.consent = consent.checked; save(); clearError(consentBox); });
  var consentBox = el("div", {}, el("label", { className: "er-check" }, consent,
    el("span", {}, "I agree that my comments may be used to revise these instruments and may be described in the paper without my name.")));
  root.append(bar, consentBox, el("p", { className: "er-note" }, "Your review is e-mailed to Berk Oran through Web3Forms, the same service as the contact page."), el("div", { className: "er-actions" }, main, copy), status);
  progress();
})();
