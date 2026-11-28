// Rendering for Bargain Beacon. One job: turn deal data into the page a
// shopper sees. No network, no images: cards are built from the deal fields
// alone, so what the screenshots show is exactly what the data says.

import { deals, CHECKED_LABEL, SIGNALS, discountOf, savingOf, money } from "./deals.js";
import { visibleDeals, topPicks, boardTotals, state } from "./filters.js";

function signalBadge(deal) {
  const signal = SIGNALS[deal.signal];
  return `<span class="badge ${deal.signal}" title="${signal.note}">${signal.label}</span>`;
}

function cardHtml(deal) {
  const off = discountOf(deal);
  return `<article class="card">
    <div class="meta"><span class="store-pill">${deal.store}</span><span>${deal.category}</span></div>
    <h3><a href="#/deal/${deal.id}">${deal.title}</a></h3>
    <p class="blurb">${deal.blurb}</p>
    <div class="prices">
      <span class="now">${money(deal.price)}</span>
      <span class="was">${money(deal.was)}</span>
      <span class="off">${off}% off</span>
    </div>
    <div class="save">You save ${money(savingOf(deal))}</div>
    ${signalBadge(deal)}
    <p class="evidence">${deal.evidence}</p>
    <p class="checked">Price checked ${CHECKED_LABEL} &middot; Source: ${deal.source}</p>
    <div class="actions">
      <a class="btn" href="${deal.url}" target="_blank" rel="noopener">See deal at ${deal.store}</a>
      <a class="link-quiet" href="#/deal/${deal.id}">Details</a>
    </div>
  </article>`;
}

function picksHtml() {
  const picks = topPicks();
  const cards = picks
    .map(
      (deal, i) => `<div class="pick-card">
        <span class="rank">Top pick ${i + 1}</span>
        <h3>${deal.title}</h3>
        <div><span class="pick-price">${money(deal.price)}</span><span class="pick-was">${money(deal.was)}</span></div>
        <p>${deal.evidence}</p>
        <a href="#/deal/${deal.id}">Why this is a deal &rarr;</a>
      </div>`
    )
    .join("");
  return `<section class="picks"><div class="wrap">
    <h2>Top picks this Black Friday</h2>
    <p>The three strongest verified deals on the board right now.</p>
    <div class="pick-grid">${cards}</div>
  </div></section>`;
}

export function renderHome(root) {
  const shown = visibleDeals();
  const totals = boardTotals();
  const line =
    shown.length === deals.length
      ? `Showing all ${totals.count} checked deals &middot; ${money(totals.totalSaving)} in total savings &middot; best cut ${totals.bestOff}% off`
      : `Showing ${shown.length} of ${totals.count} deals for your filters`;
  root.innerHTML = `${picksHtml()}
  <section class="board"><div class="wrap">
    <h2>All deals</h2>
    <p class="result-line">${line}</p>
    <div class="grid">${
      shown.length
        ? shown.map(cardHtml).join("")
        : `<div class="empty">No deals match those filters. Try clearing the search or picking another category.</div>`
    }</div>
  </div></section>`;
}

export function renderDetail(root, id) {
  const deal = deals.find((d) => d.id === id);
  if (!deal) {
    root.innerHTML = `<div class="wrap"><div class="detail"><p><a class="back" href="#/">&larr; Back to all deals</a></p><p>No deal with that address. It may have sold out and been taken off the board.</p></div></div>`;
    return;
  }
  const off = discountOf(deal);
  const signal = SIGNALS[deal.signal];
  root.innerHTML = `<div class="wrap"><div class="detail">
    <p><a class="back" href="#/">&larr; Back to all deals</a></p>
    <span class="store-pill">${deal.store}</span> <span class="badge ${deal.signal}">${signal.label}</span>
    <h2>${deal.title}</h2>
    <p>${deal.blurb}</p>
    <div class="big-price">${money(deal.price)} <span class="was">${money(deal.was)}</span> <span class="off">${off}% off</span></div>
    <p class="save">You save ${money(savingOf(deal))} against the usual price.</p>
    <dl class="facts">
      <div><dt>Why this is a deal</dt><dd>${deal.evidence}</dd></div>
      <div><dt>What the verdict means</dt><dd>${signal.note}.</dd></div>
      <div><dt>Store</dt><dd>${deal.store} &mdash; <a href="${deal.url}" target="_blank" rel="noopener">open the product at ${deal.store}</a></dd></div>
      <div><dt>Category</dt><dd>${deal.category}</dd></div>
      <div><dt>Price checked</dt><dd>${CHECKED_LABEL}</dd></div>
      <div><dt>Where the price was read</dt><dd>${deal.source}</dd></div>
    </dl>
    <p><a class="btn" href="${deal.url}" target="_blank" rel="noopener">See deal at ${deal.store}</a></p>
    <p class="checked">Prices move during Black Friday. Confirm the price on the store page before you buy; the checked time above is when this price was read.</p>
  </div></div>`;
}

export function renderCategory(root, category) {
  state.category = category;
  state.query = "";
  renderHome(root);
}
