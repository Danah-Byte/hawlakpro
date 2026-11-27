import { createFileRoute } from "@tanstack/react-router";
import { Tickets } from "@/components/hawlak/tickets-profile";
import { pageHead } from "@/lib/hawlak-head";
export const Route = createFileRoute("/tickets")({
  head: () =>
    pageHead("My Tickets", "Your digital ticket wallet for local HAWLAK experiences in Al Jouf."),
  component: Tickets,
});
