(function () {
  const STUDENT_SHEETS = {
    bokakhat: {
      label: "Bokakhat Jatiya Bidyalay",
      url: "https://docs.google.com/spreadsheets/d/e/2PACX-1vS_sE3_xu9yygPS3kMtL8jxfoMxNBrgE9Jva8uPf3AJsvgR1nY1wd_GGVF-1dG4A7oQiJzr3J1VSfV2/pub?gid=913320722&single=true&output=csv"
    },
    brahmaputra: {
      label: "Brahmaputra Jatiya Bidyalay",
      url: "https://docs.google.com/spreadsheets/d/e/2PACX-1vRnsSrQcl2zaBoUJmEMCt-nfXb9cOySewd8NJVOrx3T2LZmcXLIVjNeawXx60wjqMw6xH5pBwfGeMFE/pub?gid=1463196399&single=true&output=csv"
    },
    mohuramukh: {
      label: "Mohuramukh Jatiya Bidyalaya",
      url: "https://docs.google.com/spreadsheets/d/e/2PACX-1vS0porGZNVIhGUQQgzSOmXvii8_hRA-PsWXJ5SiuL7i427xAK3qFglB9oZjpp12HgQlA1zOF2hwWCT2/pub?gid=0&single=true&output=csv"
    }
  };

  const BALANCE_SHEETS = {
    publication: "https://docs.google.com/spreadsheets/d/e/2PACX-1vSEMP0tPq4jNhfqauOrlsD2gdV88zFaPR76YiTUuX3ygtSqZrfD1JKlpzgamIM1vtHmGJywRoVFea3V/pub?gid=0&single=true&output=csv",
    amarPathar: "https://docs.google.com/spreadsheets/d/e/2PACX-1vRk9uGPXJ5Sk1xwwncu-fINcadotK6k00ZIb-LgqP3v-UwQeTrMz3zTMgTX6I4AC-CGsLazpMXOAfr0/pub?gid=1878695735&single=true&output=csv"
  };

  const $ = (id) => document.getElementById(id);
  let isSuperAdmin = false;

  function compact(value) {
    return String(value || "").replace(/^\uFEFF/, "").toUpperCase().replace(/[^A-Z0-9]/g, "");
  }

  function parseCSV(text) {
    const rows = [];
    let row = [];
    let field = "";
    let quoted = false;
    for (let i = 0; i < text.length; i += 1) {
      const character = text[i];
      const next = text[i + 1];
      if (character === '"') {
        if (quoted && next === '"') { field += '"'; i += 1; }
        else quoted = !quoted;
      } else if (character === "," && !quoted) { row.push(field.trim()); field = ""; }
      else if ((character === "\n" || character === "\r") && !quoted) {
        if (character === "\r" && next === "\n") i += 1;
        row.push(field.trim());
        if (row.some(Boolean)) rows.push(row);
        row = []; field = "";
      } else field += character;
    }
    row.push(field.trim());
    if (row.some(Boolean)) rows.push(row);
    return rows;
  }

  function amount(value) {
    const numeric = Number(String(value || "").replace(/,/g, "").replace(/[^0-9.-]/g, ""));
    return Number.isFinite(numeric) ? numeric : 0;
  }

  function money(value) {
    return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 2 }).format(value || 0);
  }

  function escapeHTML(value) {
    const div = document.createElement("div");
    div.textContent = String(value ?? "");
    return div.innerHTML;
  }

  function setText(id, value) {
    const element = $(id);
    if (element) element.textContent = value;
  }

  function renderBarChart(id, entries, formatter) {
    const chart = $(id);
    if (!chart) return;
    const max = Math.max(...entries.map((entry) => entry.value), 0);
    chart.innerHTML = entries.length ? entries.map((entry) => {
      const width = max > 0 ? Math.max((entry.value / max) * 100, 2) : 0;
      return `<div class="admin-analytics-bar-row">
        <div class="admin-analytics-bar-label"><span>${escapeHTML(entry.label)}</span><strong>${escapeHTML(formatter(entry.value))}</strong></div>
        <div class="admin-analytics-bar-track"><span class="admin-analytics-bar-fill" style="width:${width}%"></span></div>
      </div>`;
    }).join("") : '<p class="admin-analytics-chart-empty">No data available.</p>';
  }

  function findColumn(headers, aliases) {
    const indexes = headers.map((header) => compact(header));
    return aliases.map((alias) => indexes.indexOf(alias)).find((index) => index >= 0) ?? -1;
  }

  function studentRows(rows) {
    if (!rows.length) return [];
    const headers = rows[0];
    const nameIndex = findColumn(headers, ["NAME", "STUDENTNAME", "FULLNAME"]);
    const classIndex = findColumn(headers, ["CLASS", "CLASSNAME"]);
    const idIndex = findColumn(headers, ["STUDENTID"]);
    return rows.slice(1).map((row) => ({
      name: nameIndex >= 0 ? String(row[nameIndex] || "").trim() : "",
      studentId: idIndex >= 0 ? String(row[idIndex] || "").trim() : "",
      className: classIndex >= 0 ? String(row[classIndex] || "").trim() : ""
    })).filter((row) => row.name || row.studentId || row.className);
  }

  function balanceTotal(rows) {
    if (!rows.length) return 0;
    const headers = rows[0].map(compact);
    const balanceIndex = headers.indexOf("BALANCE");
    if (balanceIndex < 0) return 0;
    return rows.slice(1).reduce((total, row) => total + amount(row[balanceIndex]), 0);
  }

  function renderAnalytics(schoolData, publicationBalance, amarBalance) {
    const allStudents = Object.values(schoolData).flatMap((entry) => entry.rows);
    const classCounts = new Map();
    let selectedCount = 0;

    allStudents.forEach((row) => {
      const className = row.className.trim();
      if (!className) return;
      selectedCount += 1;
      classCounts.set(className, (classCounts.get(className) || 0) + 1);
    });

    setText("analytics-total-students", allStudents.length.toLocaleString("en-IN"));
    setText("analytics-school-count", Object.values(schoolData).filter((entry) => !entry.error).length.toString());
    setText("analytics-class-selected", selectedCount.toLocaleString("en-IN"));
    setText("analytics-class-groups", classCounts.size.toLocaleString("en-IN"));
    setText("analytics-publication-balance", money(publicationBalance));
    setText("analytics-amar-balance", money(amarBalance));

    renderBarChart("analytics-school-chart", Object.entries(schoolData).map(([key, entry]) => ({
      label: STUDENT_SHEETS[key].label,
      value: entry.rows.length
    })), (value) => value.toLocaleString("en-IN"));
    renderBarChart("analytics-balance-chart", [
      { label: "Publication Balance", value: publicationBalance },
      { label: "Amar Pathar Balance", value: amarBalance }
    ], money);

    const schoolBody = $("analytics-school-results");
    const schoolEntries = Object.entries(schoolData);
    schoolBody.innerHTML = schoolEntries.map(([key, entry]) => {
      const counts = new Map();
      entry.rows.forEach((row) => { if (row.className) counts.set(row.className, (counts.get(row.className) || 0) + 1); });
      const topClass = [...counts.entries()].sort((a, b) => b[1] - a[1])[0];
      return `<tr><td>${escapeHTML(STUDENT_SHEETS[key].label)}</td><td>${entry.rows.length}</td><td>${entry.rows.filter((row) => row.className).length}</td><td>${escapeHTML(topClass ? `${topClass[0]} (${topClass[1]})` : "—")}</td></tr>`;
    }).join("");

    const classBody = $("analytics-class-results");
    const classEntries = [...classCounts.entries()].sort((a, b) => b[1] - a[1]);
    classBody.innerHTML = classEntries.length ? classEntries.map(([className, count]) => `<tr><td>${escapeHTML(className)}</td><td>${count}</td><td>${selectedCount ? `${((count / selectedCount) * 100).toFixed(1)}%` : "0%"}</td></tr>`).join("") : '<tr><td colspan="3">No class data found.</td></tr>';
  }

  async function loadAnalytics() {
    if (!isSuperAdmin) return;
    setText("admin-analytics-status", "Loading current student registers and party balances…");
    const entries = await Promise.all(Object.entries(STUDENT_SHEETS).map(async ([key, source]) => {
      try {
        const response = await fetch(source.url, { cache: "no-store" });
        if (!response.ok) throw new Error("Unable to load register");
        return [key, { rows: studentRows(parseCSV(await response.text())) }];
      } catch (error) {
        return [key, { rows: [], error: error.message }];
      }
    }));
    const [publication, amarPathar] = await Promise.all(Object.values(BALANCE_SHEETS).map(async (url) => {
      try {
        const response = await fetch(url, { cache: "no-store" });
        return response.ok ? balanceTotal(parseCSV(await response.text())) : 0;
      } catch (error) { return 0; }
    }));
    renderAnalytics(Object.fromEntries(entries), publication, amarPathar);
    setText("admin-analytics-status", `Updated ${new Date().toLocaleString("en-IN")}.`);
  }

  function show(admin) {
    isSuperAdmin = admin?.role === "superadmin";
    const section = $("admin-analytics-section");
    if (!section) return;
    section.hidden = !isSuperAdmin;
    section.setAttribute("aria-hidden", String(!isSuperAdmin));
    if (isSuperAdmin) loadAnalytics();
  }

  function init() {
    const refresh = $("admin-analytics-refresh");
    if (!refresh) return;
    refresh.addEventListener("click", loadAnalytics);
    document.addEventListener("prayas:admin-login", (event) => show(event.detail));
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
