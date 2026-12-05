// Graveyard page: tombstones from data/graveyard.json and the Case File section.
(function () {
  var G = window.GAME || {};
  var S = window.Site;
  var el = S.el;
  var SILHOUETTE = "assets/silhouette.svg";

  // An agent with a "date" is out of the game. No "date" means still in play.
  // "inactive": true means they left the game rather than being killed, so they get a dash instead of an X.
  // Add "purged": true if they were removed from the game rather than choosing to leave.
  function tomb(p) {
    var out = !!p.date;
    var left = out && !!p.inactive;
    var gone = p.purged ? "Purged " : "Left the game ";
    var li = el("li", "card tomb" + (out ? " tomb--out" : "") + (left ? " tomb--left" : ""));
    var photo = el("div", "photo");
    var img = el("img");
    img.alt = "Headshot of " + p.name;
    img.width = 400;
    img.height = 400;
    img.loading = "lazy";
    img.src = p.photo || SILHOUETTE;
    img.onerror = function () { img.onerror = null; img.src = SILHOUETTE; };
    photo.appendChild(img);
    if (out) {
      var x = el("span", "x", left ? "—" : "X");
      x.setAttribute("aria-hidden", "true");
      photo.appendChild(x);
    }
    li.appendChild(photo);
    li.appendChild(el("p", "name", p.name));
    li.appendChild(el("p", "when", out ? (left ? gone : "Eliminated ") + S.fmtDate(p.date) : "Active"));
    if (p.sample) li.appendChild(el("span", "sample-tag", "SAMPLE - DELETE ME"));
    return li;
  }

  /* Dossier: one agent's targets, hunters and kills, from data/dossiers.json. */
  function makeDossier() {
    var dialog = el("dialog", "dossier");
    dialog.setAttribute("aria-labelledby", "dossier-name");
    document.body.appendChild(dialog);
    // A click on the darkened page around the file closes it.
    dialog.addEventListener("click", function (e) {
      var r = dialog.getBoundingClientRect();
      if (e.target === dialog && (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)) dialog.close();
    });

    function section(title, items) {
      dialog.appendChild(el("h4", null, title));
      if (!items.length) {
        dialog.appendChild(el("p", "none", "None"));
        return;
      }
      var list = el("ol");
      items.forEach(function (t) { list.appendChild(el("li", null, t)); });
      dialog.appendChild(list);
    }

    return function (p, file) {
      dialog.textContent = "";
      var top = el("div", "top");
      var img = el("img");
      img.src = p.photo || SILHOUETTE;
      img.alt = "";
      top.appendChild(img);
      var head = el("div");
      var name = el("h3", null, p.name);
      name.id = "dossier-name";
      head.appendChild(name);
      head.appendChild(el("span", "stamp", file.ending));
      top.appendChild(head);
      dialog.appendChild(top);
      section("Hunted", file.hunted);
      section("Hunted by", file.huntedBy);
      section("Kills", file.kills);
      var close = el("button", "close", "Close file");
      close.type = "button";
      close.addEventListener("click", function () { dialog.close(); });
      dialog.appendChild(close);
      dialog.showModal();
    };
  }

  function initGrid() {
    var box = document.getElementById("tombs");
    var count = document.getElementById("fallen-count");
    // Dossiers name targets and hunters, so they are only loaded once the finale is unlocked.
    var files = G.finaleUnlocked ? S.loadJSON("data/dossiers.json").catch(function () { return null; }) : Promise.resolve(null);
    var graves = S.loadJSON("data/graveyard.json").catch(function () { return []; });
    Promise.all([graves, files]).then(function (loaded) {
      var rows = loaded[0], dossiers = loaded[1];
      // Alphabetical, so a card stays put when its agent is eliminated.
      rows = (rows || []).slice().sort(function (a, b) { return String(a.name).localeCompare(String(b.name)); });
      if (!rows.length) {
        var e = el("div", "card card--flat empty-state");
        e.appendChild(el("p", null, "No agents yet."));
        box.replaceWith(e);
        return;
      }
      var left = rows.filter(function (p) { return p.date && p.inactive && !p.purged; }).length;
      var purged = rows.filter(function (p) { return p.date && p.inactive && p.purged; }).length;
      var fallen = rows.filter(function (p) { return p.date && !p.inactive; }).length;
      count.textContent = (rows.length - fallen - left - purged) + " active, " + fallen + " fallen" +
        (left ? ", " + left + " left the game" : "") + (purged ? ", " + purged + " purged" : "");
      var open = dossiers ? makeDossier() : null;
      if (open) box.parentNode.insertBefore(el("p", "dossier-hint", "Tap a photo to open that agent's dossier."), box);
      rows.forEach(function (p) {
        var li = tomb(p);
        if (open && dossiers[p.name]) {
          var b = el("button", "tomb-open");
          b.type = "button";
          b.setAttribute("aria-label", "Open the dossier for " + p.name);
          b.addEventListener("click", function () { open(p, dossiers[p.name]); });
          li.appendChild(b);
        }
        box.appendChild(li);
      });
    });
  }

  function initCaseFile() {
    var box = document.getElementById("casefile-body");
    if (G.finaleUnlocked) {
      // case-file.html is built by hand later; its <main> (or <body>) is dropped in here.
      fetch("case-file.html", { cache: "no-cache" })
        .then(function (r) { if (!r.ok) throw new Error(r.status); return r.text(); })
        .then(function (html) {
          var doc = new DOMParser().parseFromString(html, "text/html");
          var src = doc.querySelector("main") || doc.body;
          box.innerHTML = src.innerHTML;
        })
        .catch(function () {
          box.appendChild(el("p", null, "The case file is being assembled."));
        });
      return;
    }
    // Decorative mock only. The bars are fixed widths and say nothing about the real chain.
    var mock = el("div", "card card--flat chain-mock");
    var rows = [[7], [5, 6], [4, 5, 4, 5], [4, 4, 5, 4, 4]];
    var wrap = el("div");
    wrap.setAttribute("aria-hidden", "true");
    rows.forEach(function (widths) {
      var row = el("div", "row");
      widths.forEach(function (w) {
        var n = el("span", "node");
        n.style.width = w * 1.2 + "rem";
        row.appendChild(n);
      });
      wrap.appendChild(row);
    });
    mock.appendChild(wrap);
    box.appendChild(mock);
    // Big stamp laid across the top of the case file.
    box.appendChild(el("span", "stamp stamp--dark stamp--big", "Classified"));
  }

  initGrid();
  initCaseFile();
})();
