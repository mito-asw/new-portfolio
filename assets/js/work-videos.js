/* Selected Works: VR Showcases video popup */
(function () {
  var modal = document.getElementById("wv-modal");
  if (!modal) return;
  var video = modal.querySelector("video");
  var items = modal.querySelectorAll(".wv-item");
  var lastFocus = null;

  function select(btn, autoplay) {
    items.forEach(function (b) { b.setAttribute("aria-current", b === btn ? "true" : "false"); });
    video.src = btn.dataset.src;
    video.poster = btn.dataset.poster || "";
    if (autoplay) { var p = video.play(); if (p && p.catch) p.catch(function () {}); }
  }
  function pauseSlider(pause) {
    if (window.jQuery && jQuery.fn.slick) {
      try { jQuery(".slick-for").slick(pause ? "slickPause" : "slickPlay"); } catch (e) {}
    }
  }
  function open() {
    lastFocus = document.activeElement;
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("wv-lock");
    pauseSlider(true);
    select(items[0], false);
    modal.querySelector(".wv-close").focus();
  }
  function close() {
    video.pause();
    video.removeAttribute("src");
    video.load();
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("wv-lock");
    pauseSlider(false);
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  document.addEventListener("click", function (e) {
    if (e.target.closest(".js-open-videos")) { e.preventDefault(); e.stopPropagation(); open(); }
  }, true);
  modal.querySelector(".wv-close").addEventListener("click", close);
  modal.querySelector(".wv-backdrop").addEventListener("click", close);
  items.forEach(function (b) { b.addEventListener("click", function () { select(b, true); }); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && modal.classList.contains("open")) close();
  });
})();
