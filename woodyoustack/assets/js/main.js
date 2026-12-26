// Small touches only. Every page is complete without this file.
(function () {
  "use strict";
  document.documentElement.classList.add("js");
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  var heap = document.querySelector(".heap");
  if (heap) {
    var logs = [].slice.call(heap.querySelectorAll("img"));
    var play = function (log, name) {
      log.classList.remove("rock", "jolt");
      void log.offsetWidth;
      log.classList.add(name);
    };
    heap.addEventListener("pointerdown", function (e) {
      if (logs.indexOf(e.target) === -1) return;
      var hit = e.target.getBoundingClientRect();
      logs.forEach(function (log) {
        var box = log.getBoundingClientRect();
        var far = Math.hypot(box.x + box.width / 2 - hit.x - hit.width / 2, box.y + box.height / 2 - hit.y - hit.height / 2);
        if (log === e.target) play(log, "rock");
        else if (far < (box.width + hit.width) * 0.62) play(log, "jolt");
      });
    });
  }

  var cart = document.querySelector(".ride__cart");
  if (cart) {
    if (!("IntersectionObserver" in window)) return cart.classList.add("is-in");
    new IntersectionObserver(function (seen, watch) {
      if (!seen[0].isIntersecting) return;
      cart.classList.add("is-in");
      watch.disconnect();
    }, { threshold: 0.25 }).observe(cart);
  }
})();
