import { createFileRoute } from "@tanstack/react-router";
import { EventDetail } from "@/components/hawlak/event-detail";
import { pageHead } from "@/lib/hawlak-head";
import { initialEvents } from "@/lib/hawlak-data";
export const Route = createFileRoute("/events/$eventId")({
  head: ({ params }) => {
    const e = initialEvents.find((event) => event.id === params.eventId);
    return pageHead(
      e?.title ?? "Community experience",
      e?.description ?? "Join a local HAWLAK event in Al Jouf.",
    );
  },
  component: EventPage,
});
function EventPage() {
  const { eventId } = Route.useParams();
  return <EventDetail eventId={eventId} />;
}
