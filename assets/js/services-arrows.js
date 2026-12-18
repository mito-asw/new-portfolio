/* Services: each card's arrow moves to the next service; the last card's left arrow goes back one. */
(function () {
  var section = document.querySelector(".section-service-2");
  if (!section) return;
  var cards = Array.prototype.slice.call(section.querySelectorAll(".wg-service-2"));
  var n = cards.length;
  if (n < 2) return;

  function scrollToY(y, smooth) {
    var sm = window.ScrollSmoother && ScrollSmoother.get && ScrollSmoother.get();
    if (sm) sm.scrollTo(y, smooth);
    else window.scrollTo({ top: y, behavior: smooth ? "smooth" : "auto" });
  }

  function go(target) {
    var st = window.ScrollTrigger && ScrollTrigger.getAll().filter(function (s) {
      return s.trigger === section && s.pin;
    })[0];
    if (st && window.innerWidth >= 1200) {
      // Desktop: the section is pinned and scroll position picks the service.
      // Jump straight there; the section's own animation then slides to that card.
      scrollToY(st.start + (target / (n - 1)) * (st.end - st.start) + 2, false);
    } else {
      // Smaller screens: services are stacked, so scroll to the card itself.
      var top = cards[target].getBoundingClientRect().top + window.pageYOffset - 80;
      scrollToY(top, true);
    }
  }

  cards.forEach(function (card, i) {
    var btn = card.querySelector(".action");
    if (!btn) return;
    var target = i === n - 1 ? i - 1 : i + 1;
    var name = (cards[target].querySelector(".title") || {}).textContent || "next service";
    btn.setAttribute("role", "button");
    btn.setAttribute("tabindex", "0");
    btn.setAttribute("aria-label", "Go to " + name.trim());
    btn.style.cursor = "pointer";
    btn.addEventListener("click", function (e) { e.preventDefault(); go(target); });
    btn.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); go(target); }
    });
  });
})();
