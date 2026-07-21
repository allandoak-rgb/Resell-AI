import { createAPIFileRoute } from "@tanstack/react-start/api";
import {
  verifyPassword,
  createSession,
  getSessionCookieName,
  getSessionMaxAge,
  getUserByEmail,
} from "~/lib/auth";

export const APIRoute = createAPIFileRoute("/api/auth/login")({
  POST: async ({ request }) => {
    try {
      const body = await request.json();
      const { email, password } = body as {
        email?: string;
        password?: string;
      };

      if (!email || !password) {
        return new Response(
          JSON.stringify({ error: "Email and password are required" }),
          { status: 400, headers: { "Content-Type": "application/json" } },
        );
      }

      const user = await getUserByEmail(email);
      if (!user) {
        return new Response(
          JSON.stringify({ error: "Invalid email or password" }),
          { status: 401, headers: { "Content-Type": "application/json" } },
        );
      }

      const valid = await verifyPassword(password, user.password_hash);
      if (!valid) {
        return new Response(
          JSON.stringify({ error: "Invalid email or password" }),
          { status: 401, headers: { "Content-Type": "application/json" } },
        );
      }

      const sessionId = await createSession(user.id);

      const cookieName = getSessionCookieName();
      const maxAge = Math.floor(getSessionMaxAge() / 1000);

      return new Response(
        JSON.stringify({
          success: true,
          user: {
            id: user.id,
            email: user.email,
            name: user.name,
            plan: user.plan,
          },
        }),
        {
          status: 200,
          headers: {
            "Content-Type": "application/json",
            "Set-Cookie": `${cookieName}=${sessionId}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${maxAge}`,
          },
        },
      );
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Something went wrong";
      return new Response(JSON.stringify({ error: message }), {
        status: 500,
        headers: { "Content-Type": "application/json" },
      });
    }
  },
});
