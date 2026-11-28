// Filtering, searching and sorting for Bargain Beacon. One job: given the
// deal list and a set of choices, hand back the deals to show, in order.
// State lives here so render.js never has to guess what the user picked.

import { deals, discountOf, savingOf } from "./deals.js";

export const state = {
  query: "",
  category: "All",
  store: "All",
  minOff: 0,
  sort: "discount",
};

export const SORTS = {
  discount: { label: "Biggest discount first", apply: (a, b) => discountOf(b) - discountOf(a) },
  saving: { label: "Biggest saving ($) first", apply: (a, b) => savingOf(b) - savingOf(a) },
  low: { label: "Lowest price first", apply: (a, b) => a.price - b.price },
  high: { label: "Highest price first", apply: (a, b) => b.price - a.price },
};

export function visibleDeals() {
  const q = state.query.trim().toLowerCase();
  const shown = deals.filter((deal) => {
    if (state.category !== "All" && deal.category !== state.category) return false;
    if (state.store !== "All" && deal.store !== state.store) return false;
    if (discountOf(deal) < state.minOff) return false;
    if (q) {
      const hay = (deal.title + " " + deal.store + " " + deal.category + " " + deal.blurb).toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
  return shown.sort(SORTS[state.sort].apply);
}

export function topPicks() {
  // The three deals a shopper should see first: the two lowest-ever prices,
  // then the deepest percentage cut on the board.
  const lowest = deals.filter((d) => d.signal === "lowest");
  const rest = deals
    .filter((d) => d.signal !== "lowest")
    .sort((a, b) => discountOf(b) - discountOf(a));
  return [...lowest, ...rest].slice(0, 3);
}

export function boardTotals() {
  const totalSaving = deals.reduce((sum, d) => sum + savingOf(d), 0);
  const bestOff = Math.max(...deals.map((d) => discountOf(d)));
  return { count: deals.length, totalSaving, bestOff };
}
