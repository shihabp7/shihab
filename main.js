/* shihabp — animation engine + page renderers */
(function () {
  "use strict";
  var S = window.SITE;
  var page = document.body.getAttribute("data-page");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };
  var initials = function () {
    return S.fullName.split(/\s+/).map(function (w) { return w[0]; }).join("").slice(0, 2).toUpperCase();
  };

  /* ---------- Theme ---------- */
  var THEMES = {
    aurora: ["#7c5cff", "#00e0c6", "#ff4fa3"],
    sunset: ["#ff7a45", "#ff3d81", "#ffc53d"],
    ocean:  ["#2d9cff", "#00d4ff", "#6c63ff"],
    forest: ["#22c55e", "#a3e635", "#14b8a6"],
    neon:   ["#f0f", "#0ff", "#ff0"]
  };
  var th = THEMES[S.background.theme] || THEMES.aurora;
  var root = document.documentElement;
  root.style.setProperty("--c1", th[0]);
  root.style.setProperty("--c2", th[1]);
  root.style.setProperty("--c3", th[2]);
  var savedMode = null;
  try { savedMode = localStorage.getItem("shihabp-mode"); } catch (e) {}
  if (savedMode) root.setAttribute("data-mode", savedMode);

  /* ---------- Background layers ---------- */
  function buildBackground() {
    var wrap = document.createElement("div");
    wrap.className = "bg";
    var html = "";
    if (S.background.image) {
      html += '<div class="bg-img" style="background-image:url(\'' + esc(S.background.image) +
              '\');opacity:' + (S.background.imageOpacity || 0.35) + '"></div>';
    }
    html += '<div class="blob b1"></div><div class="blob b2"></div><div class="blob b3"></div>' +
            '<div class="grid"></div>';
    if (S.background.particles) html += '<canvas id="stars"></canvas>';
    html += '<div class="noise"></div>';
    wrap.innerHTML = html;
    document.body.insertBefore(wrap, document.body.firstChild);

    var glow = document.createElement("div");
    glow.className = "cursor-glow";
    document.body.appendChild(glow);
    var bar = document.createElement("div");
    bar.className = "progress";
    document.body.appendChild(bar);

    window.addEventListener("pointermove", function (e) {
      glow.style.transform = "translate(" + (e.clientX - 200) + "px," + (e.clientY - 200) + "px)";
    });
    window.addEventListener("scroll", function () {
      var h = document.documentElement.scrollHeight - innerHeight;
      bar.style.transform = "scaleX(" + (h > 0 ? scrollY / h : 0) + ")";
    }, { passive: true });
  }

  /* ---------- Particle constellation ---------- */
  function startParticles() {
    var c = $("#stars");
    if (!c || reduce) return;
    var ctx = c.getContext("2d");
    var W, H, pts = [], mouse = { x: -999, y: -999 };
    function size() {
      W = c.width = innerWidth; H = c.height = innerHeight;
      var n = Math.min(110, Math.floor(W * H / 14000));
      pts = [];
      for (var i = 0; i < n; i++) {
        pts.push({ x: Math.random() * W, y: Math.random() * H,
                   vx: (Math.random() - 0.5) * 0.4, vy: (Math.random() - 0.5) * 0.4,
                   r: Math.random() * 1.8 + 0.6 });
      }
    }
    size();
    addEventListener("resize", size);
    addEventListener("pointermove", function (e) { mouse.x = e.clientX; mouse.y = e.clientY; });
    function frame() {
      ctx.clearRect(0, 0, W, H);
      var rgb = getComputedStyle(root).getPropertyValue("--particle").trim() || "255,255,255";
      for (var i = 0; i < pts.length; i++) {
        var p = pts[i];
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > W) p.vx *= -1;
        if (p.y < 0 || p.y > H) p.vy *= -1;
        var dx = p.x - mouse.x, dy = p.y - mouse.y, d = Math.sqrt(dx * dx + dy * dy);
        if (d < 120) { p.x += dx / d * 1.2; p.y += dy / d * 1.2; }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, 6.283);
        ctx.fillStyle = "rgba(" + rgb + ",0.8)";
        ctx.fill();
        for (var j = i + 1; j < pts.length; j++) {
          var q = pts[j], ax = p.x - q.x, ay = p.y - q.y, dd = ax * ax + ay * ay;
          if (dd < 14000) {
            ctx.strokeStyle = "rgba(" + rgb + "," + (0.16 * (1 - dd / 14000)) + ")";
            ctx.lineWidth = 1;
            ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
          }
        }
      }
      requestAnimationFrame(frame);
    }
    frame();
  }

  /* ---------- Navigation + footer ---------- */
  var PAGES = [
    { id: "home",    href: "index.html",    label: "Home" },
    { id: "about",   href: "about.html",    label: "About" },
    { id: "journey", href: "journey.html",  label: "Journey" },
    { id: "skills",  href: "skills.html",   label: "Skills" },
    { id: "gallery", href: "gallery.html",  label: "Gallery" },
    { id: "contact", href: "contact.html",  label: "Contact" }
  ];
  function buildNav() {
    var links = PAGES.map(function (p) {
      return '<a href="' + p.href + '" class="' + (p.id === page ? "active" : "") + '">' + p.label + "</a>";
    }).join("");
    var nav = document.createElement("header");
    nav.className = "nav";
    nav.innerHTML =
      '<a class="logo" href="index.html"><span class="logo-dot"></span>' + esc(S.name) + "</a>" +
      '<nav class="links" id="links">' + links + "</nav>" +
      '<div class="nav-right"><button class="icon-btn" id="mode" aria-label="Toggle theme">◐</button>' +
      '<button class="icon-btn burger" id="burger" aria-label="Menu">☰</button></div>';
    document.body.insertBefore(nav, $(".bg").nextSibling);
    $("#burger").onclick = function () { $("#links").classList.toggle("open"); };
    $("#mode").onclick = function () {
      var m = root.getAttribute("data-mode") === "light" ? "dark" : "light";
      root.setAttribute("data-mode", m);
      try { localStorage.setItem("shihabp-mode", m); } catch (e) {}
    };
    window.addEventListener("scroll", function () {
      nav.classList.toggle("scrolled", scrollY > 20);
    }, { passive: true });

    var foot = document.createElement("footer");
    foot.className = "footer";
    foot.innerHTML = "<span>© " + new Date().getFullYear() + " " + esc(S.name) +
                     " · Made with ♥ in " + esc(S.location) + "</span>";
    document.body.appendChild(foot);
  }

  /* ---------- Helpers for renderers ---------- */
  function avatar(src, cls) {
    return '<div class="avatar ' + (cls || "") + '"><span class="ini">' + initials() + "</span>" +
           '<img src="' + esc(src) + '" alt="' + esc(S.fullName) + '" onerror="this.remove()"></div>';
  }
  function socialRow() {
    return '<div class="socials">' + S.social.filter(function (s) { return s.url; }).map(function (s) {
      return '<a class="soc magnetic" href="' + esc(s.url) + '" target="_blank" rel="noopener" title="' +
             esc(s.label) + '">' + esc(s.icon) + "</a>";
    }).join("") + "</div>";
  }
  function heading(eyebrow, title, sub) {
    return '<div class="page-head reveal"><span class="eyebrow">' + esc(eyebrow) + "</span><h1>" + title +
           "</h1>" + (sub ? "<p>" + esc(sub) + "</p>" : "") + "</div>";
  }

  /* ---------- Page renderers ---------- */
  var R = {};

  R.home = function () {
    var stats = S.stats.map(function (s) {
      return '<div class="stat tilt reveal"><b><span data-count="' + s.value + '">0</span>' + esc(s.suffix) +
             "</b><small>" + esc(s.label) + "</small></div>";
    }).join("");
    var cards = PAGES.slice(1).map(function (p, i) {
      var desc = { about: "Who I am & what I love", journey: "My story, step by step",
                   skills: "What I'm good at", gallery: "Moments in pictures", contact: "Let's talk" }[p.id];
      return '<a class="card link-card tilt reveal" style="--d:' + (i * 70) + 'ms" href="' + p.href + '">' +
             '<span class="num">0' + (i + 1) + "</span><h3>" + p.label + "</h3><p>" + desc +
             '</p><span class="arrow">→</span></a>';
    }).join("");
    return '<section class="hero">' +
      '<div class="hero-text"><span class="pill reveal"><i class="pulse"></i>' + esc(S.available) + "</span>" +
      '<p class="hello reveal">Hello, I am</p>' +
      '<h1 class="mega reveal"><span class="glitch" data-text="' + esc(S.name) + '">' + esc(S.name) + "</span></h1>" +
      '<h2 class="typed reveal"><span id="typed"></span><span class="caret"></span></h2>' +
      '<p class="lead reveal">' + esc(S.tagline) + "</p>" +
      '<div class="cta reveal"><a class="btn primary magnetic" href="about.html">About me</a>' +
      '<a class="btn ghost magnetic" href="contact.html">Get in touch</a></div>' +
      '<div class="reveal">' + socialRow() + "</div></div>" +
      '<div class="hero-photo reveal">' + avatar(S.photo, "big") +
      '<span class="orbit o1"></span><span class="orbit o2"></span>' +
      '<span class="chip c1">📍 ' + esc(S.location) + '</span><span class="chip c2">✨ ' + esc(S.roles[0]) + "</span></div>" +
      "</section>" +
      '<section class="stats">' + stats + "</section>" +
      '<section class="cards">' + cards + "</section>";
  };

  R.about = function () {
    var A = S.about;
    var facts = A.facts.map(function (f) {
      return '<div class="fact tilt reveal"><small>' + esc(f.label) + "</small><b>" + esc(f.value) + "</b></div>";
    }).join("");
    var chips = A.interests.map(function (t, i) {
      return '<span class="chip-tag reveal" style="--d:' + i * 50 + 'ms">' + esc(t) + "</span>";
    }).join("");
    return heading("About", esc(A.heading), "") +
      '<section class="split"><div class="reveal">' + avatar(S.photo, "tall tilt") + "</div>" +
      '<div class="prose">' + A.paragraphs.map(function (p) { return '<p class="reveal">' + esc(p) + "</p>"; }).join("") +
      '<blockquote class="reveal">“' + esc(A.quote) + "”</blockquote></div></section>" +
      '<h2 class="sub reveal">Quick facts</h2><section class="facts">' + facts + "</section>" +
      '<h2 class="sub reveal">Things I love</h2><section class="chips">' + chips + "</section>";
  };

  R.journey = function () {
    var items = S.journey.map(function (j, i) {
      return '<article class="t-item reveal ' + (i % 2 ? "right" : "left") + '"><span class="t-dot"></span>' +
             '<div class="card tilt"><span class="year">' + esc(j.year) + "</span><h3>" + esc(j.title) +
             "</h3><small>" + esc(j.place) + "</small><p>" + esc(j.text) + "</p></div></article>";
    }).join("");
    return heading("Journey", "My <em>story</em> so far", "Every step brought me here.") +
           '<section class="timeline"><div class="t-line"></div>' + items + "</section>";
  };

  R.skills = function () {
    var bars = S.skills.map(function (s) {
      return '<div class="skill reveal"><div class="row"><b>' + esc(s.name) + "</b><span>" + s.level +
             '%</span></div><div class="track"><i data-w="' + s.level + '"></i></div></div>';
    }).join("");
    var tools = S.tools.map(function (t, i) {
      return '<span class="chip-tag reveal" style="--d:' + i * 50 + 'ms">' + esc(t) + "</span>";
    }).join("");
    return heading("Skills", "What I <em>do best</em>", "") +
           '<section class="skills">' + bars + "</section>" +
           '<h2 class="sub reveal">Tools I use</h2><section class="chips">' + tools + "</section>";
  };

  R.gallery = function () {
    var cats = ["All"].concat(S.gallery.map(function (g) { return g.category; })
      .filter(function (v, i, a) { return v && a.indexOf(v) === i; }));
    var filters = cats.map(function (c, i) {
      return '<button class="filter ' + (i === 0 ? "on" : "") + '" data-cat="' + esc(c) + '">' + esc(c) + "</button>";
    }).join("");
    var items = S.gallery.map(function (g, i) {
      return '<figure class="shot tilt reveal" data-cat="' + esc(g.category) + '" data-i="' + i + '" style="--d:' + (i % 6) * 60 + 'ms">' +
             '<span class="ph">' + esc(g.caption) + '</span><img loading="lazy" src="' + esc(g.src) + '" alt="' + esc(g.caption) +
             '" onerror="this.remove()"><figcaption>' + esc(g.caption) + "</figcaption></figure>";
    }).join("");
    return heading("Gallery", "Moments in <em>pictures</em>", "Tap a photo to view it bigger.") +
           '<div class="filters reveal">' + filters + '</div><section class="masonry">' + items + "</section>" +
           '<div class="lightbox" id="lb"><button class="lb-x" aria-label="Close">✕</button><button class="lb-p">‹</button>' +
           '<img alt=""><p></p><button class="lb-n">›</button></div>';
  };

  R.contact = function () {
    var cards = [
      { i: "✉", t: "Email", v: S.email, h: "mailto:" + S.email },
      { i: "☎", t: "Phone", v: S.phone, h: "tel:" + S.phone.replace(/\s/g, "") },
      { i: "📍", t: "Location", v: S.location, h: "" }
    ].map(function (c) {
      var tag = c.h ? "a" : "div";
      return "<" + tag + ' class="card contact-card tilt reveal"' + (c.h ? ' href="' + esc(c.h) + '"' : "") + ">" +
             '<span class="big-i">' + c.i + "</span><small>" + c.t + "</small><b>" + esc(c.v) + "</b></" + tag + ">";
    }).join("");
    return heading("Contact", "Let's <em>talk</em>", "Send a message and it opens in your email app.") +
      '<section class="cards three">' + cards + "</section>" +
      '<form class="form card reveal" id="form"><label>Your name<input name="n" required></label>' +
      '<label>Your email<input type="email" name="e" required></label>' +
      '<label class="full">Message<textarea name="m" rows="5" required></textarea></label>' +
      '<button class="btn primary magnetic" type="submit">Send message →</button></form>' +
      '<div class="center reveal">' + socialRow() + "</div>";
  };

  /* ---------- Behaviours ---------- */
  function typed() {
    var el = $("#typed");
    if (!el) return;
    if (reduce) { el.textContent = S.roles.join(" · "); return; }
    var r = 0, c = 0, del = false;
    (function tick() {
      var word = S.roles[r];
      el.textContent = word.slice(0, c);
      if (!del && c === word.length) { del = true; return setTimeout(tick, 1400); }
      if (del && c === 0) { del = false; r = (r + 1) % S.roles.length; }
      c += del ? -1 : 1;
      setTimeout(tick, del ? 45 : 90);
    })();
  }

  function reveal() {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.add("in");
        $$("[data-count]", e.target).forEach(count);
        $$("[data-w]", e.target).forEach(function (b) { b.style.width = b.getAttribute("data-w") + "%"; });
        io.unobserve(e.target);
      });
    }, { threshold: 0.12 });
    $$(".reveal").forEach(function (el) { io.observe(el); });
  }
  function count(el) {
    var end = +el.getAttribute("data-count"), t0 = performance.now(), dur = 1600;
    (function step(t) {
      var p = Math.min(1, (t - t0) / dur);
      el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step);
    })(t0);
  }

  function tilt() {
    if (reduce) return;
    $$(".tilt").forEach(function (el) {
      el.addEventListener("pointermove", function (e) {
        var r = el.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
        el.style.transform = "perspective(800px) rotateY(" + x * 10 + "deg) rotateX(" + -y * 10 + "deg) translateZ(0)";
      });
      el.addEventListener("pointerleave", function () { el.style.transform = ""; });
    });
    $$(".magnetic").forEach(function (el) {
      el.addEventListener("pointermove", function (e) {
        var r = el.getBoundingClientRect();
        el.style.transform = "translate(" + (e.clientX - r.left - r.width / 2) * 0.2 + "px," +
                             (e.clientY - r.top - r.height / 2) * 0.3 + "px)";
      });
      el.addEventListener("pointerleave", function () { el.style.transform = ""; });
    });
  }

  function gallery() {
    var shots = $$(".shot");
    if (!shots.length) return;
    var lb = $("#lb"), img = $("img", lb), cap = $("p", lb), cur = 0;
    function visible() { return shots.filter(function (s) { return !s.classList.contains("hide"); }); }
    function open(i) {
      var list = visible(); cur = (i + list.length) % list.length;
      var s = list[cur];
      var im = $("img", s);
      img.src = im ? im.src : "";
      img.style.display = im ? "" : "none";
      cap.textContent = $("figcaption", s).textContent;
      lb.classList.add("open");
    }
    shots.forEach(function (s) {
      s.addEventListener("click", function () { open(visible().indexOf(s)); });
    });
    $(".lb-x", lb).onclick = function () { lb.classList.remove("open"); };
    $(".lb-n", lb).onclick = function () { open(cur + 1); };
    $(".lb-p", lb).onclick = function () { open(cur - 1); };
    lb.addEventListener("click", function (e) { if (e.target === lb) lb.classList.remove("open"); });
    addEventListener("keydown", function (e) {
      if (!lb.classList.contains("open")) return;
      if (e.key === "Escape") lb.classList.remove("open");
      if (e.key === "ArrowRight") open(cur + 1);
      if (e.key === "ArrowLeft") open(cur - 1);
    });
    $$(".filter").forEach(function (b) {
      b.onclick = function () {
        $$(".filter").forEach(function (x) { x.classList.remove("on"); });
        b.classList.add("on");
        var cat = b.getAttribute("data-cat");
        shots.forEach(function (s) {
          s.classList.toggle("hide", cat !== "All" && s.getAttribute("data-cat") !== cat);
        });
      };
    });
  }

  function form() {
    var f = $("#form");
    if (!f) return;
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      var d = new FormData(f);
      var body = d.get("m") + "\n\n— " + d.get("n") + " (" + d.get("e") + ")";
      location.href = "mailto:" + S.email + "?subject=" + encodeURIComponent("Message from " + d.get("n")) +
                      "&body=" + encodeURIComponent(body);
    });
  }

  function transitions() {
    document.addEventListener("click", function (e) {
      var a = e.target.closest("a[href]");
      if (!a || a.target === "_blank") return;
      var h = a.getAttribute("href");
      if (!h || h.charAt(0) === "#" || /^(mailto|tel|https?):/.test(h)) return;
      e.preventDefault();
      document.body.classList.add("leaving");
      setTimeout(function () { location.href = h; }, 350);
    });
    addEventListener("pageshow", function () { document.body.classList.remove("leaving"); });
  }

  /* ---------- Boot ---------- */
  document.title = (R[page] && page !== "home" ? page.charAt(0).toUpperCase() + page.slice(1) + " · " : "") + S.name;
  buildBackground();
  buildNav();
  var app = $("#app");
  app.innerHTML = (R[page] || R.home)();
  startParticles();
  typed();
  reveal();
  tilt();
  gallery();
  form();
  transitions();
  requestAnimationFrame(function () { document.body.classList.add("ready"); });
})();
