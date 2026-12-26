(function () {
  "use strict";

  var KEY = "bgwr-admin-data-v1";
  var toastEl = document.getElementById("toast");
  var toastTimer = null;
  function toast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove("show"); }, 2800);
  }

  function clone(obj) { return JSON.parse(JSON.stringify(obj)); }
  function load() {
    try {
      var raw = localStorage.getItem(KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (parsed && parsed.services && parsed.leads && parsed.posts && parsed.settings) {
          var seed = clone(window.BGWR_SEED);
          if (!parsed.cases) parsed.cases = seed.cases;
          if (!parsed.enquiries) parsed.enquiries = seed.enquiries;
          if (!parsed.settings.whatsapp) parsed.settings.whatsapp = seed.settings.whatsapp;
          if (!parsed.settings.title) parsed.settings.title = seed.settings.title;
          return parsed;
        }
      }
    } catch (e) { /* fall through to seed */ }
    return clone(window.BGWR_SEED);
  }
  var db = load();
  var storageOk = true;
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(db)); }
    catch (e) {
      if (storageOk) toast("Browser storage is unavailable here — changes will not be kept after reload.");
      storageOk = false;
    }
  }
  save();

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function pill(status) {
    var cls = String(status || "").toLowerCase().replace(/\s+/g, "-");
    return '<span class="pill ' + esc(cls) + '">' + esc(status) + "</span>";
  }
  function uid() { return "id" + Date.now().toString(36) + Math.random().toString(36).slice(2, 7); }
  function today() { return new Date().toISOString().slice(0, 10); }

  /* ---------- Navigation ---------- */
  var navBtns = document.querySelectorAll(".nav-btn");
  function showSection(name) {
    navBtns.forEach(function (b) { b.classList.toggle("active", b.getAttribute("data-section") === name); });
    document.querySelectorAll(".panel").forEach(function (p) {
      p.classList.toggle("active", p.id === "section-" + name);
    });
  }
  var menuBtn = document.getElementById("menu-btn");
  var scrim = document.getElementById("scrim");
  function closeMenu() { document.body.classList.remove("menu-open"); if (scrim) scrim.hidden = true; if (menuBtn) menuBtn.setAttribute("aria-expanded", "false"); }
  if (menuBtn) menuBtn.addEventListener("click", function () {
    var open = document.body.classList.toggle("menu-open");
    if (scrim) scrim.hidden = !open;
    menuBtn.setAttribute("aria-expanded", String(open));
  });
  if (scrim) scrim.addEventListener("click", closeMenu);
  navBtns.forEach(function (b) {
    b.addEventListener("click", function () { showSection(b.getAttribute("data-section")); closeMenu(); window.scrollTo({ top: 0, behavior: "smooth" }); });
  });
  document.querySelectorAll("[data-goto]").forEach(function (b) {
    b.addEventListener("click", function () { showSection(b.getAttribute("data-goto")); });
  });

  /* ---------- Dashboard ---------- */
  function renderDashboard() {
    document.getElementById("stat-leads").textContent = db.leads.length;
    document.getElementById("stat-leads-new").textContent =
      db.leads.filter(function (l) { return l.status === "New"; }).length + " new";
    document.getElementById("stat-services").textContent = db.services.length;
    document.getElementById("stat-services-active").textContent =
      db.services.filter(function (s) { return s.status === "Active"; }).length + " active";
    document.getElementById("stat-cases").textContent = db.cases.length;
    document.getElementById("stat-cases-live").textContent =
      db.cases.filter(function (c) { return c.type === "Live Work"; }).length + " live work";
    document.getElementById("stat-enquiries").textContent = db.enquiries.length;
    document.getElementById("stat-enquiries-new").textContent =
      db.enquiries.filter(function (e) { return e.status === "New"; }).length + " new";

    var counts = {};
    db.leads.forEach(function (l) { counts[l.service] = (counts[l.service] || 0) + 1; });
    var names = Object.keys(counts).sort(function (a, b) { return counts[b] - counts[a]; });
    var max = names.length ? counts[names[0]] : 1;
    document.getElementById("service-chart").innerHTML = names.length
      ? names.map(function (n) {
          var pct = Math.round((counts[n] / max) * 100);
          return '<div class="chart-row"><span>' + esc(n) + '</span><div class="bar"><i data-w="' + pct + '"></i></div><b>' + counts[n] + "</b></div>";
        }).join("")
      : '<p class="empty">No leads yet.</p>';
    document.querySelectorAll("#service-chart .bar i").forEach(function (bar) {
      bar.style.width = bar.getAttribute("data-w") + "%";
    });

    var recent = db.leads.slice().sort(function (a, b) { return String(b.date).localeCompare(String(a.date)); }).slice(0, 5);
    document.getElementById("recent-leads").innerHTML = recent.length
      ? recent.map(function (l) {
          return '<div class="recent-item"><div><b>' + esc(l.name) + "</b><small>" + esc(l.business) + " &middot; " + esc(l.service) + "</small></div>" + pill(l.status) + "</div>";
        }).join("")
      : '<p class="empty">No leads yet.</p>';
  }

  /* ---------- Generic table render ---------- */
  function rowActions(kind, id) {
    return '<div class="row-actions">' +
      '<button type="button" class="small-btn" data-edit="' + kind + '" data-id="' + esc(id) + '">Edit</button>' +
      '<button type="button" class="small-btn danger" data-del="' + kind + '" data-id="' + esc(id) + '">Delete</button></div>';
  }

  function filterRows(rows, searchId, filterId, statusKey) {
    var q = (document.getElementById(searchId).value || "").toLowerCase();
    var f = document.getElementById(filterId).value;
    return rows.filter(function (r) {
      var hay = Object.keys(r).map(function (k) { return r[k]; }).join(" ").toLowerCase();
      return (!q || hay.indexOf(q) !== -1) && (!f || r[statusKey] === f);
    });
  }
  function renderServices() {
    var rows = filterRows(db.services, "service-search", "service-filter", "status");
    var body = document.getElementById("services-body");
    body.innerHTML = rows.map(function (s) {
      return "<tr><td><b>" + esc(s.name) + "</b><small>" + esc(s.desc) + "</small></td>" +
        "<td>" + esc(s.category) + "</td><td>" + esc(s.price) + "</td><td>" + pill(s.status) + "</td>" +
        "<td>" + rowActions("services", s.id) + "</td></tr>";
    }).join("");
    document.getElementById("services-empty").hidden = rows.length > 0;
  }

  function renderLeads() {
    var q = (document.getElementById("lead-search").value || "").toLowerCase();
    var f = document.getElementById("lead-filter").value;
    var rows = db.leads.filter(function (l) {
      var hay = (l.name + " " + l.business + " " + l.service + " " + l.message).toLowerCase();
      return (!q || hay.indexOf(q) !== -1) && (!f || l.status === f);
    });
    document.getElementById("leads-body").innerHTML = rows.map(function (l) {
      return "<tr><td><b>" + esc(l.name) + "</b><small>" + esc(l.business) + "</small></td>" +
        "<td>" + esc(l.service) + "</td><td>" + esc(l.message) + "</td><td>" + esc(l.date) + "</td>" +
        "<td>" + pill(l.status) + "</td><td>" + rowActions("leads", l.id) + "</td></tr>";
    }).join("");
    document.getElementById("leads-empty").hidden = rows.length > 0;
  }

  function renderCases() {
    var rows = filterRows(db.cases, "case-search", "case-filter", "type");
    document.getElementById("cases-body").innerHTML = rows.map(function (c) {
      return "<tr><td><b>" + esc(c.name) + "</b></td><td>" + pill(c.type) + "</td><td>" + esc(c.note) + "</td>" +
        "<td>" + (c.link ? '<a class="tbl-link" href="' + esc(c.link) + '" target="_blank" rel="noopener">Open</a>' : "—") + "</td>" +
        "<td>" + rowActions("cases", c.id) + "</td></tr>";
    }).join("");
    document.getElementById("cases-empty").hidden = rows.length > 0;
  }
  function renderEnquiries() {
    var rows = filterRows(db.enquiries, "enquiry-search", "enquiry-filter", "status");
    document.getElementById("enquiries-body").innerHTML = rows.map(function (e) {
      return "<tr><td><b>" + esc(e.business) + "</b></td><td>" + esc(e.objective) + "</td>" +
        "<td>\u09F3" + esc(Number(e.budget || 0).toLocaleString("en-IN")) + "</td><td>" + esc(e.date) + "</td>" +
        "<td>" + pill(e.status) + "</td><td>" + rowActions("enquiries", e.id) + "</td></tr>";
    }).join("");
    document.getElementById("enquiries-empty").hidden = rows.length > 0;
  }
  function renderPosts() {
    var rows = filterRows(db.posts, "post-search", "post-filter", "status");
    document.getElementById("posts-body").innerHTML = rows.map(function (p) {
      return "<tr><td><b>" + esc(p.title) + "</b></td><td>" + esc(p.excerpt) + "</td>" +
        "<td>" + esc(p.date) + "</td><td>" + pill(p.status) + "</td>" +
        "<td>" + rowActions("posts", p.id) + "</td></tr>";
    }).join("");
    document.getElementById("posts-empty").hidden = rows.length > 0;
  }

  function renderSettings() {
    document.getElementById("set-name").value = db.settings.name || "";
    document.getElementById("set-tagline").value = db.settings.tagline || "";
    document.getElementById("set-facebook").value = db.settings.facebook || "";
    document.getElementById("set-location").value = db.settings.location || "";
    document.getElementById("set-offer").value = db.settings.offer || "";
    document.getElementById("set-title").value = db.settings.title || "";
    document.getElementById("set-whatsapp").value = db.settings.whatsapp || "";
  }

  function renderAll() {
    renderDashboard(); renderServices(); renderLeads(); renderCases(); renderEnquiries(); renderPosts(); renderSettings();
  }

  /* ---------- Modal CRUD ---------- */
  var modal = document.getElementById("modal");
  var modalForm = document.getElementById("modal-form");
  var modalTitle = document.getElementById("modal-title");

  var FORMS = {
    services: {
      title: "Service",
      fields: [
        { key: "name", label: "Service Name", type: "text", required: true },
        { key: "category", label: "Category", type: "text" },
        { key: "price", label: "Price Note", type: "text" },
        { key: "status", label: "Status", type: "select", options: ["Active", "Paused"] },
        { key: "desc", label: "Description", type: "textarea" }
      ]
    },
    leads: {
      title: "Lead",
      fields: [
        { key: "name", label: "Name", type: "text", required: true },
        { key: "business", label: "Business", type: "text" },
        { key: "service", label: "Service Needed", type: "text" },
        { key: "status", label: "Status", type: "select", options: ["New", "Contacted", "Demo Sent", "Client", "Closed"] },
        { key: "date", label: "Date", type: "date" },
        { key: "message", label: "Message", type: "textarea" }
      ]
    },
    cases: {
      title: "Case Study",
      fields: [
        { key: "name", label: "Project Name", type: "text", required: true },
        { key: "type", label: "Type", type: "select", options: ["Live Work", "Audit Work", "Demo"] },
        { key: "link", label: "Live Link (https://...)", type: "url" },
        { key: "note", label: "Result / Note (honest, no invented numbers)", type: "textarea", required: true }
      ]
    },
    enquiries: {
      title: "Calculator Enquiry",
      fields: [
        { key: "business", label: "Business", type: "text", required: true },
        { key: "objective", label: "Objective", type: "select", options: ["Messages", "Sales / Orders", "Calls / Leads", "Page Growth"] },
        { key: "budget", label: "Monthly Budget (BDT)", type: "number", required: true },
        { key: "status", label: "Status", type: "select", options: ["New", "Contacted", "Client", "Closed"] },
        { key: "date", label: "Date", type: "date" }
      ]
    },
    posts: {
      title: "Blog Post",
      fields: [
        { key: "title", label: "Title", type: "text", required: true },
        { key: "excerpt", label: "Excerpt", type: "textarea" },
        { key: "status", label: "Status", type: "select", options: ["Draft", "Published"] },
        { key: "date", label: "Date", type: "date" }
      ]
    }
  };

  var editing = null; // {kind, id|null}

  function openModal(kind, id) {
    var cfg = FORMS[kind];
    var item = id ? db[kind].filter(function (x) { return x.id === id; })[0] : null;
    editing = { kind: kind, id: id || null };
    modalTitle.textContent = (item ? "Edit " : "Add ") + cfg.title;
    modalForm.innerHTML = cfg.fields.map(function (f) {
      var val = item ? (item[f.key] || "") : (f.key === "date" ? today() : "");
      var input;
      if (f.type === "select") {
        input = '<select id="mf-' + f.key + '">' + f.options.map(function (o) {
          return '<option' + (o === val ? " selected" : "") + ">" + esc(o) + "</option>";
        }).join("") + "</select>";
      } else if (f.type === "textarea") {
        input = '<textarea id="mf-' + f.key + '"' + (f.required ? " required" : "") + ">" + esc(val) + "</textarea>";
      } else {
        input = '<input id="mf-' + f.key + '" type="' + f.type + '" value="' + esc(val) + '"' + (f.required ? " required" : "") + (f.type === "number" ? ' min="0" step="500"' : "") + ">";
      }
      return '<div class="field"><label for="mf-' + f.key + '">' + esc(f.label) + (f.required ? " *" : "") + "</label>" + input + "</div>";
    }).join("") +
      '<div class="modal-actions"><button type="button" class="btn btn-ghost" id="modal-cancel">Cancel</button>' +
      '<button type="submit" class="btn btn-gold">Save</button></div>';
    modal.hidden = false;
    document.getElementById("modal-cancel").addEventListener("click", closeModal);
    var first = modalForm.querySelector("input,select,textarea");
    if (first) first.focus();
  }
  function closeModal() { modal.hidden = true; editing = null; }

  document.getElementById("modal-close").addEventListener("click", closeModal);
  modal.addEventListener("click", function (e) { if (e.target === modal) closeModal(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !modal.hidden) closeModal(); });

  modalForm.addEventListener("submit", function (e) {
    e.preventDefault();
    if (!editing) return;
    var kind = editing.kind;
    var data = {};
    FORMS[kind].fields.forEach(function (f) {
      data[f.key] = document.getElementById("mf-" + f.key).value.trim();
    });
    var missing = FORMS[kind].fields.filter(function (f) { return f.required && !data[f.key]; });
    if (missing.length) { toast("Please fill: " + missing.map(function (f) { return f.label; }).join(", ")); return; }
    if (data.link && !/^https?:\/\//i.test(data.link)) { toast("Link must start with https://"); return; }
    if (editing.id) {
      db[kind] = db[kind].map(function (x) {
        return x.id === editing.id ? Object.assign({}, x, data) : x;
      });
      toast(FORMS[kind].title + " updated.");
    } else {
      data.id = uid();
      db[kind].unshift(data);
      toast(FORMS[kind].title + " added.");
    }
    save(); renderAll(); closeModal();
  });

  document.getElementById("add-service").addEventListener("click", function () { openModal("services", null); });
  document.getElementById("add-lead").addEventListener("click", function () { openModal("leads", null); });
  document.getElementById("add-post").addEventListener("click", function () { openModal("posts", null); });
  document.getElementById("add-case").addEventListener("click", function () { openModal("cases", null); });
  document.getElementById("add-enquiry").addEventListener("click", function () { openModal("enquiries", null); });

  document.querySelector(".main").addEventListener("click", function (e) {
    var editBtn = e.target.closest("[data-edit]");
    var delBtn = e.target.closest("[data-del]");
    if (editBtn) openModal(editBtn.getAttribute("data-edit"), editBtn.getAttribute("data-id"));
    if (delBtn) {
      var kind = delBtn.getAttribute("data-del");
      var id = delBtn.getAttribute("data-id");
      if (window.confirm("Delete this " + FORMS[kind].title.toLowerCase() + "? This only removes it from this browser's demo data.")) {
        db[kind] = db[kind].filter(function (x) { return x.id !== id; });
        save(); renderAll();
        toast(FORMS[kind].title + " deleted.");
      }
    }
  });

  document.getElementById("lead-search").addEventListener("input", renderLeads);
  document.getElementById("lead-filter").addEventListener("change", renderLeads);
  [["service-search", renderServices], ["case-search", renderCases], ["enquiry-search", renderEnquiries], ["post-search", renderPosts]].forEach(function (pair) {
    document.getElementById(pair[0]).addEventListener("input", pair[1]);
  });
  [["service-filter", renderServices], ["case-filter", renderCases], ["enquiry-filter", renderEnquiries], ["post-filter", renderPosts]].forEach(function (pair) {
    document.getElementById(pair[0]).addEventListener("change", pair[1]);
  });

  /* ---------- Settings & data tools ---------- */
  document.getElementById("settings-form").addEventListener("submit", function (e) {
    e.preventDefault();
    db.settings = {
      name: document.getElementById("set-name").value.trim(),
      tagline: document.getElementById("set-tagline").value.trim(),
      facebook: document.getElementById("set-facebook").value.trim(),
      location: document.getElementById("set-location").value.trim(),
      offer: document.getElementById("set-offer").value.trim(),
      title: document.getElementById("set-title").value.trim(),
      whatsapp: document.getElementById("set-whatsapp").value.trim()
    };
    save();
    toast("Settings saved in this browser.");
  });

  document.getElementById("export-data").addEventListener("click", function () {
    var blob = new Blob([JSON.stringify(db, null, 2)], { type: "application/json" });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "businessgrowthwithreza-admin-backup.json";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(a.href);
    toast("Backup downloaded.");
  });

  document.getElementById("import-data").addEventListener("change", function (e) {
    var file = e.target.files[0];
    if (!file) return;
    var reader = new FileReader();
    reader.onload = function () {
      try {
        var parsed = JSON.parse(String(reader.result));
        if (!parsed.services || !parsed.leads || !parsed.posts || !parsed.settings) throw new Error("bad shape");
        if (!parsed.cases) parsed.cases = clone(window.BGWR_SEED).cases;
        if (!parsed.enquiries) parsed.enquiries = clone(window.BGWR_SEED).enquiries;
        db = parsed;
        save(); renderAll();
        toast("Backup imported.");
      } catch (err) {
        toast("That file is not a valid admin backup.");
      }
      e.target.value = "";
    };
    reader.readAsText(file);
  });

  document.getElementById("reset-data").addEventListener("click", function () {
    if (window.confirm("Reset everything back to the sample data? Your changes in this browser will be lost.")) {
      db = clone(window.BGWR_SEED);
      save(); renderAll();
      toast("Sample data restored.");
    }
  });

  renderAll();
})();
