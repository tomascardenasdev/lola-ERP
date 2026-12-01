const formatterCache = new Map<number, Intl.NumberFormat>();

function getFormatter(decimals: number): Intl.NumberFormat {
  let formatter = formatterCache.get(decimals);
  if (!formatter) {
    formatter = new Intl.NumberFormat("es-AR", {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    });
    formatterCache.set(decimals, formatter);
  }
  return formatter;
}

/**
 * Formats an amount the way the screens show it: "$3.900", "$3.900,00".
 * TODO(backend): confirm the money representation (number vs. minor units vs. string).
 */
export function formatMoney(amount: number, decimals = 0): string {
  return `$${getFormatter(decimals).format(amount)}`;
}
