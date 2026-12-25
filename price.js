/** Formats an amount in cents, such as 1250, as "12.50". */
export const formatPrice = (cents) => (cents / 100).toFixed(2);
