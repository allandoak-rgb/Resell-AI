import { createAPIFileRoute } from "@tanstack/react-start/api";
import { getStripe, PLANS } from "~/lib/stripe";

export const APIRoute = createAPIFileRoute("/api/stripe/checkout")({
  POST: async ({ request }) => {
    try {
      const body = await request.json();
      const { plan } = body as { plan?: string };

      if (!plan || !(plan in PLANS)) {
        return new Response(
          JSON.stringify({ error: "Invalid plan. Choose 'pro' or 'power'." }),
          { status: 400, headers: { "Content-Type": "application/json" } },
        );
      }

      const stripe = getStripe();
      const planConfig = PLANS[plan as keyof typeof PLANS];

      // Use price key from env or create one dynamically
      const priceId = process.env[planConfig.stripePriceKey];

      if (!priceId) {
        return new Response(
          JSON.stringify({
            error:
              `Stripe price not configured for ${plan}. Set ${planConfig.stripePriceKey} in environment.`,
          }),
          { status: 500, headers: { "Content-Type": "application/json" } },
        );
      }

      const origin = request.headers.get("origin") || "http://localhost:3000";

      const session = await stripe.checkout.sessions.create({
        mode: "subscription",
        line_items: [{ price: priceId, quantity: 1 }],
        success_url: `${origin}/dashboard?checkout=success`,
        cancel_url: `${origin}/pricing?checkout=cancelled`,
        allow_promotion_codes: true,
        billing_address_collection: "auto",
        metadata: { plan },
      });

      return new Response(
        JSON.stringify({ url: session.url }),
        { status: 200, headers: { "Content-Type": "application/json" } },
      );
    } catch (err) {
      const message = err instanceof Error ? err.message : "Something went wrong";
      return new Response(JSON.stringify({ error: message }), {
        status: 500,
        headers: { "Content-Type": "application/json" },
      });
    }
  },
});
