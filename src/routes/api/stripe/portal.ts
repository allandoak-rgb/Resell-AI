import { createAPIFileRoute } from "@tanstack/react-start/api";
import { PAYMENT_LINKS } from "~/lib/stripe";

// Returns payment links for users to manage their subscription.
// With Stripe payment links, users click to pay/upgrade.
// The Customer Portal is not used with payment links.
export const APIRoute = createAPIFileRoute("/api/stripe/portal")({
  POST: async ({ request }) => {
    try {
      const body = await request.json();
      const { plan } = body as { plan?: string };

      const url = plan === "pro"
        ? PAYMENT_LINKS.pro
        : plan === "power"
          ? PAYMENT_LINKS.power
          : PAYMENT_LINKS.pro;

      return new Response(JSON.stringify({ url }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    } catch (err) {
      const message = err instanceof Error ? err.message : "Something went wrong";
      return new Response(JSON.stringify({ error: message }), {
        status: 500,
        headers: { "Content-Type": "application/json" },
      });
    }
  },
});
