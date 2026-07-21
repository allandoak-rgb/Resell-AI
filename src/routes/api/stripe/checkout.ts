import { createAPIFileRoute } from "@tanstack/react-start/api";
import { PLANS } from "~/lib/stripe";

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

      const planConfig = PLANS[plan as keyof typeof PLANS];

      return new Response(
        JSON.stringify({ url: planConfig.link }),
        { status: 200, headers: { "Content-Type": "application/json" } },
      );
    } catch (err) {
      const message = err instanceof Error ? err.message : "Something went wrong";
      return new Response(JSON.stringify({ error: message }), {
        status: 500,
        headers: { "Content-Type": "application/json" } },
      );
    }
  },
});
