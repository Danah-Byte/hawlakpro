import { createFileRoute } from "@tanstack/react-router";
import { CreateEvent } from "@/components/hawlak/management";
import { pageHead } from "@/lib/hawlak-head";
export const Route = createFileRoute("/create-event")({
  head: () =>
    pageHead("Create an Event", "Propose a new community experience in Al Jouf with HAWLAK."),
  component: CreateEvent,
});
