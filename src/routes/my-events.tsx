import { createFileRoute } from "@tanstack/react-router";
import { Management } from "@/components/hawlak/management";
import { pageHead } from "@/lib/hawlak-head";
export const Route = createFileRoute("/my-events")({
  head: () => pageHead("My Events", "Manage your HAWLAK community experiences and attendees."),
  component: Page,
});
function Page() {
  return <Management mode="organiser" />;
}
