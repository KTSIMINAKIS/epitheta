/* Λίστα επιθέτων για ενσωμάτωση σε άλλες σελίδες (π.χ. Weebly).
   Χρήση: <div id="ep-list"></div><script src="https://ktsiminakis.github.io/epitheta/assets/weebly.js"></script> */
(function () {
  var BASE = "https://ktsiminakis.github.io/epitheta/";
  var box = document.getElementById("ep-list");
  if (!box) return;
  var css = "#ep-list{font:17px/1.55 system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;color:#2a2622;max-width:860px;margin:0 auto}" +
    "#ep-list .ep-q{width:100%;box-sizing:border-box;padding:14px 18px;font-size:18px;border:1px solid #d9d2c5;border-radius:999px;background:#fff;margin:0 0 14px}" +
    "#ep-list .ep-l{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 18px}" +
    "#ep-list .ep-l button{width:42px;height:42px;border-radius:12px;border:1px solid #d9d2c5;background:#fff;font:700 18px Georgia,serif;color:#2a2622;cursor:pointer}" +
    "#ep-list .ep-l button[aria-pressed=true]{background:#1f5c45;border-color:#1f5c45;color:#fff}" +
    "#ep-list .ep-n{color:#6d655c;font-size:15px;margin:0 0 10px}" +
    "#ep-list ul{list-style:none!important;margin:0!important;padding:0!important}" +
    "#ep-list li{list-style:none!important;margin:0!important;padding:12px 0!important;border-bottom:1px solid #ebe5da}#ep-list li::marker{content:\"\"}" +
    "#ep-list li a{font:700 19px Georgia,serif;color:#1f5c45;text-decoration:none}" +
    "#ep-list li small{display:inline-block;margin-left:8px;color:#9a7b2f;font-size:13px}" +
    "#ep-list li p{margin:3px 0 0;color:#4a443e}" +
    "#ep-list .ep-go{display:inline-block;margin:22px 0 6px;padding:14px 26px;border-radius:999px;background:#1f5c45;color:#fff;text-decoration:none;font-weight:600}";
  var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
  var A = "ΑΒΓΔΕΖΗΘΙΚΛΜΝΞΟΠΡΣΤΥΦΧΨΩ";
  var strip = function (s) { return s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/ς/g, "σ"); };
  box.innerHTML = '<input class="ep-q" type="search" placeholder="Γράψε ένα επίθετο…" aria-label="Αναζήτηση επιθέτου">' +
    '<div class="ep-l" role="group" aria-label="Γράμματα"></div><p class="ep-n" aria-live="polite">Φόρτωση…</p><ul></ul>' +
    '<a class="ep-go" href="' + BASE + '">Όλα τα επίθετα, με πλήρεις εξηγήσεις →</a>';
  var q = box.querySelector(".ep-q"), bar = box.querySelector(".ep-l"), info = box.querySelector(".ep-n"), ul = box.querySelector("ul");
  var D = [], cur = "Α";
  A.split("").forEach(function (L) {
    var b = document.createElement("button"); b.type = "button"; b.textContent = L;
    b.onclick = function () { cur = L; q.value = ""; show(); };
    bar.appendChild(b);
  });
  var esc = function (s) { return s.replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  function show() {
    var t = strip(q.value.trim()), list;
    [].forEach.call(bar.children, function (b) { b.setAttribute("aria-pressed", !t && b.textContent === cur); });
    if (t) list = D.filter(function (r) { return r.k.indexOf(t) > -1; });
    else list = D.filter(function (r) { return strip(r.n)[0] === strip(cur); });
    info.textContent = t ? list.length + " αποτελέσματα" : list.length + " επίθετα από " + cur;
    ul.innerHTML = list.slice(0, 400).map(function (r) {
      return '<li><a href="' + BASE + r.s + '/">' + esc(r.n) + "</a>" + (r.t ? "<small>" + esc(r.t) + "</small>" : "") + "<p>" + esc(r.m) + (r.m.length >= 90 ? "…" : "") + "</p></li>";
    }).join("");
  }
  q.oninput = show;
  fetch(BASE + "data.json").then(function (r) { return r.json(); }).then(function (j) { D = j; show(); })
    .catch(function () { info.innerHTML = 'Δες τα επίθετα στο <a href="' + BASE + '">ktsiminakis.github.io/epitheta</a>.'; });
})();
