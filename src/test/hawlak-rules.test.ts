import { describe, it, expect } from "vitest";
import { initialEvents, registerForEvent, cancelTicket, approveEvent } from "@/lib/hawlak-data";
describe("HAWLAK prototype rules", () => {
  it("includes the requested pottery price and capacity", () => {
    const e = initialEvents.find((x) => x.id === "pottery");
    expect(e?.price).toBe(60);
    expect(e?.capacity).toBe(20);
    expect(e?.seats).toBe(8);
  });
  it("includes a free book club with 20 available seats", () => {
    const e = initialEvents.find((x) => x.id === "books");
    expect(e?.price).toBe(0);
    expect(e?.seats).toBe(20);
  });
  it("includes open mic at SAR 25 with 15 of 20 seats", () => {
    const e = initialEvents.find((x) => x.id === "music");
    expect(e?.price).toBe(25);
    expect(e?.seats).toBe(15);
    expect(e?.capacity).toBe(20);
  });
  it("includes photography at SAR 40 with 12 of 15 seats", () => {
    const e = initialEvents.find((x) => x.id === "photo");
    expect(e?.price).toBe(40);
    expect(e?.seats).toBe(12);
    expect(e?.capacity).toBe(15);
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
    expect(registerForEvent(initialEvents, [], "calligraphy").tickets).toHaveLength(0);
    const events = approveEvent(initialEvents, "calligraphy");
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
