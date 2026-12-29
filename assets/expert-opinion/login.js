/* Login for invited experts.
   Only a salted hash of each password is stored here, never the password itself.
   This is a light gate, not strong security: the site is public, so its files can be read without logging in.
   Never put participant data or anything confidential behind it. */
window.ExpertLogin = (function () {
  "use strict";
  var ITERATIONS = 600000;
  var LOGINS = {
    "expert1": { salt: "b83d8192e189922addcf41d184004096", hash: "6ce354e7c80ea300dbf02f4bc7bbf5f0ca6ea892886a846a9f67bcc07fff8fa8" },
    "expert2": { salt: "18c26d503bf62c7e02fe5abcf131f283", hash: "8da505dfea29c346ce57f130f1a5263db6f0924ed68a5fd8ed45333a2f7fb68e" },
    "expert3": { salt: "f28469b531f0cb443449e35054f1a552", hash: "2f976f9de8618c726cde21d5cead8fed22966713e02f0f84c8168f2340052da6" },
    "test": { salt: "a55ff46f8cb9602f6517c3a2350583a4", hash: "5ee15ef401defcd7d85510e655dfea9a5a38e3765b25da46d60a877817bfc79c" }
  };
  var KEY = "expert-opinion:id";
  var TEXT = {
    en: { title: "Expert login", intro: "This part is for invited experts. Enter the ID and password you were sent.", id: "Expert ID", pass: "Password", go: "Log in", close: "Close", wait: "Checking…", bad: "The ID or password is not right. Please check your invitation." },
    tr: { title: "Uzman girişi", intro: "Bu bölüm davet edilen uzmanlar içindir. Size gönderilen kodu ve şifreyi girin.", id: "Uzman kodu", pass: "Şifre", go: "Giriş yap", close: "Kapat", wait: "Kontrol ediliyor…", bad: "Uzman kodu veya şifre doğru değil. Lütfen davetinizi kontrol edin." }
  };

  function hex(buf) { return [].map.call(new Uint8Array(buf), function (b) { return ("0" + b.toString(16)).slice(-2); }).join(""); }

  async function check(id, pass) {
    id = id.trim().toLowerCase(); pass = pass.trim().toLowerCase();
    var known = Object.prototype.hasOwnProperty.call(LOGINS, id) ? LOGINS[id] : null;
    if (!known || !pass) return null;
    var enc = new TextEncoder();
    var key = await crypto.subtle.importKey("raw", enc.encode(pass), "PBKDF2", false, ["deriveBits"]);
    var bits = await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt: enc.encode(known.salt), iterations: ITERATIONS }, key, 256);
    if (hex(bits) !== known.hash) return null;
    try { sessionStorage.setItem(KEY, id); } catch (e) { /* storage is off */ }
    return id;
  }

  function current() {
    try { var id = sessionStorage.getItem(KEY); return Object.prototype.hasOwnProperty.call(LOGINS, id) ? id : null; } catch (e) { return null; }
  }

  /* A personal link ends in #id:password. It is read once, then removed from the address bar. */
  async function fromLink() {
    var m = /^#([\w-]+):([\w-]+)$/.exec(location.hash);
    if (!m) return null;
    history.replaceState(null, "", location.pathname + location.search);
    return check(m[1], m[2]);
  }

  function open(lang, done) {
    var id = current();
    if (id) return done(id);
    var t = TEXT[lang] || TEXT.en, box = document.getElementById("eo-login");
    if (!box) {
      box = document.createElement("dialog");
      box.id = "eo-login"; box.className = "eo-login"; box.setAttribute("aria-labelledby", "eo-login-title");
      box.innerHTML = '<form><h2 id="eo-login-title"></h2><p class="eo-login-intro"></p>' +
        '<label for="eo-id"></label><input id="eo-id" type="text" autocomplete="username" autocapitalize="none" spellcheck="false" required>' +
        '<label for="eo-pass"></label><input id="eo-pass" type="password" autocomplete="current-password" required>' +
        '<p class="eo-error" role="alert"></p><div class="eo-actions"><button type="submit" class="eo-main"></button><button type="button" class="eo-close"></button></div></form>';
      var q = function (s) { return box.querySelector(s); };
      q("h2").textContent = t.title; q(".eo-login-intro").textContent = t.intro;
      q('[for="eo-id"]').textContent = t.id; q('[for="eo-pass"]').textContent = t.pass;
      q(".eo-main").textContent = t.go; q(".eo-close").textContent = t.close;
      q(".eo-close").addEventListener("click", function () { box.close(); });
      q("form").addEventListener("submit", function (e) {
        e.preventDefault();
        var err = q(".eo-error"), go = q(".eo-main");
        err.textContent = ""; go.disabled = true; go.textContent = t.wait;
        check(q("#eo-id").value, q("#eo-pass").value).catch(function () { return null; }).then(function (ok) {
          go.disabled = false; go.textContent = t.go;
          if (!ok) { err.textContent = t.bad; q("#eo-pass").select(); return; }
          box.close(); box.onLogin(ok);
        });
      });
      document.body.appendChild(box);
    }
    box.onLogin = done;
    if (!box.open) box.showModal();
  }

  return { open: open, current: current, fromLink: fromLink };
})();
