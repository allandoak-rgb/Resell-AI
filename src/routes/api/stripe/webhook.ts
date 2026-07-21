import { createAPIFileRoute } from "@tanstack/react-start/api";

// Webhook endpoint — simplified for payment links.
// Stripe payment links handle the full checkout flow.
// If you need to track payments server-side, configure a webhook
// endpoint in the Stripe Dashboard pointing here and add your logic.
export const APIRoute = createAPIFileRoute("/api/stripe/webhook")({
  POST: async () => {
    return new Response(JSON.stringify({ received: true }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  },
});
