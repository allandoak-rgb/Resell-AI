import { createAPIFileRoute } from "@tanstack/react-start/api";
import { getStripe } from "~/lib/stripe";
import { sql } from "~/db";
import { ensureAuthTables } from "~/lib/db-schema";

export const APIRoute = createAPIFileRoute("/api/stripe/webhook")({
  POST: async ({ request }) => {
    const stripe = getStripe();
    const sig = request.headers.get("stripe-signature");
    const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

    if (!sig || !webhookSecret) {
      return new Response(
        JSON.stringify({ error: "Missing signature or webhook secret" }),
        { status: 400, headers: { "Content-Type": "application/json" } },
      );
    }

    try {
      const rawBody = await request.text();
      const event = stripe.webhooks.constructEvent(rawBody, sig, webhookSecret);

      switch (event.type) {
        case "checkout.session.completed": {
          const session = event.data.object;
          const plan = session.metadata?.plan;
          const customerEmail = session.customer_email || session.customer_details?.email;

          if (plan && customerEmail) {
            await ensureAuthTables();
            const db = sql();

            // Update the user's plan
            await db`
              UPDATE users
              SET plan = ${plan}, updated_at = NOW()
              WHERE email = ${customerEmail.toLowerCase().trim()}
            `;

            // Store the Stripe customer ID for portal access
            if (session.customer) {
              await db`
                UPDATE users
                SET stripe_customer_id = ${String(session.customer)}, updated_at = NOW()
                WHERE email = ${customerEmail.toLowerCase().trim()}
              `;
            }
          }
          break;
        }

        case "customer.subscription.updated": {
          const subscription = event.data.object;
          const customerId = subscription.customer as string;
          const status = subscription.status;

          if (customerId && (status === "canceled" || status === "unpaid")) {
            await ensureAuthTables();
            const db = sql();
            await db`
              UPDATE users
              SET plan = 'free', updated_at = NOW()
              WHERE stripe_customer_id = ${customerId}
            `;
          }
          break;
        }

        case "customer.subscription.deleted": {
          const subscription = event.data.object;
          const customerId = subscription.customer as string;

          if (customerId) {
            await ensureAuthTables();
            const db = sql();
            await db`
              UPDATE users
              SET plan = 'free', updated_at = NOW()
              WHERE stripe_customer_id = ${customerId}
            `;
          }
          break;
        }
      }

      return new Response(JSON.stringify({ received: true }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    } catch (err) {
      const message = err instanceof Error ? err.message : "Webhook error";
      return new Response(JSON.stringify({ error: message }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });
    }
  },
});
