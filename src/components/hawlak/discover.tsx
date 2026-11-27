import { Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  Search,
  MapPin,
  CalendarDays,
  ArrowRight,
  Bookmark,
  Sparkles,
  Palette,
  Dumbbell,
  Cpu,
  BookOpen,
  Music2,
  Shapes,
  SlidersHorizontal,
  ChevronDown,
  Users,
  Clock3,
  Flame,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { categories, type HawlakEvent } from "@/lib/hawlak-data";
import { useHawlak } from "./context";
import { LocationLabel } from "./shell";
export function EventCard({ event }: { event: HawlakEvent }) {
  const a = useHawlak();
  const saved = a.saved.includes(event.id);
  return (
    <article className="event-card">
      <div className="event-image-wrap">
        <Link
          to="/events/$eventId"
          params={{ eventId: event.id }}
          aria-label={a.t(event.title, event.titleAr)}
        >
          <img className="event-image" src={event.image} alt={a.t(event.title, event.titleAr)} />
        </Link>
        <span className="image-badge">{a.t(event.category, event.categoryAr)}</span>
        <Button
          className="save-button"
          variant="ghost"
          data-saved={saved}
          aria-label={a.t(
            `${saved ? "Unsave" : "Save"} ${event.title}`,
            `${saved ? "إلغاء حفظ" : "حفظ"} ${event.titleAr}`,
          )}
          title={a.t("Save event", "حفظ الفعالية")}
          onClick={() => a.toggleSave(event.id)}
        >
          <Bookmark fill={saved ? "currentColor" : "none"} />
        </Button>
      </div>
      <div className="event-content">
        <Link className="event-title-link" to="/events/$eventId" params={{ eventId: event.id }}>
          <h3>{a.t(event.title, event.titleAr)}</h3>
        </Link>
        <div className="meta-line">
          <CalendarDays />
          <span>
            {a.t(event.date, event.dateAr)} <span className="mx-1">·</span>{" "}
            {a.t(event.time, event.time.replace("PM", "م"))}
          </span>
        </div>
        <div className="meta-line">
          <MapPin />
          {a.t(event.venue, event.venueAr)}
          <span className="distance">
            {event.distance} {a.t("km away", "كم")}
          </span>
        </div>
        <div className="event-price-row">
          <div>
            <div className="price">
              {event.price > 0 ? (
                <>
                  <span className="currency">{a.t("SAR", "ر.س")}</span>
                  {event.price}
                </>
              ) : (
                a.t("Free", "مجانية")
              )}
            </div>
            <div className="per-person">
              {a.t(
                event.price ? "per person" : "A little time, a lot of connection",
                event.price ? "للشخص" : "وقت جميل وعلاقات جديدة",
              )}
            </div>
          </div>
          <Link to="/events/$eventId" params={{ eventId: event.id }}>
            {a.t("View event", "عرض الفعالية")}
            <ArrowRight className="rtl-arrow" />
          </Link>
        </div>
        <div className="seat-footer">
          <div className="seat-text">
            <span>
              {a.t(
                `${event.seats} of ${event.capacity} seats left`,
                `${event.seats} من ${event.capacity} مقعد متاح`,
              )}
            </span>
            {event.seats <= 8 ? (
              <span className="urgent">
                <Flame />
                {a.t("Filling fast", "المقاعد محدودة")}
              </span>
            ) : (
              <span>{a.t("Registration open", "التسجيل مفتوح")}</span>
            )}
          </div>
          <div className="seat-bar">
            <progress value={event.capacity - event.seats} max={event.capacity} />
          </div>
        </div>
      </div>
    </article>
  );
}
export function Discover() {
  const a = useHawlak();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All events");
  const [date, setDate] = useState("all");
  const [venue, setVenue] = useState("all");
  const [budget, setBudget] = useState("all");
  const [sort, setSort] = useState("recommended");
  const icons = [Shapes, Palette, Dumbbell, Cpu, BookOpen, Palette, Music2];
  let events = a.events.filter(
    (e) =>
      e.status === "approved" &&
      (category === "All events" ||
        e.category === category ||
        (category === "Art" && e.id === "pottery")) &&
      (venue === "all" || e.venue === venue) &&
      (budget === "all" || (budget === "free" ? e.price === 0 : e.price > 0)) &&
      (date === "all" ||
        (date === "weekend"
          ? ["pottery", "photo", "calligraphy"].includes(e.id)
          : e.day === date)) &&
      `${e.title} ${e.titleAr} ${e.venue} ${e.venueAr} ${e.category}`
        .toLowerCase()
        .includes(query.toLowerCase()),
  );
  events = [...events].sort((x, y) =>
    sort === "price"
      ? x.price - y.price
      : sort === "date"
        ? x.day.localeCompare(y.day)
        : Number(a.interests.includes(y.category)) - Number(a.interests.includes(x.category)),
  );
  return (
    <main className="container">
      <section className="intro">
        <LocationLabel />
        <div className="intro-line">
          <div>
            <h1>{a.t("Good things happen around you.", "أشياء جميلة تحدث حولك.")}</h1>
            <p>
              {a.t(
                "Discover local experiences, meet your people, and make a little room for something new.",
                "اكتشف تجارب قريبة، والتقِ بمن يشبهك، وافسح مجالاً لشيء جديد.",
              )}
            </p>
          </div>
          <span className="edition">
            <CalendarDays />
            {a.t("THE NOVEMBER EDITION", "فعاليات نوفمبر")}
          </span>
        </div>
      </section>
      <form className="search-row" onSubmit={(e) => e.preventDefault()}>
        <Search />
        <input
          aria-label={a.t("Search events", "البحث عن الفعاليات")}
          placeholder={a.t(
            "Search events, experiences, or places...",
            "ابحث عن فعالية أو تجربة أو مكان...",
          )}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <span className="search-location">
          <MapPin />
          {a.t("Al Jouf", "الجوف")}
          <ChevronDown />
        </span>
        <Button type="submit">{a.t("Find events", "ابحث")}</Button>
      </form>
      <section className="filter-area">
        <div className="category-row">
          {categories.map((c, i) => {
            const Icon = icons[i] ?? Shapes;
            return (
              <Button
                key={c.en}
                className="category-button"
                variant={category === c.en ? "default" : "outline"}
                onClick={() => setCategory(c.en)}
              >
                <Icon />
                {a.t(c.en, c.ar)}
              </Button>
            );
          })}
        </div>
        <div className="secondary-filters">
          <div className="filter-selects">
            <label className="filter-control">
              <CalendarDays />
              <select
                aria-label={a.t("Date filter", "تصفية التاريخ")}
                value={date}
                onChange={(e) => setDate(e.target.value)}
              >
                <option value="all">{a.t("Any date", "أي تاريخ")}</option>
                <option value="weekend">{a.t("Weekend", "نهاية الأسبوع")}</option>
                {a.events
                  .filter((e) => e.status === "approved")
                  .map((e) => (
                    <option key={e.id} value={e.day}>
                      {a.t(e.date, e.dateAr)}
                    </option>
                  ))}
              </select>
            </label>
            <label className="filter-control">
              <MapPin />
              <select
                aria-label={a.t("Venue filter", "تصفية المكان")}
                value={venue}
                onChange={(e) => setVenue(e.target.value)}
              >
                <option value="all">{a.t("All places", "كل الأماكن")}</option>
                {[...new Set(a.events.map((e) => e.venue))].map((v) => (
                  <option key={v} value={v}>
                    {a.t(v, a.events.find((e) => e.venue === v)?.venueAr ?? v)}
                  </option>
                ))}
              </select>
            </label>
            <label className="filter-control">
              <SlidersHorizontal />
              <select
                aria-label={a.t("Budget filter", "تصفية الميزانية")}
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
              >
                <option value="all">{a.t("Any budget", "أي ميزانية")}</option>
                <option value="free">{a.t("Free", "مجانية")}</option>
                <option value="paid">{a.t("Paid", "مدفوعة")}</option>
              </select>
            </label>
          </div>
          <span className="result-count">
            {a.t(
              `${events.length} experiences to make your week`,
              `${events.length} تجارب لتجعل أسبوعك أجمل`,
            )}
          </span>
        </div>
      </section>
      <div className="section-heading">
        <div>
          <h2>
            <Sparkles />
            {a.t("Suggested for you", "مقترحة لك")}
          </h2>
          <p>
            {a.t(
              "A few local favorites, and a new story waiting to happen.",
              "تجارب محلية مميزة وقصة جديدة تنتظرك.",
            )}
          </p>
        </div>
        <label className="sort-control">
          {a.t("Sort by:", "ترتيب:")}
          <select
            aria-label={a.t("Sort events", "ترتيب الفعاليات")}
            value={sort}
            onChange={(e) => setSort(e.target.value)}
          >
            <option value="recommended">{a.t("Recommended", "المقترحة")}</option>
            <option value="date">{a.t("Date", "التاريخ")}</option>
            <option value="price">{a.t("Price: low to high", "السعر: الأقل")}</option>
          </select>
        </label>
      </div>
      <div className="events-grid">
        {events.map((e) => (
          <EventCard key={e.id} event={e} />
        ))}
        {!events.length && (
          <div className="empty-state">
            <Search />
            <h3>{a.t("No events found", "لا توجد فعاليات")}</h3>
            <p>
              {a.t(
                "Try another interest or a different date.",
                "جرّب اهتماماً آخر أو تاريخاً مختلفاً.",
              )}
            </p>
            <Button
              variant="outline"
              onClick={() => {
                setQuery("");
                setCategory("All events");
                setDate("all");
                setVenue("all");
                setBudget("all");
              }}
            >
              {a.t("Clear filters", "مسح التصفية")}
            </Button>
          </div>
        )}
      </div>
      <section className="community-band">
        <div className="community-label">
          <span className="community-icon">
            <Users className="size-5" />
          </span>
          <div>
            <h3>
              {a.t("Have something to bring to the neighborhood?", "لديك شيء جميل تقدّمه لمجتمعك؟")}
            </h3>
            <p>
              {a.t(
                "Share your craft, start a conversation, or bring people together.",
                "شارك مهارتك، ابدأ حواراً، واجمع الناس حول تجربة جديدة.",
              )}
            </p>
          </div>
        </div>
        <Button
          variant="outline"
          onClick={() => {
            a.setRole("organiser");
          }}
          asChild
        >
          <Link to="/create-event">
            {a.t("Host an event", "نظّم فعالية")}
            <ArrowRight className="rtl-arrow" />
          </Link>
        </Button>
      </section>
    </main>
  );
}
