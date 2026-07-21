import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/pricing")({
  component: PricingRedirect,
});

function PricingRedirect() {
  if (typeof window !== "undefined") {
    window.location.href = "/#pricing";
  }
  return (
    <div className="flex min-h-dvh items-center justify-center">
      <p className="text-gray-500">Redirecting to pricing...</p>
    </div>
  );
}
