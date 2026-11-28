// DealHound — the views: how a deal list and a deal page are drawn.
// Views only turn data into HTML strings; main.js owns state and routing.
import { categoryLabel, discountOf, dealById, SIGNALS } from './data.js';
import { esc, money, percentOff, saved } from './format.js';

export function signalBadge(deal) {
  const signal = SIGNALS[deal.signal];
  return (
    '<span class="signal signal-' + deal.signal + '" title="' + esc(signal.hint) + '">' +
    esc(signal.label) + '</span>'
  );
}

export function dealCard(deal) {
  return (
    '<article class="card" data-id="' + deal.id + '">' +
    '<div class="card-top"><span class="store">' + esc(deal.store) + '</span>' + signalBadge(deal) + '</div>' +
    '<h3 class="card-name"><a href="#/deal/' + deal.id + '">' + esc(deal.name) + '</a></h3>' +
    '<p class="card-cat">' + esc(categoryLabel(deal.category)) + '</p>' +
    '<p class="card-price"><span class="sale">' + money(deal.sale) + '</span> ' +
    '<span class="usual">' + money(deal.usual) + '</span></p>' +
    '<p class="card-save"><strong>' + percentOff(deal) + '</strong> · save ' + saved(deal) + '</p>' +
    '<a class="btn" href="' + esc(deal.link) + '" target="_blank" rel="noopener">View at ' + esc(deal.store) + ' ↗</a>' +
    '</article>'
  );
}

export function dealListHtml(deals) {
  if (deals.length === 0) {
    return '<p class="empty">No deals match those filters. Try widening the search or clearing a filter.</p>';
  }
  return '<div class="grid">' + deals.map(dealCard).join('') + '</div>';
}

export function dealPageHtml(deal) {
  const pct = discountOf(deal);
  const signal = SIGNALS[deal.signal];
  return (
    '<nav class="crumbs"><a href="#/">← All deals</a> · ' + esc(categoryLabel(deal.category)) + '</nav>' +
    '<article class="detail">' +
    '<div class="detail-head"><span class="store">' + esc(deal.store) + '</span>' + signalBadge(deal) + '</div>' +
    '<h2>' + esc(deal.name) + '</h2>' +
    '<p class="detail-price"><span class="sale big">' + money(deal.sale) + '</span> ' +
    '<span class="usual big">' + money(deal.usual) + '</span> ' +
    '<span class="pct">' + pct + '% off · save ' + saved(deal) + '</span></p>' +
    '<h3>Is it really a deal?</h3>' +
    '<p class="verdict"><strong>' + esc(signal.label) + '.</strong> ' + esc(deal.evidence) + '</p>' +
    '<h3>Where this price was checked</h3>' +
    '<p class="source">Source: ' + esc(deal.source) + '</p>' +
    '<p class="checked">Price checked 28 Nov 2026, 07:24 WIB. Prices can change or sell out.</p>' +
    '<a class="btn big" href="' + esc(deal.link) + '" target="_blank" rel="noopener">Buy at ' + esc(deal.store) + ' ↗</a>' +
    '</article>'
  );
}

export function notFoundHtml(id) {
  return '<p class="empty">No deal with id “' + esc(id) + '” on this site. <a href="#/">Back to all deals</a>.</p>';
}

export function statsHtml(deals) {
  const totalSaved = deals.reduce((sum, d) => sum + (d.usual - d.sale), 0);
  const best = deals.reduce((a, b) => (discountOf(a) >= discountOf(b) ? a : b), deals[0]);
  const newLows = deals.filter((d) => d.signal === 'new-low').length;
  return (
    '<div class="stats">' +
    '<div class="stat"><span class="num">' + deals.length + '</span><span class="cap">deals checked</span></div>' +
    '<div class="stat"><span class="num">' + money(totalSaved) + '</span><span class="cap">total savings</span></div>' +
    '<div class="stat"><span class="num">' + newLows + '</span><span class="cap">new lows</span></div>' +
    '<div class="stat"><span class="num">' + discountOf(best) + '%</span><span class="cap">biggest cut</span></div>' +
    '</div>'
  );
}

export { dealById };
