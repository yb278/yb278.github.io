/* Yaseen Barlas — portfolio
   Progressive enhancement only: current year and one scroll-reveal pass.
   Every section is visible without JavaScript. No dependencies, no trackers. */

(function () {
  "use strict";

  /* Footer year. The HTML ships with 2026 as the no-JS fallback. */
  var year = String(new Date().getFullYear());
  var yearNodes = document.querySelectorAll("[data-year]");
  for (var y = 0; y < yearNodes.length; y++) {
    yearNodes[y].textContent = year;
  }

  var reveals = document.querySelectorAll(".reveal");
  if (!reveals.length) return;

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  function showAll() {
    for (var i = 0; i < reveals.length; i++) {
      reveals[i].classList.add("is-visible");
      reveals[i].style.transitionDelay = "";
    }
  }

  /* The inline head script only adds .js when motion is allowed and
     IntersectionObserver exists. If either condition has changed, show all. */
  if (
    !document.documentElement.classList.contains("js") ||
    !("IntersectionObserver" in window) ||
    reduceMotion.matches
  ) {
    showAll();
    return;
  }

  var observer = new IntersectionObserver(
    function (entries) {
      var order = 0;
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        /* A small stagger when several blocks arrive together, capped at 3. */
        entry.target.style.transitionDelay = Math.min(order, 3) * 80 + "ms";
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
        order += 1;
      });
    },
    { rootMargin: "0px 0px -10% 0px", threshold: 0.1 }
  );

  for (var j = 0; j < reveals.length; j++) {
    var el = reveals[j];
    /* Anything already inside (or above) the initial viewport must be shown
       at load, so the first screen is never blank. Everything else reveals
       once, when it enters. */
    if (el.getBoundingClientRect().top < window.innerHeight) {
      el.classList.add("is-visible");
    } else {
      observer.observe(el);
    }
  }

  /* If the visitor switches reduced motion on mid-session, finish immediately. */
  var onChange = function (event) {
    if (event.matches) {
      observer.disconnect();
      showAll();
    }
  };

  if (typeof reduceMotion.addEventListener === "function") {
    reduceMotion.addEventListener("change", onChange);
  } else if (typeof reduceMotion.addListener === "function") {
    reduceMotion.addListener(onChange);
  }
})();
