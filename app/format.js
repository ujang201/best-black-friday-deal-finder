// DealHound — small formatting helpers, one job: turn numbers into the
// strings shoppers read (prices, percents, savings).
export function money(value) {
  return '$' + value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export function moneyShort(value) {
  if (Number.isInteger(value)) return '$' + value.toLocaleString('en-US');
  return money(value);
}

export function percentOff(deal) {
  return Math.round((1 - deal.sale / deal.usual) * 100) + '% off';
}

export function saved(deal) {
  return money(deal.usual - deal.sale);
}

export function esc(text) {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
