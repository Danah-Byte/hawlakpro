import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { initialEvents } from "@/lib/hawlak-data";

describe("Portable event photographs", () => {
  it("ships a separately addressable image for every one of the ten existing events", () => {
    expect(initialEvents).toHaveLength(10);
    expect(new Set(initialEvents.map((e) => e.image)).size).toBe(10);
    for (const event of initialEvents) {
      expect(event.image).toBe(`/images/events/${event.id}.webp`);
      const data = readFileSync(resolve("public", event.image.slice(1)));
      expect(data.toString("ascii", 0, 4)).toBe("RIFF");
      expect(data.toString("ascii", 8, 12)).toBe("WEBP");
      expect(data.byteLength).toBeGreaterThan(1000);
    }
  });
  it("uses ten distinct photographs rather than repeating one fallback", () => {
    const hashes = initialEvents.map((e) =>
      createHash("sha256")
        .update(readFileSync(resolve("public", e.image.slice(1))))
        .digest("hex"),
    );
    expect(new Set(hashes).size).toBe(10);
  });
});
