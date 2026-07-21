import { createAPIFileRoute } from "@tanstack/react-start/api";
import { getStripe } from "~/lib/stripe";
import { sql } from "~/db";
import { getUserFromSession, getSessionCookieName } from "~/lib/auth";

export const APIRoute = createAPIFileRoute("/api/stripe/portal")({
  POST: async ({ request }) => {
    try {
      // Get the current user from the session cookie
      const cookieHeader = request.headers.get("cookie") || "";
      const cookieName = getSessionCookieName();
      const match = cookieHeader.match(new RegExp(`${cookieName}=([^;]+)`));
      const sessionId = match?.[1];

      const user = await getUserFromSession(sessionId);
      if (!user) {
        return new Response(
          JSON.stringify({ error: "Not authenticated" }),
          { status: 401, headers: { "Content-Type": "application/json" } },
        );
      }

      // Get the Stripe customer ID from the database
      const db = sql();
      const rows = await db`
        SELECT stripe_customer_id FROM users WHERE id = ${user.id}
      `;
      const row = rows[0] as { stripe_customer_id: string | null } | undefined;
      const customerId = row?.stripe_customer_id;

      if (!customerId) {
        return new Response(
          JSON.stringify({ error: "No Stripe customer found. Please subscribe first." }),
          { status: 400, headers: { "Content-Type": "application/json" } },
        );
      }

      const stripe = getStripe();
      const origin = request.headers.get("origin") || "http://localhost:3000";

      const portalSession = await stripe.billingPortal.sessions.create({
        customer: customerId,
        return_url: `${origin}/dashboard`,
      });

      return new Response(
        JSON.stringify({ url: portalSession.url }),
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
