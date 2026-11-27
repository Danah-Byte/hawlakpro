import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Link } from "@tanstack/react-router";
import L from "leaflet";
import {
  Search,
  MapPin,
  CalendarDays,
  X,
  Plus,
  Minus,
  Scan,
  Palette,
  BookOpen,
  Cpu,
  Dumbbell,
  GraduationCap,
  Users,
  Shapes,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useHawlak } from "./context";
import { categories, filterEvents } from "@/lib/hawlak-data";
import { cityCenter } from "@/lib/hawlak-locations";
const categoryIcons: Record<string, typeof Palette> = {
  "Art & Crafts": Palette,
  "Culture & Reading": BookOpen,
  "Tech & Innovation": Cpu,
  "Sports & Outdoors": Dumbbell,
  "Workshops & Learning": GraduationCap,
  "Community & Family": Users,
};
type Pin = { id: string; element: HTMLElement };
export default function InteractiveMap() {
  const a = useHawlak();
  const canvas = useRef<HTMLDivElement>(null);
  const map = useRef<L.Map | null>(null);
  const markers = useRef<L.Marker[]>([]);
  const [pins, setPins] = useState<Pin[]>([]);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All events");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [tileError, setTileError] = useState(false);
  const events = filterEvents(a.events, { query, category });
  const selected = events.find((e) => e.id === selectedId);
  useEffect(() => {
    if (!canvas.current) return;
    const instance = L.map(canvas.current, {
      zoomControl: false,
      attributionControl: false,
      minZoom: 9,
      maxZoom: 19,
    }).setView([cityCenter.lat, cityCenter.lng], 13);
    map.current = instance;
    const tiles = L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution:
        '© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap contributors</a>',
      maxZoom: 19,
    });
    tiles.on("tileerror", () => setTileError(true));
    tiles.addTo(instance);
    L.control.attribution({ position: "bottomright", prefix: false }).addTo(instance);
    const observer = new ResizeObserver(() => instance.invalidateSize());
    observer.observe(canvas.current);
    return () => {
      observer.disconnect();
      instance.remove();
      map.current = null;
    };
  }, []);
  // Only rebuild marker containers when event data or filters change, not selection or language.
  useEffect(() => {
    const instance = map.current;
    if (!instance) return;
    markers.current.forEach((m) => m.remove());
    const next = filterEvents(a.events, { query, category });
    const containers: Pin[] = [];
    markers.current = next.map((event) => {
      const element = document.createElement("div");
      const marker = L.marker([event.location.lat, event.location.lng], {
        icon: L.divIcon({
          html: element,
          className: "hawlak-map-marker",
          iconSize: [74, 42],
          iconAnchor: [37, 42],
        }),
        keyboard: false,
      }).addTo(instance);
      containers.push({ id: event.id, element });
      return marker;
    });
    setPins(containers);
    return () => {
      markers.current.forEach((m) => m.remove());
      markers.current = [];
    };
  }, [a.events, query, category]);
  useEffect(() => {
    const instance = map.current;
    const event = a.events.find((e) => e.id === selectedId);
    if (!instance || !event) return;
    const small = window.matchMedia("(max-width:760px)").matches;
    const point = instance.project([event.location.lat, event.location.lng], instance.getZoom());
    const offset = small ? L.point(0, 120) : L.point(a.lang === "ar" ? 170 : -170, 0);
    instance.panTo(instance.unproject(point.add(offset), instance.getZoom()), {
      animate: !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    });
  }, [selectedId, a.lang, a.events]);
  function resetView() {
    const instance = map.current;
    if (!instance) return;
    setSelectedId(null);
    if (events.length)
      instance.fitBounds(L.latLngBounds(events.map((e) => [e.location.lat, e.location.lng])), {
        padding: [70, 70],
        maxZoom: 14,
      });
    else instance.setView([cityCenter.lat, cityCenter.lng], 13);
  }
  return (
    <main className="map-page" aria-label={a.t("Al Jouf event map", "خريطة فعاليات الجوف")}>
      <section className="map-filter-bar">
        <div className="map-filter-top">
          <div className="map-title">
            <MapPin />
            <h1>{a.t("Around Al Jouf", "حول الجوف")}</h1>
            <span className="map-demo-badge">{a.t("Demo locations", "مواقع تجريبية")}</span>
          </div>
          <label className="map-search">
            <Search />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label={a.t("Search map events", "البحث عن فعاليات الخريطة")}
              placeholder={a.t("Search events or places…", "ابحث عن فعالية أو مكان…")}
            />
            {query && (
              <Button
                variant="ghost"
                size="icon"
                aria-label={a.t("Clear search", "مسح البحث")}
                onClick={() => setQuery("")}
              >
                <X />
              </Button>
            )}
          </label>
        </div>
        <div className="map-category-row">
          {categories.map((c) => {
            const Icon = categoryIcons[c.en] ?? Shapes;
            return (
              <Button
                key={c.en}
                variant={category === c.en ? "default" : "outline"}
                className="category-button"
                onClick={() => {
                  setCategory(c.en);
                  setSelectedId(null);
                }}
              >
                <Icon />
                {a.t(c.en, c.ar)}
              </Button>
            );
          })}
        </div>
      </section>
      <div className="map-stage">
        <div
          ref={canvas}
          className="map-canvas"
          aria-label={a.t("Interactive city map", "خريطة المدينة التفاعلية")}
        />
        <div className="map-result-label">
          <span className="map-result-dot" />
          {a.t(`${events.length} events around you`, `${events.length} فعاليات حولك`)}
        </div>
        <div className="map-tools">
          <Button
            variant="outline"
            size="icon"
            aria-label={a.t("Zoom in", "تكبير")}
            title={a.t("Zoom in", "تكبير")}
            onClick={() => map.current?.zoomIn()}
          >
            <Plus />
          </Button>
          <Button
            variant="outline"
            size="icon"
            aria-label={a.t("Zoom out", "تصغير")}
            title={a.t("Zoom out", "تصغير")}
            onClick={() => map.current?.zoomOut()}
          >
            <Minus />
          </Button>
          <Button
            variant="outline"
            size="icon"
            aria-label={a.t("Show all matching events", "عرض كل الفعاليات المطابقة")}
            title={a.t("Show all matching events", "عرض كل الفعاليات المطابقة")}
            onClick={resetView}
          >
            <Scan />
          </Button>
        </div>
        {pins.map((pin) => {
          const event = events.find((e) => e.id === pin.id);
          if (!event) return null;
          const Icon = categoryIcons[event.category] ?? MapPin;
          return createPortal(
            <Button
              variant="outline"
              className={`map-pin ${selected?.id === event.id ? "selected" : ""}`}
              aria-label={a.t(`Preview ${event.title}`, `معاينة ${event.titleAr}`)}
              aria-pressed={selected?.id === event.id}
              onClick={() => setSelectedId(event.id)}
            >
              <Icon />
              <span>{event.price ? event.price : a.t("Free", "مجانية")}</span>
            </Button>,
            pin.element,
            pin.id,
          );
        })}
        {!events.length && (
          <div className="map-empty">
            <Search />
            <h2>{a.t("No matching events", "لا توجد فعاليات مطابقة")}</h2>
            <Button
              variant="outline"
              onClick={() => {
                setQuery("");
                setCategory("All events");
              }}
            >
              {a.t("Clear filters", "مسح التصفية")}
            </Button>
          </div>
        )}
        {tileError && (
          <div className="map-tile-notice" role="status">
            {a.t(
              "Some map tiles could not load. Event pins are still available.",
              "تعذّر تحميل بعض أجزاء الخريطة. مواقع الفعاليات ما زالت متاحة.",
            )}
          </div>
        )}
        {selected && (
          <aside
            className="map-preview"
            aria-label={a.t("Event preview", "معاينة الفعالية")}
            key={selected.id}
          >
            <div className="map-preview-image">
              <img src={selected.image} alt={a.t(selected.title, selected.titleAr)} />
              <span className="image-badge">{a.t(selected.category, selected.categoryAr)}</span>
              <Button
                variant="ghost"
                size="icon"
                className="map-preview-close"
                aria-label={a.t("Close event preview", "إغلاق معاينة الفعالية")}
                onClick={() => setSelectedId(null)}
              >
                <X />
              </Button>
            </div>
            <div className="map-preview-content">
              <h2>{a.t(selected.title, selected.titleAr)}</h2>
              <div className="meta-line">
                <CalendarDays />
                {a.t(selected.date, selected.dateAr)} ·{" "}
                {a.t(selected.time, selected.time.replace("PM", "م").replace("AM", "ص"))}
              </div>
              <div className="meta-line">
                <MapPin />
                {a.t(selected.venue, selected.venueAr)}
                <span className="distance">
                  {selected.distance} {a.t("km", "كم")}
                </span>
              </div>
              <div className="map-preview-price">
                <span className="price">
                  {selected.price ? (
                    <>
                      <span className="currency">{a.t("SAR", "ر.س")}</span>
                      {selected.price}
                    </>
                  ) : (
                    a.t("Free", "مجانية")
                  )}
                </span>
                <span>{a.t(`${selected.seats} seats left`, `${selected.seats} مقعد متاح`)}</span>
              </div>
              <Button asChild className="map-preview-cta">
                <Link to="/events/$eventId" params={{ eventId: selected.id }}>
                  {a.t("View Details & Register", "عرض التفاصيل والتسجيل")}
                  <ArrowRight className="rtl-arrow" />
                </Link>
              </Button>
            </div>
          </aside>
        )}
      </div>
    </main>
  );
}
