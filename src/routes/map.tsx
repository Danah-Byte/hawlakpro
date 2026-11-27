import { createFileRoute } from "@tanstack/react-router";
import { MapPage } from "@/components/hawlak/map-page";
import { pageHead } from "@/lib/hawlak-head";
export const Route = createFileRoute("/map")({
  head: () =>
    pageHead(
      "Al Jouf Event Map",
      "Explore approved HAWLAK events around Al Jouf on an interactive map, with category filters and instant event previews.",
    ),
  component: MapPage,
});
