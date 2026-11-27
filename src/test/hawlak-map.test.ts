import { describe, it, expect } from "vitest";
import {
  initialEvents,
  filterEvents,
  approveEvent,
  registerForEvent,
  cancelTicket,
} from "@/lib/hawlak-data";
import { getDemoLocation } from "@/lib/hawlak-locations";
describe("Student map event rules", () => {
  it("gives all ten events unique, valid city positions", () => {
    expect(initialEvents).toHaveLength(10);
    expect(new Set(initialEvents.map((e) => `${e.location.lat},${e.location.lng}`)).size).toBe(10);
    for (const e of initialEvents) {
      expect(e.location.lat).toBeGreaterThan(29.9);
      expect(e.location.lat).toBeLessThan(30.05);
      expect(e.location.lng).toBeGreaterThan(40.1);
      expect(e.location.lng).toBeLessThan(40.3);
    }
  });
  it("does not show pending events until approved", () => {
    const events = initialEvents.map((e) =>
      e.id === "pottery" ? { ...e, status: "pending" as const } : e,
    );
    expect(filterEvents(events, {})).toHaveLength(9);
    expect(filterEvents(approveEvent(events, "pottery"), {})).toHaveLength(10);
  });
  it("reads changed seat counts after booking and cancellation", () => {
    const d = registerForEvent(initialEvents, [], "pottery");
    expect(filterEvents(d.events, { query: "Pottery" })[0]?.seats).toBe(7);
    const id = d.tickets[0]?.id;
    if (!id) throw Error("Ticket missing");
    const c = cancelTicket(d.events, d.tickets, id);
    expect(filterEvents(c.events, { query: "Pottery" })[0]?.seats).toBe(8);
  });
  it("keeps newly proposed demo venues at stable positions", () => {
    expect(getDemoLocation("Community Studio")).toEqual(getDemoLocation("Community Studio"));
    expect(getDemoLocation("Public Library")).toEqual(
      initialEvents.find((e) => e.id === "books")?.location,
    );
  });
});
