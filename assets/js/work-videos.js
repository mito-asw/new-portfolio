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

/* Selected Works: Ad Campaigns graphics gallery */
(function () {
  var modal = document.getElementById("wg-modal");
  if (!modal) return;
  var img = modal.querySelector(".wg-stage img");
  var count = modal.querySelector(".wg-count");
  var items = Array.prototype.slice.call(modal.querySelectorAll(".wv-item"));
  var idx = 0, lastFocus = null;

  function show(i) {
    idx = (i + items.length) % items.length;
    var b = items[idx];
    img.src = b.dataset.src;
    img.alt = b.dataset.alt || "";
    count.textContent = (idx + 1) + " / " + items.length;
    items.forEach(function (x, j) { x.setAttribute("aria-current", j === idx ? "true" : "false"); });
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
    show(0);
    modal.querySelector(".wv-close").focus();
  }
  function close() {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("wv-lock");
    pauseSlider(false);
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  document.addEventListener("click", function (e) {
    if (e.target.closest(".js-open-graphics")) { e.preventDefault(); e.stopPropagation(); open(); }
  }, true);
  modal.querySelector(".wv-close").addEventListener("click", close);
  modal.querySelector(".wv-backdrop").addEventListener("click", close);
  modal.querySelector(".wg-prev").addEventListener("click", function () { show(idx - 1); });
  modal.querySelector(".wg-next").addEventListener("click", function () { show(idx + 1); });
  items.forEach(function (b, j) { b.addEventListener("click", function () { show(j); }); });
  document.addEventListener("keydown", function (e) {
    if (!modal.classList.contains("open")) return;
    if (e.key === "Escape") close();
    else if (e.key === "ArrowLeft") show(idx - 1);
    else if (e.key === "ArrowRight") show(idx + 1);
  });
})();

/* Selected Works: single-video popups (e.g. Graffiti Glide) */
(function () {
  var lastFocus = null;
  function pauseSlider(pause) {
    if (window.jQuery && jQuery.fn.slick) {
      try { jQuery(".slick-for").slick(pause ? "slickPause" : "slickPlay"); } catch (e) {}
    }
  }
  function open(modal) {
    lastFocus = document.activeElement;
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("wv-lock");
    pauseSlider(true);
    var v = modal.querySelector("video");
    if (!v.getAttribute("src")) v.src = v.dataset.src;
    var p = v.play(); if (p && p.catch) p.catch(function () {});
    modal.querySelector(".wv-close").focus();
  }
  function close(modal) {
    modal.querySelector("video").pause();
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("wv-lock");
    pauseSlider(false);
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  document.addEventListener("click", function (e) {
    var t = e.target.closest("[data-video-modal]");
    if (t) {
      var m = document.getElementById(t.dataset.videoModal);
      if (m) { e.preventDefault(); e.stopPropagation(); open(m); }
    }
  }, true);
  document.querySelectorAll(".wv-modal.single-video").forEach(function (m) {
    m.querySelector(".wv-close").addEventListener("click", function () { close(m); });
    m.querySelector(".wv-backdrop").addEventListener("click", function () { close(m); });
  });
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    var m = document.querySelector(".wv-modal.single-video.open");
    if (m) close(m);
  });
})();
