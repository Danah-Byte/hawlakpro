import pottery from "@/assets/pottery.asset.json";
import books from "@/assets/books.asset.json";
import music from "@/assets/music.asset.json";
import photo from "@/assets/photo.asset.json";

export type Role = "student" | "organiser" | "admin";
export type EventStatus = "approved" | "pending";
export type HawlakEvent = {
  id: string;
  title: string;
  titleAr: string;
  category: string;
  categoryAr: string;
  date: string;
  dateAr: string;
  time: string;
  venue: string;
  venueAr: string;
  distance: string;
  price: number;
  capacity: number;
  seats: number;
  image: string;
  status: EventStatus;
  organiser: string;
  description: string;
  descriptionAr: string;
  day: string;
};
export type Ticket = { id: string; eventId: string; status: "confirmed" | "cancelled" };
export const initialEvents: HawlakEvent[] = [
  {
    id: "pottery",
    title: "Pottery Workshop",
    titleAr: "ورشة صناعة الفخار",
    category: "Crafts",
    categoryAr: "حرف يدوية",
    date: "Sat, 14 Nov",
    dateAr: "السبت، ١٤ نوفمبر",
    time: "5:00 PM",
    venue: "Arts Studio",
    venueAr: "استوديو الفنون",
    distance: "2.1",
    price: 60,
    capacity: 20,
    seats: 8,
    image: pottery.url,
    status: "approved",
    organiser: "Noura Al-Salem",
    day: "2026-11-14",
    description:
      "Slow down, get your hands a little messy, and make something truly yours. Join a welcoming, hands-on pottery session led by a local ceramic artist. Learn to shape clay on the wheel and create your own bowl to take home. All materials are included, and no experience is needed.",
    descriptionAr:
      "تمهّل واصنع شيئاً يحمل لمستك الخاصة. انضم إلى جلسة فخار عملية مع فنان محلي، وتعلّم تشكيل الطين على الدولاب وصنع وعاء خاص بك. جميع المواد مشمولة ولا تحتاج إلى خبرة سابقة.",
  },
  {
    id: "books",
    title: "Book Club Night",
    titleAr: "أمسية نادي الكتاب",
    category: "Culture",
    categoryAr: "ثقافة",
    date: "Sun, 15 Nov",
    dateAr: "الأحد، ١٥ نوفمبر",
    time: "8:00 PM",
    venue: "Community Library",
    venueAr: "المكتبة المجتمعية",
    distance: "1.4",
    price: 0,
    capacity: 20,
    seats: 20,
    image: books.url,
    status: "approved",
    organiser: "Sara Al-Rashid",
    day: "2026-11-15",
    description:
      "Good books, thoughtful conversations, and new friends. Bring your latest read and join our relaxed community book club. Tea and a warm welcome are on us.",
    descriptionAr:
      "كتب جميلة وحوارات ملهمة وأصدقاء جدد. أحضر كتابك الأخير وانضم إلى نادي القراءة المجتمعي. الشاي والترحيب الدافئ بانتظارك.",
  },
  {
    id: "music",
    title: "Open Mic Evening",
    titleAr: "أمسية الميكروفون المفتوح",
    category: "Music",
    categoryAr: "موسيقى",
    date: "Thu, 19 Nov",
    dateAr: "الخميس، ١٩ نوفمبر",
    time: "7:30 PM",
    venue: "City Café",
    venueAr: "مقهى المدينة",
    distance: "3.0",
    price: 25,
    capacity: 20,
    seats: 15,
    image: music.url,
    status: "approved",
    organiser: "Faisal Al-Hamad",
    day: "2026-11-19",
    description:
      "An intimate evening of acoustic music, spoken word, and local talent. Take the stage or settle in with a coffee and enjoy the sounds of your community.",
    descriptionAr:
      "أمسية مميزة للموسيقى والشعر والمواهب المحلية. شارك على المسرح أو استمتع بقهوة وأصوات مجتمعك.",
  },
  {
    id: "photo",
    title: "Photography Walk",
    titleAr: "جولة التصوير الفوتوغرافي",
    category: "Art",
    categoryAr: "فن",
    date: "Fri, 20 Nov",
    dateAr: "الجمعة، ٢٠ نوفمبر",
    time: "4:30 PM",
    venue: "Al-Noor Park",
    venueAr: "حديقة النور",
    distance: "2.6",
    price: 40,
    capacity: 15,
    seats: 12,
    image: photo.url,
    status: "approved",
    organiser: "Noura Al-Salem",
    day: "2026-11-20",
    description:
      "See your city through a new lens. Explore the park at golden hour with a local photographer and discover the art of light, composition, and everyday moments. Phone cameras are welcome.",
    descriptionAr:
      "شاهد مدينتك بعين جديدة. استكشف الحديقة في الساعة الذهبية مع مصور محلي وتعرّف على فن الضوء والتكوين. كاميرا الهاتف تكفي.",
  },
  {
    id: "calligraphy",
    title: "Arabic Calligraphy Studio",
    titleAr: "ورشة الخط العربي",
    category: "Art",
    categoryAr: "فن",
    date: "Sat, 21 Nov",
    dateAr: "السبت، ٢١ نوفمبر",
    time: "5:00 PM",
    venue: "Arts Studio",
    venueAr: "استوديو الفنون",
    distance: "2.1",
    price: 50,
    capacity: 15,
    seats: 15,
    image: pottery.url,
    status: "pending",
    organiser: "Noura Al-Salem",
    day: "2026-11-21",
    description:
      "Explore the beauty of Arabic lettering with a local artist. Pens, ink and paper provided.",
    descriptionAr: "اكتشف جمال الخط العربي مع فنان محلي. الأقلام والحبر والورق مشمولة.",
  },
];
export const categories = [
  { en: "All events", ar: "كل الفعاليات" },
  { en: "Art", ar: "فن" },
  { en: "Sports", ar: "رياضة" },
  { en: "Tech", ar: "تقنية" },
  { en: "Culture", ar: "ثقافة" },
  { en: "Crafts", ar: "حرف يدوية" },
  { en: "Music", ar: "موسيقى" },
];
export function registerForEvent(
  events: HawlakEvent[],
  tickets: Ticket[],
  id: string,
): { events: HawlakEvent[]; tickets: Ticket[] } {
  const event = events.find((e) => e.id === id);
  if (
    !event ||
    event.status !== "approved" ||
    event.seats < 1 ||
    tickets.some((t) => t.eventId === id && t.status === "confirmed")
  )
    return { events, tickets };
  return {
    events: events.map((e) => (e.id === id ? { ...e, seats: e.seats - 1 } : e)),
    tickets: [...tickets, { id: `HW-${tickets.length + 1001}`, eventId: id, status: "confirmed" }],
  };
}
export function cancelTicket(events: HawlakEvent[], tickets: Ticket[], id: string) {
  const ticket = tickets.find((t) => t.id === id);
  if (!ticket || ticket.status === "cancelled") return { events, tickets };
  return {
    events: events.map((e) =>
      e.id === ticket.eventId ? { ...e, seats: Math.min(e.capacity, e.seats + 1) } : e,
    ),
    tickets: tickets.map((t) => (t.id === id ? { ...t, status: "cancelled" as const } : t)),
  };
}
export function approveEvent(events: HawlakEvent[], id: string) {
  return events.map((e) => (e.id === id ? { ...e, status: "approved" as const } : e));
}
