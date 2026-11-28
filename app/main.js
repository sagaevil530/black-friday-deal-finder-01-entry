// Bargain Beacon boot: wire the controls, read the address, show the view.
// Routes are hash-only, so the site stays plain static files:
//   #/                 the full board (top picks + all deals)
//   #/deal/<id>        one deal, with its evidence and source
//   #/category/<name>  the board filtered to one category
//   #/off/<n>          the board filtered to deals at least n% off

import { CATEGORIES, STORES, deals, money } from "./deals.js";
import { state, SORTS, boardTotals } from "./filters.js";
import { renderHome, renderDetail, renderCategory } from "./render.js";

const app = document.getElementById("app");
const searchBox = document.getElementById("search");
const categorySelect = document.getElementById("category");
const storeSelect = document.getElementById("store");
const offSelect = document.getElementById("off");
const sortSelect = document.getElementById("sort");
const chips = document.getElementById("chips");
const statLine = document.getElementById("stat-line");

function fillSelect(select, items) {
  for (const item of items) {
    const option = document.createElement("option");
    option.value = item;
    option.textContent = item;
    select.appendChild(option);
  }
}

function buildChips() {
  const all = ["All", ...CATEGORIES];
  for (const name of all) {
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "chip" + (name === "All" ? " on" : "");
    chip.textContent = name;
    chip.addEventListener("click", () => {
      state.category = name;
      categorySelect.value = name;
      for (const other of chips.children) other.classList.toggle("on", other === chip);
      if (location.hash.startsWith("#/deal/")) location.hash = "#/";
      else renderHome(app);
    });
    chips.appendChild(chip);
  }
}

function syncChips() {
  for (const chip of chips.children) chip.classList.toggle("on", chip.textContent === state.category);
}

function route() {
  const hash = location.hash || "#/";
  const parts = hash.slice(2).split("/");
  if (parts[0] === "deal" && parts[1]) {
    renderDetail(app, decodeURIComponent(parts[1]));
  } else if (parts[0] === "category" && parts[1]) {
    const name = decodeURIComponent(parts[1]);
    categorySelect.value = CATEGORIES.includes(name) ? name : "All";
    renderCategory(app, categorySelect.value);
    syncChips();
  } else if (parts[0] === "off" && parts[1]) {
    state.minOff = Number(parts[1]) || 0;
    offSelect.value = String(state.minOff);
    renderHome(app);
  } else {
    renderHome(app);
  }
  window.scrollTo(0, 0);
}

function rerender() {
  if ((location.hash || "#/").startsWith("#/deal/")) {
    location.hash = "#/";
    return;
  }
  renderHome(app);
}

fillSelect(categorySelect, CATEGORIES);
fillSelect(storeSelect, STORES);
fillSelect(sortSelect, Object.values(SORTS).map((s) => s.label));
sortSelect.value = SORTS[state.sort].label;
buildChips();

const totals = boardTotals();
statLine.innerHTML = `<strong>${totals.count} deals checked</strong> &middot; ${money(totals.totalSaving)} total savings &middot; prices read Nov 28, 2026`;

searchBox.addEventListener("input", () => {
  state.query = searchBox.value;
  rerender();
});
categorySelect.addEventListener("change", () => {
  state.category = categorySelect.value;
  for (const chip of chips.children) chip.classList.toggle("on", chip.textContent === state.category);
  rerender();
});
storeSelect.addEventListener("change", () => {
  state.store = storeSelect.value;
  rerender();
});
offSelect.addEventListener("change", () => {
  state.minOff = Number(offSelect.value);
  rerender();
});
sortSelect.addEventListener("change", () => {
  const label = sortSelect.value;
  state.sort = Object.keys(SORTS).find((key) => SORTS[key].label === label) || "discount";
  rerender();
});

window.addEventListener("hashchange", route);
route();
