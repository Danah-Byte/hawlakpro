import { describe, it, expect } from "vitest";
import {
  initialEvents,
  categories,
  filterEvents,
  registerForEvent,
  cancelTicket,
  approveEvent,
} from "@/lib/hawlak-data";
describe("HAWLAK prototype rules", () => {
  it("has exactly ten approved family-friendly experiences", () => {
    expect(initialEvents).toHaveLength(10);
    expect(initialEvents.every((e) => e.status === "approved")).toBe(true);
  });
  it("excludes prohibited categories and activities", () => {
    expect(
      initialEvents
        .map((e) =>
          [e.title, e.titleAr, e.category, e.categoryAr, e.description, e.descriptionAr].join(" "),
        )
        .join(" "),
    ).not.toMatch(/music|open mic|nightlife|موسيقى|الميكروفون/i);
    expect(categories.map((c) => c.en)).toEqual([
      "All events",
      "Art & Crafts",
      "Culture & Reading",
      "Tech & Innovation",
      "Sports & Outdoors",
      "Workshops & Learning",
      "Community & Family",
    ]);
  });
  it.each([
    ["pottery", 60, 8, 20, "2026-11-28", "5:00 PM", "Al Jouf Arts Studio", "2.1", "Art & Crafts"],
    ["books", 0, 18, 20, "2026-11-29", "8:00 PM", "Public Library", "1.4", "Culture & Reading"],
    [
      "calligraphy",
      35,
      12,
      15,
      "2026-11-30",
      "6:30 PM",
      "Heritage Cultural Center",
      "2.4",
      "Art & Crafts",
    ],
    ["ai", 0, 10, 25, "2026-12-01", "5:30 PM", "Innovation Hub", "3.2", "Tech & Innovation"],
    ["walk", 0, 22, 30, "2026-12-02", "7:00 AM", "Al-Noor Park", "2.6", "Sports & Outdoors"],
    ["crochet", 45, 6, 12, "2026-12-03", "4:30 PM", "Craft Corner", "1.8", "Workshops & Learning"],
    ["photo", 40, 9, 16, "2026-12-04", "4:00 PM", "Old Town Plaza", "2.9", "Art & Crafts"],
    ["robotics", 50, 7, 15, "2026-12-05", "3:00 PM", "Tech Lab", "4.1", "Tech & Innovation"],
    [
      "boardgames",
      20,
      14,
      24,
      "2026-12-06",
      "6:00 PM",
      "Community Lounge",
      "2.0",
      "Community & Family",
    ],
    ["sadu", 0, 16, 20, "2026-12-07", "5:00 PM", "Cultural Forum", "3.5", "Culture & Reading"],
  ])(
    "uses the specified event values for %s",
    (id, price, seats, capacity, day, time, venue, distance, category) => {
      expect(initialEvents.find((e) => e.id === id)).toMatchObject({
        price,
        seats,
        capacity,
        day,
        time,
        venue,
        distance,
        category,
      });
    },
  );
  it("filters all categories without cross-category leakage", () => {
    const counts = [3, 2, 2, 1, 1, 1];
    categories.slice(1).forEach((c, i) => {
      const result = filterEvents(initialEvents, { category: c.en });
      expect(result).toHaveLength(counts[i] ?? 0);
      expect(result.every((e) => e.category === c.en)).toBe(true);
    });
  });
  it("searches English and Arabic names, venues and categories", () => {
    expect(filterEvents(initialEvents, { query: "robotics" }).map((e) => e.id)).toEqual([
      "robotics",
    ]);
    expect(filterEvents(initialEvents, { query: "الذكاء الاصطناعي" }).map((e) => e.id)).toEqual([
      "ai",
    ]);
    expect(filterEvents(initialEvents, { query: "Public Library" }).map((e) => e.id)).toEqual([
      "books",
    ]);
    expect(filterEvents(initialEvents, { query: "المجتمع والأسرة" }).map((e) => e.id)).toEqual([
      "boardgames",
    ]);
  });
  it("filters free and paid budgets", () => {
    expect(filterEvents(initialEvents, { budget: "free" }).map((e) => e.id)).toEqual([
      "books",
      "ai",
      "walk",
      "sadu",
    ]);
    expect(filterEvents(initialEvents, { budget: "paid" })).toHaveLength(6);
  });
  it("filters dates, places and combined criteria", () => {
    initialEvents.forEach((e) => {
      expect(filterEvents(initialEvents, { date: e.day })).toHaveLength(1);
      expect(filterEvents(initialEvents, { venue: e.venue }).map((x) => x.id)).toEqual([e.id]);
    });
    expect(
      filterEvents(initialEvents, {
        category: "Tech & Innovation",
        budget: "free",
        venue: "Innovation Hub",
      }).map((e) => e.id),
    ).toEqual(["ai"]);
  });
  it("uses Friday and Saturday for Saudi weekend dates instead of event IDs", () => {
    expect(filterEvents(initialEvents, { date: "weekend" }).map((e) => e.id)).toEqual([
      "pottery",
      "photo",
      "robotics",
    ]);
  });
  it("registration creates a confirmed ticket and consumes exactly one seat", () => {
    const d = registerForEvent(initialEvents, [], "pottery");
    expect(d.events.find((e) => e.id === "pottery")?.seats).toBe(7);
    expect(d.tickets[0]?.status).toBe("confirmed");
  });
  it("cancelling marks the ticket cancelled and restores one seat only", () => {
    const d = registerForEvent(initialEvents, [], "pottery");
    const id = d.tickets[0]?.id;
    if (!id) throw Error("Missing ticket");
    const c = cancelTicket(d.events, d.tickets, id);
    expect(c.tickets[0]?.status).toBe("cancelled");
    expect(c.events.find((e) => e.id === "pottery")?.seats).toBe(8);
    expect(
      cancelTicket(c.events, c.tickets, id).events.find((e) => e.id === "pottery")?.seats,
    ).toBe(8);
  });
  it("pending proposals cannot be booked before approval", () => {
    const pending = initialEvents.map((e) =>
      e.id === "calligraphy" ? { ...e, status: "pending" as const } : e,
    );
    expect(registerForEvent(pending, [], "calligraphy").tickets).toHaveLength(0);
    const events = approveEvent(pending, "calligraphy");
    expect(events.find((e) => e.id === "calligraphy")?.status).toBe("approved");
    expect(registerForEvent(events, [], "calligraphy").tickets).toHaveLength(1);
  });
  it("prevents overbooking and duplicate confirmed registrations", () => {
    const d = registerForEvent(initialEvents, [], "pottery");
    expect(registerForEvent(d.events, d.tickets, "pottery").tickets).toHaveLength(1);
    const full = initialEvents.map((e) => ({ ...e, seats: 0 }));
    expect(registerForEvent(full, [], "pottery").tickets).toHaveLength(0);
  });
});
