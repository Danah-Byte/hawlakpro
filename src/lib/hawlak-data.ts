import { getDemoLocation, type EventLocation } from "./hawlak-locations";
import pottery from "@/assets/pottery.asset.json";
import books from "@/assets/books.asset.json";
import photo from "@/assets/photo.asset.json";
import calligraphy from "@/assets/calligraphy.asset.json";
import ai from "@/assets/ai.asset.json";
import walk from "@/assets/walk.asset.json";
import crochet from "@/assets/crochet.asset.json";
import robotics from "@/assets/robotics.asset.json";
import boardgames from "@/assets/boardgames.asset.json";
import sadu from "@/assets/sadu.asset.json";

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
  location: EventLocation;
};
export type Ticket = { id: string; eventId: string; status: "confirmed" | "cancelled" };
export const initialEvents: HawlakEvent[] = [
  {
    id: "pottery",
    title: "Pottery & Clay Workshop",
    titleAr: "ورشة تشكيل الفخار والصلصال",
    category: "Art & Crafts",
    categoryAr: "الفن والحرف",
    date: "Sat, 28 Nov",
    dateAr: "السبت، ٢٨ نوفمبر",
    day: "2026-11-28",
    time: "5:00 PM",
    venue: "Al Jouf Arts Studio",
    location: getDemoLocation("Al Jouf Arts Studio"),
    venueAr: "استوديو الفنون بالجوف",
    distance: "2.1",
    price: 60,
    seats: 8,
    capacity: 20,
    image: pottery.url,
    status: "approved",
    organiser: "Noura Al-Salem",
    description:
      "Shape a bowl on the pottery wheel and explore clay techniques with a local artist. All tools and materials are provided; beginners are welcome.",
    descriptionAr:
      "شكّل وعاءً على دولاب الفخار وتعلّم تقنيات الصلصال مع فنان محلي. جميع الأدوات والمواد مشمولة والمبتدئون مرحب بهم.",
  },
  {
    id: "books",
    title: "Evening Book Club & Reading Circle",
    titleAr: "نادي الكتاب وجلسة القراءة",
    category: "Culture & Reading",
    categoryAr: "الثقافة والقراءة",
    date: "Sun, 29 Nov",
    dateAr: "الأحد، ٢٩ نوفمبر",
    day: "2026-11-29",
    time: "8:00 PM",
    venue: "Public Library",
    location: getDemoLocation("Public Library"),
    venueAr: "المكتبة العامة",
    distance: "1.4",
    price: 0,
    seats: 18,
    capacity: 20,
    image: books.url,
    status: "approved",
    organiser: "Sara Al-Rashid",
    description:
      "Bring a favorite book and join a welcoming reading circle. Share thoughtful reflections with neighbors over tea, with space for young readers and families.",
    descriptionAr:
      "أحضر كتاباً تحبه وانضم إلى جلسة قراءة ودودة. شارك أفكارك مع جيرانك مع كوب شاي، في لقاء مناسب للشباب والأسرة.",
  },
  {
    id: "calligraphy",
    title: "Arabic Calligraphy & Thuluth Basics",
    titleAr: "أساسيات الخط العربي والثلث",
    category: "Art & Crafts",
    categoryAr: "الفن والحرف",
    date: "Mon, 30 Nov",
    dateAr: "الاثنين، ٣٠ نوفمبر",
    day: "2026-11-30",
    time: "6:30 PM",
    venue: "Heritage Cultural Center",
    location: getDemoLocation("Heritage Cultural Center"),
    venueAr: "مركز التراث الثقافي",
    distance: "2.4",
    price: 35,
    seats: 12,
    capacity: 15,
    image: calligraphy.url,
    status: "approved",
    organiser: "Noura Al-Salem",
    description:
      "Learn the graceful proportions of Thuluth script with a local calligrapher. Practice basic strokes and create a personal lettering piece. Pens, ink and paper are included.",
    descriptionAr:
      "تعلّم تناسب حروف الثلث مع خطاط محلي. تدرّب على الخطوط الأساسية واصنع لوحة حروفك الخاصة. الأقلام والحبر والورق مشمولة.",
  },
  {
    id: "ai",
    title: "Intro to AI & Prompting Workshop",
    titleAr: "ورشة مدخل إلى الذكاء الاصطناعي",
    category: "Tech & Innovation",
    categoryAr: "التقنية والابتكار",
    date: "Tue, 1 Dec",
    dateAr: "الثلاثاء، ١ ديسمبر",
    day: "2026-12-01",
    time: "5:30 PM",
    venue: "Innovation Hub",
    location: getDemoLocation("Innovation Hub"),
    venueAr: "مركز الابتكار",
    distance: "3.2",
    price: 0,
    seats: 10,
    capacity: 25,
    image: ai.url,
    status: "approved",
    organiser: "Faisal Al-Hamad",
    description:
      "Explore practical, responsible uses of AI and learn how to write clear prompts. Work through everyday examples with a friendly mentor. Bring a laptop if you have one.",
    descriptionAr:
      "اكتشف الاستخدامات العملية والمسؤولة للذكاء الاصطناعي وتعلّم كتابة طلبات واضحة. جرّب أمثلة يومية مع مدرّب ودود. أحضر حاسوبك إن توفر.",
  },
  {
    id: "walk",
    title: "Morning Desert & Park Walk",
    titleAr: "ممشى الصباح والهواء الطلق",
    category: "Sports & Outdoors",
    categoryAr: "الرياضة والأنشطة الخارجية",
    date: "Wed, 2 Dec",
    dateAr: "الأربعاء، ٢ ديسمبر",
    day: "2026-12-02",
    time: "7:00 AM",
    venue: "Al-Noor Park",
    location: getDemoLocation("Al-Noor Park"),
    venueAr: "حديقة النور",
    distance: "2.6",
    price: 0,
    seats: 22,
    capacity: 30,
    image: walk.url,
    status: "approved",
    organiser: "Abdullah Al-Shammari",
    description:
      "Start your day with fresh air and an easy guided walk through the park. Enjoy the desert scenery with neighbors. Wear comfortable shoes and bring water; families are welcome.",
    descriptionAr:
      "ابدأ يومك بهواء نقي ومشي مريح في الحديقة. استمتع بالمشهد الصحراوي مع جيرانك. ارتدِ حذاءً مريحاً وأحضر الماء، والعائلات مرحب بها.",
  },
  {
    id: "crochet",
    title: "Crochet & Handmade Gifts Session",
    titleAr: "جلسة الكروشيه والأعمال اليدوية",
    category: "Workshops & Learning",
    categoryAr: "الورش والتعلم",
    date: "Thu, 3 Dec",
    dateAr: "الخميس، ٣ ديسمبر",
    day: "2026-12-03",
    time: "4:30 PM",
    venue: "Craft Corner",
    location: getDemoLocation("Craft Corner"),
    venueAr: "ركن الحرف",
    distance: "1.8",
    price: 45,
    seats: 6,
    capacity: 12,
    image: crochet.url,
    status: "approved",
    organiser: "Noura Al-Salem",
    description:
      "Learn simple crochet stitches and make a small handmade gift. A relaxed session for curious beginners, with yarn, hooks and guidance provided.",
    descriptionAr:
      "تعلّم غرز الكروشيه البسيطة واصنع هدية يدوية صغيرة. جلسة مريحة للمبتدئين مع الخيوط والإبر والإرشاد.",
  },
  {
    id: "photo",
    title: "Photography & Lighting Basics",
    titleAr: "أساسيات التصوير الفوتوغرافي والإضاءة",
    category: "Art & Crafts",
    categoryAr: "الفن والحرف",
    date: "Fri, 4 Dec",
    dateAr: "الجمعة، ٤ ديسمبر",
    day: "2026-12-04",
    time: "4:00 PM",
    venue: "Old Town Plaza",
    location: getDemoLocation("Old Town Plaza"),
    venueAr: "ساحة البلدة القديمة",
    distance: "2.9",
    price: 40,
    seats: 9,
    capacity: 16,
    image: photo.url,
    status: "approved",
    organiser: "Noura Al-Salem",
    description:
      "Discover composition and natural light in the old town plaza. Practice with a local photographer and learn to capture everyday details. Phone cameras are welcome.",
    descriptionAr:
      "اكتشف التكوين والإضاءة الطبيعية في ساحة البلدة القديمة. تدرّب مع مصور محلي على التقاط التفاصيل اليومية. كاميرا الهاتف تكفي.",
  },
  {
    id: "robotics",
    title: "Robotics & Microcontroller Lab",
    titleAr: "معمل الروبوتات والأنظمة الذكية",
    category: "Tech & Innovation",
    categoryAr: "التقنية والابتكار",
    date: "Sat, 5 Dec",
    dateAr: "السبت، ٥ ديسمبر",
    day: "2026-12-05",
    time: "3:00 PM",
    venue: "Tech Lab",
    location: getDemoLocation("Tech Lab"),
    venueAr: "معمل التقنية",
    distance: "4.1",
    price: 50,
    seats: 7,
    capacity: 15,
    image: robotics.url,
    status: "approved",
    organiser: "Faisal Al-Hamad",
    description:
      "Build and program a small educational robot with a mentor. Learn about sensors and microcontrollers through hands-on experiments. Equipment is provided; no prior coding experience is required.",
    descriptionAr:
      "ابنِ روبوتاً تعليمياً صغيراً وبرمجه مع مدرّب. تعلّم عن المستشعرات والأنظمة الذكية بتجارب عملية. المعدات مشمولة ولا تحتاج إلى خبرة برمجية.",
  },
  {
    id: "boardgames",
    title: "Weekend Family & Youth Board Games",
    titleAr: "أمسية ألعاب الطاولة للمجتمع",
    category: "Community & Family",
    categoryAr: "المجتمع والأسرة",
    date: "Sun, 6 Dec",
    dateAr: "الأحد، ٦ ديسمبر",
    day: "2026-12-06",
    time: "6:00 PM",
    venue: "Community Lounge",
    location: getDemoLocation("Community Lounge"),
    venueAr: "صالة المجتمع",
    distance: "2.0",
    price: 20,
    seats: 14,
    capacity: 24,
    image: boardgames.url,
    status: "approved",
    organiser: "Sara Al-Rashid",
    description:
      "Meet neighbors over friendly board games that encourage teamwork and creative thinking. A welcoming gathering for families and young people, with games and light refreshments provided.",
    descriptionAr:
      "التقِ بجيرانك مع ألعاب طاولة ودية تشجّع التعاون والتفكير الإبداعي. لقاء مناسب للأسر والشباب مع ألعاب وضيافة خفيفة.",
  },
  {
    id: "sadu",
    title: "Traditional Sadu Weaving & Heritage Talk",
    titleAr: "حياكة السدو ولقاء التراث المحلي",
    category: "Culture & Reading",
    categoryAr: "الثقافة والقراءة",
    date: "Mon, 7 Dec",
    dateAr: "الاثنين، ٧ ديسمبر",
    day: "2026-12-07",
    time: "5:00 PM",
    venue: "Cultural Forum",
    location: getDemoLocation("Cultural Forum"),
    venueAr: "المنتدى الثقافي",
    distance: "3.5",
    price: 0,
    seats: 16,
    capacity: 20,
    image: sadu.url,
    status: "approved",
    organiser: "Noura Al-Salem",
    description:
      "Discover Al Jouf heritage through traditional Sadu patterns and stories. Try a simple weaving technique with a local craftsperson and learn about the meaning behind the geometric designs.",
    descriptionAr:
      "اكتشف تراث الجوف عبر أنماط السدو والقصص المحلية. جرّب تقنية حياكة بسيطة مع حرفي محلي وتعرّف على معاني التصاميم الهندسية.",
  },
];
export const categories = [
  {
    en: "All events",
    ar: "كل الفعاليات",
  },
  {
    en: "Art & Crafts",
    ar: "الفن والحرف",
  },
  {
    en: "Culture & Reading",
    ar: "الثقافة والقراءة",
  },
  {
    en: "Tech & Innovation",
    ar: "التقنية والابتكار",
  },
  {
    en: "Sports & Outdoors",
    ar: "الرياضة والأنشطة الخارجية",
  },
  {
    en: "Workshops & Learning",
    ar: "الورش والتعلم",
  },
  {
    en: "Community & Family",
    ar: "المجتمع والأسرة",
  },
];
export type EventFilters = {
  query?: string;
  category?: string;
  date?: string;
  venue?: string;
  budget?: string;
};
export function isWeekend(day: string) {
  const weekday = new Date(`${day}T12:00:00Z`).getUTCDay();
  return weekday === 5 || weekday === 6;
}
export function filterEvents(events: HawlakEvent[], filters: EventFilters) {
  const {
    query = "",
    category = "All events",
    date = "all",
    venue = "all",
    budget = "all",
  } = filters;
  return events.filter(
    (e) =>
      e.status === "approved" &&
      (category === "All events" || e.category === category) &&
      (venue === "all" || e.venue === venue) &&
      (budget === "all" || (budget === "free" ? e.price === 0 : e.price > 0)) &&
      (date === "all" || (date === "weekend" ? isWeekend(e.day) : e.day === date)) &&
      `${e.title} ${e.titleAr} ${e.venue} ${e.venueAr} ${e.category} ${e.categoryAr}`
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
  );
}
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
