---
permalink: /contact/
title: "Contact"
author_profile: true
lang: en
translation: /tr/iletisim/
---

<style>
  .contact-grid { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.4fr); gap: 1.25rem; margin-top: 0.5rem; }
  .contact-card { border: 1px solid rgba(127, 127, 127, 0.25); border-radius: 12px; padding: 1.75rem; font-size: 0.9rem; }
  .contact-eyebrow { font-family: "Lexend", sans-serif; font-size: 0.75em; letter-spacing: 0.12em; text-transform: uppercase; color: #2B4BE0; margin: 0 0 0.3rem; }
  .contact-card h2 { margin: 0 0 1.2rem; font-size: 1.3em; border: none; }
  .contact-card p { margin: 0 0 0.3rem; line-height: 1.6; }
  .contact-name { font-weight: 600; margin-bottom: 0.5rem !important; }
  .contact-block { margin-top: 1.5rem; }
  .contact-form label { display: block; font-family: "Lexend", sans-serif; font-size: 0.85em; margin: 1rem 0 0.35rem; }
  .contact-row label { margin-top: 0; }
  .contact-row { display: grid; grid-template-columns: 1fr 1fr; gap: 0.75rem; }
  .contact-form input, .contact-form textarea {
    width: 100%; padding: 0.6rem 0.75rem; font: inherit; font-size: 0.95em;
    color: inherit; background: transparent;
    border: 1px solid rgba(127, 127, 127, 0.35); border-radius: 8px;
  }
  .contact-form input:focus, .contact-form textarea:focus { outline: none; border-color: #2B4BE0; }
  .contact-form textarea { min-height: 160px; resize: vertical; }
  .contact-form button {
    margin-top: 1.2rem; padding: 0.65rem 1.6rem; font-family: "Lexend", sans-serif;
    color: #fff; background: #2B4BE0; border: none; border-radius: 8px; cursor: pointer;
  }
  .contact-form button:disabled { opacity: 0.6; cursor: default; }
  .contact-status { margin-top: 1rem; font-size: 0.95em; }
  .contact-hp { display: none; }
  .contact-map { margin-top: 1.5rem; border-radius: 10px; overflow: hidden; border: 1px solid rgba(127, 127, 127, 0.25); line-height: 0; }
  .contact-map iframe { width: 100%; height: 230px; border: 0; }
  .contact-map-link { margin-top: 0.5rem !important; font-size: 0.85em; }
  html[data-theme="dark"] .contact-map iframe { filter: invert(90%) hue-rotate(180deg); }
  html[data-theme="dark"] .contact-eyebrow { color: #8EA8FF; }
  html[data-theme="dark"] .contact-form input:focus,
  html[data-theme="dark"] .contact-form textarea:focus { border-color: #8EA8FF; }
  @media (max-width: 900px) {
    .contact-grid { grid-template-columns: 1fr; }
    .contact-row { grid-template-columns: 1fr; }
  }
</style>

<div class="contact-grid">

  <div class="contact-card">
    <h2>Office</h2>
    <p>Bartın University, Kutlubey Campus</p>
    <p>Faculty of Humanities and Social Sciences</p>
    <p>3rd Floor, Office 336</p>
    <p>Bartın, Türkiye</p>
    <div class="contact-block">
      <p class="contact-name">Email</p>
      <p><a href="mailto:boran@bartin.edu.tr">boran@bartin.edu.tr</a></p>
    </div>
    <div class="contact-map">
      <iframe src="https://maps.google.com/maps?q=Bart%C4%B1n%20%C3%9Cniversitesi%20Kutlubey%20Yerle%C5%9Fkesi&amp;z=15&amp;output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade" title="Map of Bartın University Kutlubey Campus"></iframe>
    </div>
    <p class="contact-map-link"><a href="https://www.google.com/maps/search/?api=1&amp;query=Bart%C4%B1n%20%C3%9Cniversitesi%20Kutlubey%20Yerle%C5%9Fkesi" target="_blank" rel="noopener">Open in Google Maps</a></p>
  </div>

  <div class="contact-card">
    <h2>Send a Message</h2>
    <form class="contact-form" id="contact-form">
      <input type="hidden" name="access_key" value="8c461ca6-ab9f-4d23-accd-fcb7efe24e05">
      <input type="hidden" name="from_name" value="berkoran.github.io">
      <input type="checkbox" name="botcheck" class="contact-hp" tabindex="-1" autocomplete="off">

      <div class="contact-row">
        <div>
          <label for="cf-first">First Name</label>
          <input type="text" id="cf-first" name="first_name" required>
        </div>
        <div>
          <label for="cf-last">Last Name</label>
          <input type="text" id="cf-last" name="last_name">
        </div>
      </div>

      <label for="cf-email">Email</label>
      <input type="email" id="cf-email" name="email" required>

      <label for="cf-subject">Subject</label>
      <input type="text" id="cf-subject" name="subject">

      <label for="cf-message">Message</label>
      <textarea id="cf-message" name="message" required></textarea>

      <button type="submit" id="cf-button">Send</button>
      <p class="contact-status" id="cf-status" role="status"></p>
    </form>
  </div>

</div>

<script>
  document.getElementById("contact-form").addEventListener("submit", async function (e) {
    e.preventDefault();
    var form = e.target;
    var button = document.getElementById("cf-button");
    var status = document.getElementById("cf-status");
    var subject = form.querySelector("#cf-subject");
    if (!subject.value.trim()) { subject.value = "New message from your website"; }
    button.disabled = true;
    button.textContent = "Sending...";
    status.textContent = "";
    try {
      var res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Accept": "application/json" },
        body: new FormData(form)
      });
      var data = await res.json();
      if (data.success) {
        status.textContent = "Thanks! Your message has been sent. I'll get back to you soon.";
        form.reset();
      } else {
        status.textContent = "Something went wrong. Please email me directly at boran@bartin.edu.tr.";
      }
    } catch (err) {
      status.textContent = "Something went wrong. Please email me directly at boran@bartin.edu.tr.";
    }
    button.disabled = false;
    button.textContent = "Send";
  });
</script>
