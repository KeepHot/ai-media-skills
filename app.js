const state = {
  data: null,
  category: "all",
  source: "all",
  query: "",
  sort: "default",
};

const els = {
  catNav: document.getElementById("category-nav"),
  catName: document.getElementById("current-cat-name"),
  catDesc: document.getElementById("current-cat-desc"),
  updatedAt: document.getElementById("updated-at"),
  statShown: document.getElementById("stat-shown"),
  statBuiltin: document.getElementById("stat-builtin"),
  statExternal: document.getElementById("stat-external"),
  statCategories: document.getElementById("stat-categories"),
  searchInput: document.getElementById("search-input"),
  clearSearch: document.getElementById("clear-search"),
  filterBtns: document.querySelectorAll(".filter-btn"),
  sortSelect: document.getElementById("sort-select"),
  grid: document.getElementById("skill-grid"),
  empty: document.getElementById("empty-state"),
  toast: document.getElementById("toast"),
};

let toastTimer = null;
function showToast(msg) {
  els.toast.textContent = msg;
  els.toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => els.toast.classList.remove("show"), 2200);
}

function formatStars(n) {
  if (n == null) return "";
  if (n >= 1000) return `${(n / 1000).toFixed(1).replace(/\.0$/, "")}k`;
  return String(n);
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function getCategoryMap() {
  const map = {};
  for (const c of state.data.categories) map[c.id] = c;
  return map;
}

function renderCategories() {
  const counts = { all: state.data.items.length };
  for (const item of state.data.items) {
    counts[item.category] = (counts[item.category] || 0) + 1;
  }

  const allBtn = `
    <button class="cat-btn ${state.category === "all" ? "active" : ""}" data-cat="all" type="button">
      <span class="cat-left"><span>📚</span><span>全部分类</span></span>
      <span class="cat-count">${counts.all}</span>
    </button>
  `;

  const catBtns = state.data.categories
    .map(
      (c) => `
      <button class="cat-btn ${state.category === c.id ? "active" : ""}" data-cat="${c.id}" type="button">
        <span class="cat-left"><span>${c.icon}</span><span>${escapeHtml(c.name)}</span></span>
        <span class="cat-count">${counts[c.id] || 0}</span>
      </button>
    `
    )
    .join("");

  els.catNav.innerHTML = allBtn + catBtns;
  els.catNav.querySelectorAll(".cat-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.category = btn.dataset.cat;
      render();
    });
  });
}

function getFilteredItems() {
  const q = state.query.trim().toLowerCase();
  let list = state.data.items.filter((item) => {
    if (state.category !== "all" && item.category !== state.category) return false;
    if (state.source !== "all" && item.source !== state.source) return false;
    if (q) {
      const hay = `${item.name} ${item.repo} ${item.description} ${(item.tags || []).join(" ")}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  if (state.sort === "stars") {
    list = [...list].sort((a, b) => (b.stars || -1) - (a.stars || -1));
  } else if (state.sort === "name") {
    list = [...list].sort((a, b) => a.name.localeCompare(b.name));
  } else {
    list = [...list].sort((a, b) => {
      if (a.source !== b.source) return a.source === "builtin" ? -1 : 1;
      return (b.stars || 0) - (a.stars || 0);
    });
  }

  return list;
}

function render() {
  renderCategories();

  const catMap = getCategoryMap();
  if (state.category === "all") {
    els.catName.textContent = "全部分类";
    els.catDesc.textContent = "按场景分类收纳自媒体创作、视频口播、个人学习追问、写代码与设计等高价值 Skill。";
  } else {
    const c = catMap[state.category];
    els.catName.textContent = `${c.icon} ${c.name}`;
    els.catDesc.textContent = c.desc;
  }

  const items = getFilteredItems();
  const builtinCount = state.data.items.filter((i) => i.source === "builtin").length;
  const externalCount = state.data.items.filter((i) => i.source === "external").length;

  els.statShown.textContent = items.length;
  els.statBuiltin.textContent = builtinCount;
  els.statExternal.textContent = externalCount;
  els.statCategories.textContent = state.data.categories.length;

  if (items.length === 0) {
    els.grid.innerHTML = "";
    els.empty.hidden = false;
    return;
  }

  els.empty.hidden = true;
  els.grid.innerHTML = items
    .map((item) => {
      const cat = catMap[item.category];
      const badge =
        item.source === "builtin"
          ? `<span class="badge badge-builtin">本地已内置</span>`
          : `<span class="badge badge-external">GitHub 精选</span>`;
      const starsHtml = item.stars ? `<span class="stars">★ ${formatStars(item.stars)}</span>` : "";
      const tagsHtml = (item.tags || []).map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join("");
      const catTag = cat ? `<span class="tag">${cat.icon} ${escapeHtml(cat.name)}</span>` : "";

      return `
        <article class="card">
          <div class="card-head">
            <div>
              <h3 class="card-title">${escapeHtml(item.name)}</h3>
              <div class="card-repo">${escapeHtml(item.repo)}</div>
            </div>
            ${badge}
          </div>
          <p class="card-desc">${escapeHtml(item.description)}</p>
          <div class="card-meta">
            ${catTag}
            ${starsHtml}
            ${tagsHtml}
          </div>
          <div class="card-actions">
            <button class="btn btn-primary copy-btn" type="button" data-cmd="${escapeHtml(item.install)}">复制安装命令</button>
            <a class="btn" href="${escapeHtml(item.url)}" target="_blank" rel="noopener">查看详情 ↗</a>
          </div>
        </article>
      `;
    })
    .join("");

  els.grid.querySelectorAll(".copy-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const cmd = btn.dataset.cmd;
      try {
        await navigator.clipboard.writeText(cmd);
        showToast("已复制安装命令");
      } catch {
        showToast(`请手动复制：${cmd}`);
      }
    });
  });
}

async function init() {
  try {
    const res = await fetch("./data/skills.json");
    state.data = await res.json();
    els.updatedAt.textContent = `更新于 ${state.data.updatedAt}`;
    render();
  } catch (err) {
    els.grid.innerHTML = `<div class="empty">加载 data/skills.json 失败，请通过本地服务器或 GitHub Pages 访问。</div>`;
  }
}

els.searchInput.addEventListener("input", (e) => {
  state.query = e.target.value;
  els.clearSearch.hidden = !state.query;
  render();
});

els.clearSearch.addEventListener("click", () => {
  state.query = "";
  els.searchInput.value = "";
  els.clearSearch.hidden = true;
  render();
});

els.filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    els.filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    state.source = btn.dataset.source;
    render();
  });
});

els.sortSelect.addEventListener("change", (e) => {
  state.sort = e.target.value;
  render();
});

init();
