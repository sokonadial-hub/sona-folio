(function () {
  "use strict";

  var root = document.documentElement;
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Mobile navigation */
  var nav = document.querySelector(".site-nav");
  var toggle = document.querySelector(".nav-toggle");
  if (nav && toggle) {
    var setOpen = function (open) {
      nav.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    };
    toggle.addEventListener("click", function () {
      setOpen(toggle.getAttribute("aria-expanded") !== "true");
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("is-open")) {
        setOpen(false);
        toggle.focus();
      }
    });
    nav.querySelectorAll(".nav-menu a").forEach(function (a) {
      a.addEventListener("click", function () { setOpen(false); });
    });
  }

  /* Reveal on scroll */
  var revealEls = document.querySelectorAll("[data-reveal]");
  if (!reduceMotion && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("is-in"); });
  }

  /* Work grid filter (chips + homepage path cards) */
  var grid = document.getElementById("work-grid");
  if (grid) {
    var chips = document.querySelectorAll(".chip[data-filter]");
    var pathCards = document.querySelectorAll(".path-card[data-filter]");
    var cards = grid.querySelectorAll(".case-card");
    var status = document.getElementById("filter-status");

    var applyFilter = function (value) {
      var label = "";
      chips.forEach(function (chip) {
        var on = chip.getAttribute("data-filter") === value;
        chip.classList.toggle("active", on);
        chip.setAttribute("aria-pressed", on ? "true" : "false");
        if (on) label = chip.textContent;
      });
      var shown = 0;
      cards.forEach(function (card) {
        var audiences = (card.getAttribute("data-audience") || "").split(/\s+/);
        var show = value === "all" || audiences.indexOf(value) !== -1;
        card.classList.toggle("is-hidden", !show);
        if (show) {
          shown += 1;
          card.classList.add("is-in");
        }
      });
      grid.classList.toggle("is-filtered", value !== "all");
      if (status) {
        status.textContent = value === "all"
          ? ""
          : "Showing " + shown + " case studies for " + label + ".";
      }
    };

    chips.forEach(function (chip) {
      chip.addEventListener("click", function () {
        applyFilter(chip.getAttribute("data-filter"));
      });
    });
    pathCards.forEach(function (card) {
      card.addEventListener("click", function () {
        applyFilter(card.getAttribute("data-filter"));
      });
    });
  }

  /* Case study rail: active section + reading progress */
  var rail = document.querySelector(".case-rail");
  if (rail) {
    var links = rail.querySelectorAll("a[href^='#']");
    var bar = rail.querySelector(".case-progress span");
    var content = document.querySelector(".case-content");
    var sections = [];
    links.forEach(function (link) {
      var target = document.getElementById(link.getAttribute("href").slice(1));
      if (target) sections.push({ link: link, el: target });
    });

    var onScroll = function () {
      var offset = window.innerHeight * 0.3;
      var current = sections[0];
      sections.forEach(function (s) {
        if (s.el.getBoundingClientRect().top - offset <= 0) current = s;
      });
      links.forEach(function (l) { l.classList.remove("active"); l.removeAttribute("aria-current"); });
      if (current) {
        current.link.classList.add("active");
        current.link.setAttribute("aria-current", "true");
      }
      if (bar && content) {
        var rect = content.getBoundingClientRect();
        var total = rect.height - window.innerHeight * 0.5;
        var done = Math.min(1, Math.max(0, -rect.top / (total > 0 ? total : 1)));
        bar.style.width = (done * 100).toFixed(1) + "%";
      }
    };
    var ticking = false;
    window.addEventListener("scroll", function () {
      if (!ticking) {
        window.requestAnimationFrame(function () { onScroll(); ticking = false; });
        ticking = true;
      }
    }, { passive: true });
    onScroll();
  }

  /* Contact inquiry: compose an email in the visitor's mail app */
  var form = document.getElementById("inquiry-form");
  if (form) {
    form.noValidate = true;
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var get = function (name) {
        var el = form.elements[name];
        return el ? el.value.trim() : "";
      };
      var message = form.elements.message;
      var error = document.getElementById("message-error");
      if (!get("message")) {
        message.setAttribute("aria-invalid", "true");
        if (error) error.hidden = false;
        message.focus();
        return;
      }
      message.removeAttribute("aria-invalid");
      if (error) error.hidden = true;

      var org = get("organization");
      var subject = "Project inquiry" + (org ? " from " + org : "");
      var body = [
        "Name: " + (get("name") || "-"),
        "Organization: " + (org || "-"),
        "Closest to: " + (get("path") || "-"),
        "Timing: " + (get("timing") || "-"),
        "",
        "What's happening:",
        get("message")
      ].join("\n");
      window.location.href = "mailto:" + form.getAttribute("data-to") +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(body);
    });
  }

  /* Client strip: slow marquee on wide screens (static list otherwise) */
  var clients = document.querySelector(".clients");
  var clientList = clients && clients.querySelector(".client-list");
  if (clientList && !reduceMotion && window.matchMedia("(min-width: 861px)").matches) {
    var marquee = document.createElement("div");
    marquee.className = "marquee";
    var track = document.createElement("div");
    track.className = "marquee-track";
    var copy = clientList.cloneNode(true);
    copy.setAttribute("aria-hidden", "true");
    clientList.parentNode.insertBefore(marquee, clientList);
    track.appendChild(clientList);
    track.appendChild(copy);
    marquee.appendChild(track);
    clients.classList.add("is-marquee");
  }

  root.classList.add("js-ready");
})();
