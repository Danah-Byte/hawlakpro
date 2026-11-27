import { createFileRoute } from "@tanstack/react-router";
import { Profile } from "@/components/hawlak/tickets-profile";
import { pageHead } from "@/lib/hawlak-head";
export const Route = createFileRoute("/profile")({
  head: () => pageHead("Your Profile", "Your HAWLAK profile and community interests."),
  component: Profile,
});
