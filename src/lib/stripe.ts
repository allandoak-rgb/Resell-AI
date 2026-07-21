// Stripe Payment Links — no API keys needed
// The business owner created these in the Stripe Dashboard.
// Users click these links → pay on Stripe → redirected back.

export const PAYMENT_LINKS = {
  pro: "https://buy.stripe.com/6oUaEZcyA3PL4hMbAycAo00",
  power: "https://buy.stripe.com/6oU14pfKM0Dzg0ufQOcAo01",
} as const;

export const PLANS = {
  pro: { id: "pro", name: "Pro", price: "$9.99", link: PAYMENT_LINKS.pro },
  power: { id: "power", name: "Power Seller", price: "$19.99", link: PAYMENT_LINKS.power },
} as const;
