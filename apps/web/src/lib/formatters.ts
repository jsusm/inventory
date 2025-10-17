export const currencyFormatterUS = new Intl.NumberFormat("en", {
  style: "currency",
  currency: "USD",
});

export const currencyFormatterBs = new Intl.NumberFormat("en", {
  style: "currency",
  currency: "VES",
});

export const dateFormatter = new Intl.DateTimeFormat("en", {
  dateStyle: "short",
});
