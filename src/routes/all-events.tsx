import { createFileRoute } from "@tanstack/react-router";
import { Management } from "@/components/hawlak/management";
import { pageHead } from "@/lib/hawlak-head";
export const Route = createFileRoute("/all-events")({
  head: () => pageHead("All Events", "View all published and proposed HAWLAK events in Al Jouf."),
  component: Page,
});
function Page() {
  return <Management mode="all" />;
}
