import Stripe from "stripe";

let stripe: Stripe | null = null;

export function getStripe(): Stripe {
  if (stripe) return stripe;

  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) {
    throw new Error(
      "STRIPE_SECRET_KEY is not set — connect Stripe via the Finance tab before processing payments.",
    );
  }

  stripe = new Stripe(key);
  return stripe;
}

export const PLANS = {
  pro: {
    id: "pro_monthly",
    name: "Pro Monthly",
    price: 999, // $9.99 in cents
    stripePriceKey: "STRIPE_PRICE_PRO" as string,
  },
  power: {
    id: "power_monthly",
    name: "Power Seller Monthly",
    price: 1999, // $19.99 in cents
    stripePriceKey: "STRIPE_PRICE_POWER" as string,
  },
} as const;
