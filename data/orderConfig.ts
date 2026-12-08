export const ORDER_CONFIG = {
  minOrderValue: 100,
  delivery: { fee: 30, freeAbove: 400 },
  hours: { open: "11:00", close: "22:00" },
  prepTimeMins: { takeaway: 20, delivery: 40 },
  paymentMethods: ["cod", "online"] as const,
};