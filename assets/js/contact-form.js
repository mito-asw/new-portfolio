/* Contact form: sends messages to Adesh's Gmail through FormSubmit (formsubmit.co).
   The first message triggers a one-time activation email that must be confirmed. */
(function () {
  var form = document.getElementById("contact-form");
  if (!form) return;
  var ENDPOINT = "https://formsubmit.co/ajax/adeshhwadewale@gmail.com";
  var status = form.querySelector(".form-status");
  var btn = form.querySelector('button[type="submit"]');
  var values = {};

  // Dropdowns (static nice-select markup): open, pick, close.
  form.querySelectorAll(".nice-select").forEach(function (sel) {
    var current = sel.querySelector(".current");
    sel.addEventListener("click", function (e) {
      var opt = e.target.closest(".option");
      if (opt && !opt.classList.contains("disabled")) {
        sel.querySelectorAll(".option").forEach(function (o) { o.classList.remove("selected"); });
        opt.classList.add("selected");
        values[sel.dataset.name] = opt.textContent.trim();
        current.textContent = values[sel.dataset.name];
        sel.classList.remove("open");
        e.stopPropagation();
        return;
      }
      form.querySelectorAll(".nice-select.open").forEach(function (o) { if (o !== sel) o.classList.remove("open"); });
      sel.classList.toggle("open");
      e.stopPropagation();
    });
    sel.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); sel.classList.toggle("open"); }
      if (e.key === "Escape") sel.classList.remove("open");
    });
  });
  document.addEventListener("click", function () {
    form.querySelectorAll(".nice-select.open").forEach(function (o) { o.classList.remove("open"); });
  });

  function say(msg, ok) {
    status.textContent = msg;
    status.style.color = ok ? "var(--primary, #07C42C)" : "#ff6b6b";
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var name = form.elements.name.value.trim();
    var email = form.elements.email.value.trim();
    var message = form.elements.message.value.trim();
    if (!name || !email) { say("Please add your name and email.", false); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { say("Please enter a valid email address.", false); return; }
    if (!values.interest) { say("Please choose what you are interested in.", false); return; }

    var data = {
      name: name,
      email: email,
      interest: values.interest,
      budget: values.budget || "Not specified",
      message: message || "(no details given)",
      _subject: "New portfolio enquiry from " + name,
      _template: "table",
      _captcha: "false"
    };
    btn.disabled = true;
    say("Sending…", true);
    fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify(data)
    })
      .then(function (r) { return r.json().then(function (j) { return { ok: r.ok, j: j }; }); })
      .then(function (res) {
        if (res.ok && String(res.j.success) === "true") {
          say("Thanks " + name + ", your message has been sent. I'll get back to you soon.", true);
          form.reset();
          values = {};
          form.querySelectorAll(".nice-select").forEach(function (sel) {
            sel.querySelectorAll(".option").forEach(function (o) { o.classList.remove("selected"); });
            sel.querySelector(".current").textContent = sel.dataset.name === "budget" ? "Budget in INR" : "You are interested in";
          });
        } else {
          throw new Error((res.j && res.j.message) || "Send failed");
        }
      })
      .catch(function () {
        say("Sorry, the message couldn't be sent. Please email me at adeshhwadewale@gmail.com.", false);
      })
      .then(function () { btn.disabled = false; });
  });
})();
