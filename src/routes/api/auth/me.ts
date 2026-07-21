import { createAPIFileRoute } from "@tanstack/react-start/api";
import { getUserFromSession, getSessionCookieName } from "~/lib/auth";

export const APIRoute = createAPIFileRoute("/api/auth/me")({
  GET: async ({ request }) => {
    const cookieHeader = request.headers.get("cookie") || "";
    const cookieName = getSessionCookieName();
    const match = cookieHeader.match(new RegExp(`${cookieName}=([^;]+)`));
    const sessionId = match?.[1];

    const user = await getUserFromSession(sessionId);

    if (!user) {
      return new Response(JSON.stringify({ user: null }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    }

    return new Response(JSON.stringify({ user }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  },
});
