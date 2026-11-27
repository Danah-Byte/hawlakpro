// Fictional venue positions around Sakaka, Al Jouf; not verified venue addresses.
export type EventLocation = { lat: number; lng: number };
export const cityCenter: EventLocation = { lat: 29.9697, lng: 40.2064 };
const venues: Record<string, EventLocation> = {
  "Al Jouf Arts Studio": { lat: 29.9778, lng: 40.1934 },
  "Public Library": { lat: 29.9671, lng: 40.2015 },
  "Heritage Cultural Center": { lat: 29.9871, lng: 40.2167 },
  "Innovation Hub": { lat: 29.9655, lng: 40.2314 },
  "Al-Noor Park": { lat: 29.9505, lng: 40.1977 },
  "Craft Corner": { lat: 29.9747, lng: 40.219 },
  "Old Town Plaza": { lat: 29.9902, lng: 40.1987 },
  "Tech Lab": { lat: 29.9441, lng: 40.2268 },
  "Community Lounge": { lat: 29.9582, lng: 40.2121 },
  "Cultural Forum": { lat: 29.9814, lng: 40.2377 },
};
export function getDemoLocation(venue: string): EventLocation {
  const known = venues[venue];
  if (known) return { ...known };
  const seed = Array.from(venue).reduce((value, c) => value + c.charCodeAt(0), 0);
  return {
    lat: cityCenter.lat + ((seed % 29) - 14) * 0.0012,
    lng: cityCenter.lng + ((seed % 37) - 18) * 0.0012,
  };
}
