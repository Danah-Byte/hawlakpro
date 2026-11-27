import { createFileRoute } from "@tanstack/react-router";
import { Discover } from "@/components/hawlak/discover";
import { pageHead } from "@/lib/hawlak-head";
export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "Discover Al Jouf",
      "Find workshops, crafts, culture and community experiences around you in Al Jouf.",
    ),
  component: Discover,
});
