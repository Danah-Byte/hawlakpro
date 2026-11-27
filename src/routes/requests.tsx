import { createFileRoute } from "@tanstack/react-router";
import { Management } from "@/components/hawlak/management";
import { pageHead } from "@/lib/hawlak-head";
export const Route = createFileRoute("/requests")({
  head: () => pageHead("Event Requests", "Review and approve proposed Al Jouf community events."),
  component: Page,
});
function Page() {
  return <Management mode="requests" />;
}
