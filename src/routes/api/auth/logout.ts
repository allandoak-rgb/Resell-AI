import { createAPIFileRoute } from "@tanstack/react-start/api";
import { deleteSession, getSessionCookieName } from "~/lib/auth";

export const APIRoute = createAPIFileRoute("/api/auth/logout")({
  POST: async ({ request }) => {
    try {
      const cookieHeader = request.headers.get("cookie") || "";
      const cookieName = getSessionCookieName();
      const match = cookieHeader.match(
        new RegExp(`${cookieName}=([^;]+)`),
      );
      const sessionId = match?.[1];

      if (sessionId) {
        await deleteSession(sessionId);
      }

      return new Response(JSON.stringify({ success: true }), {
        status: 200,
        headers: {
          "Content-Type": "application/json",
          "Set-Cookie": `${cookieName}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0`,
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
