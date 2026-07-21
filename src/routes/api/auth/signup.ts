import { createAPIFileRoute } from "@tanstack/react-start/api";
import {
  createUser,
  createSession,
  getSessionCookieName,
  getSessionMaxAge,
  getUserByEmail,
} from "~/lib/auth";

export const APIRoute = createAPIFileRoute("/api/auth/signup")({
  POST: async ({ request }) => {
    try {
      const body = await request.json();
      const { email, password, name } = body as {
        email?: string;
        password?: string;
        name?: string;
      };

      if (!email || !password) {
        return new Response(
          JSON.stringify({ error: "Email and password are required" }),
          { status: 400, headers: { "Content-Type": "application/json" } },
        );
      }

      if (password.length < 8) {
        return new Response(
          JSON.stringify({ error: "Password must be at least 8 characters" }),
          { status: 400, headers: { "Content-Type": "application/json" } },
        );
      }

      const existing = await getUserByEmail(email);
      if (existing) {
        return new Response(
          JSON.stringify({ error: "An account with this email already exists" }),
          { status: 409, headers: { "Content-Type": "application/json" } },
        );
      }

      const user = await createUser(email, password, name);
      const sessionId = await createSession(user.id);

      const cookieName = getSessionCookieName();
      const maxAge = Math.floor(getSessionMaxAge() / 1000);

      return new Response(JSON.stringify({ success: true, user }), {
        status: 201,
        headers: {
          "Content-Type": "application/json",
          "Set-Cookie": `${cookieName}=${sessionId}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${maxAge}`,
        },
      });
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
