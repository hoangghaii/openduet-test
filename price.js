/** Formats an amount in cents, such as 1250, as "12.50". */
export const formatPrice = (cents) => (cents / 100).toFixed(2);

/**
 * Formats an amount in cents with its currency code, such as 1250 and "USD" as "12.50 USD".
 * The currency code is always upper-cased, so "usd" also gives "12.50 USD".
 */
export const formatPriceWithCurrency = (cents, currency) =>
  `${formatPrice(cents)} ${currency.toUpperCase()}`;
