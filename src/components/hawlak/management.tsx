import { getDemoLocation } from "@/lib/hawlak-locations";
import { Link, useNavigate } from "@tanstack/react-router";
import { CalendarDays, Plus, Check, ClipboardList, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useHawlak } from "./context";
import { categories, type HawlakEvent } from "@/lib/hawlak-data";
import { toast } from "sonner";
export function Management({ mode }: { mode: "organiser" | "requests" | "all" }) {
  const a = useHawlak();
  const allowed = mode === "organiser" ? a.role === "organiser" : a.role === "admin";
  const events = a.events.filter((e) =>
    mode === "organiser"
      ? e.organiser === "Noura Al-Salem"
      : mode === "requests"
        ? e.status === "pending"
        : true,
  );
  if (!allowed)
    return (
      <main className="container page-content">
        <div className="empty-state">
          <Info />
          <h1>
            {a.t("Switch your demo role to view this page", "بدّل دور التجربة لعرض هذه الصفحة")}
          </h1>
          <p>
            {a.t("Use the role selector in the top bar.", "استخدم محدد الدور في الشريط العلوي.")}
          </p>
        </div>
      </main>
    );
  return (
    <main className="container page-content">
      <div className="page-heading flex justify-between items-center gap-3">
        <div>
          <h1>
            {a.t(
              mode === "organiser"
                ? "My Events"
                : mode === "requests"
                  ? "Event Requests"
                  : "All Events",
              mode === "organiser"
                ? "فعالياتي"
                : mode === "requests"
                  ? "طلبات الفعاليات"
                  : "كل الفعاليات",
            )}
          </h1>
          <p>
            {a.t(
              mode === "organiser"
                ? "Good experiences start with you."
                : mode === "requests"
                  ? "A little care before each experience goes live."
                  : "Every experience in the Al Jouf community.",
              mode === "organiser"
                ? "التجارب الجميلة تبدأ بك."
                : mode === "requests"
                  ? "مراجعة بعناية قبل نشر كل تجربة."
                  : "كل تجارب مجتمع الجوف.",
            )}
          </p>
        </div>
        {mode === "organiser" && (
          <Button asChild>
            <Link to="/create-event">
              <Plus />
              {a.t("Create Event", "إنشاء فعالية")}
            </Link>
          </Button>
        )}
      </div>
      <div className="stat-grid">
        <div className="stat">
          <strong>{events.length}</strong>
          <p>
            {a.t(
              mode === "requests" ? "Awaiting review" : "Total events",
              mode === "requests" ? "بانتظار المراجعة" : "إجمالي الفعاليات",
            )}
          </p>
        </div>
        <div className="stat">
          <strong>
            {
              a.events.filter(
                (e) =>
                  e.status === "approved" &&
                  (mode !== "organiser" || e.organiser === "Noura Al-Salem"),
              ).length
            }
          </strong>
          <p>{a.t("Published experiences", "تجارب منشورة")}</p>
        </div>
        <div className="stat">
          <strong>
            {a.events
              .filter((e) => mode !== "organiser" || e.organiser === "Noura Al-Salem")
              .reduce((sum, e) => sum + e.capacity - e.seats, 0)}
          </strong>
          <p>{a.t("Community registrations", "تسجيلات المجتمع")}</p>
        </div>
      </div>
      {events.length ? (
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>{a.t("Event / Organiser", "الفعالية / المنظّم")}</th>
                <th>{a.t("Date & Venue", "التاريخ والمكان")}</th>
                <th>{a.t("Price / Capacity", "السعر / السعة")}</th>
                <th>{a.t("Status", "الحالة")}</th>
                <th>{a.t("Action", "الإجراء")}</th>
              </tr>
            </thead>
            <tbody>
              {events.map((e) => (
                <tr key={e.id}>
                  <td>
                    <strong>{a.t(e.title, e.titleAr)}</strong>
                    <small>
                      {a.t(
                        e.organiser,
                        e.organiser === "Noura Al-Salem" ? "نورة السالم" : e.organiser,
                      )}{" "}
                      · {a.t(e.category, e.categoryAr)}
                    </small>
                  </td>
                  <td>
                    {a.t(e.date, e.dateAr)}
                    <small>{a.t(e.venue, e.venueAr)}</small>
                  </td>
                  <td>
                    {e.price ? `${e.price} ${a.t("SAR", "ر.س")}` : a.t("Free", "مجانية")}
                    <small>
                      {e.capacity} {a.t("seats", "مقعد")}
                    </small>
                  </td>
                  <td>
<span className={`badge ${e.status === "pending" ? "pending" : e.status === "rejected" ? "!bg-red-100 !text-red-700 !border-red-200" : "approved"}`}>  {a.t(
    e.status === "pending"
      ? "Pending Admin Approval"
      : e.status === "rejected"
      ? "Rejected by Admin"
      : "Approved by Admin",
    e.status === "pending"
      ? "بانتظار موافقة المشرف"
      : e.status === "rejected"
      ? "مرفوضة من المشرف"
      : "معتمدة من المشرف"
  )}
</span>
                  </td>
                  <td>
                    {mode === "requests" ? (
<div className="flex items-center gap-2">        <Button
          size="sm"
          onClick={() => {
            a.approve(e.id);
            toast.success(
              a.t(
                "Event approved. Now live on Discover.",
                "تم اعتماد الفعالية. تظهر الآن في صفحة الاكتشاف"
              )
            );
          }}
        >
          <Check />
          {a.t("Approve", "اعتماد")}
        </Button>
        <Button
          size="sm"
          variant="outline"
          onClick={() => {
            if (typeof a.reject === "function") {
              a.reject(e.id);
            } else if (typeof a.updateStatus === "function") {
              a.updateStatus(e.id, "rejected");
            }
            toast.error(
              a.t(
                "Event rejected.",
                "تم رفض الفعالية."
              )
            );
          }}
        >
          {a.t("Reject", "رفض")}
        </Button>
     </div>
                    ) : e.status === "pending" && mode === "organiser" ? (
                      <span
                        title={a.t(
                          "Awaiting admin review before publishing",
                          "بانتظار مراجعة المشرف قبل النشر",
                        )}
                      >
                        <Button disabled variant="outline" size="sm">
                          {a.t("Manage event", "إدارة الفعالية")}
                        </Button>
                        <small>
                          {a.t(
                            "Awaiting admin review before publishing",
                            "بانتظار مراجعة المشرف قبل النشر",
                          )}
                        </small>
                      </span>
                    ) : (
                      <Button size="sm" variant="outline" asChild>
                        <Link to="/events/$eventId" params={{ eventId: e.id }}>
                          {a.t(
                            mode === "organiser" ? "Manage event" : "View event",
                            mode === "organiser" ? "إدارة الفعالية" : "عرض الفعالية",
                          )}
                        </Link>
                      </Button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="empty-state">
          <ClipboardList />
          <h3>{a.t("All caught up", "كل شيء مكتمل")}</h3>
          <p>{a.t("There are no pending event requests.", "لا توجد طلبات فعاليات معلّقة.")}</p>
        </div>
      )}
    </main>
  );
}
export function CreateEvent() {
  const a = useHawlak();
  const navigate = useNavigate();
  if (a.role !== "organiser")
    return (
      <main className="container page-content">
        <div className="empty-state">
          <h1>
            {a.t("Switch to Organiser to create an event", "بدّل إلى دور المنظّم لإنشاء فعالية")}
          </h1>
        </div>
      </main>
    );
  function submit(form: HTMLFormElement) {
    const f = new FormData(form);
    const get = (k: string) => String(f.get(k) ?? "");
    const category = categories.find((c) => c.en === get("category"));
    const date = get("date");
    const formatted = new Date(`${date}T12:00:00`).toLocaleDateString("en-US", {
      weekday: "short",
      day: "numeric",
      month: "short",
    });
    const arDate = new Date(`${date}T12:00:00`).toLocaleDateString("ar-SA", {
      weekday: "long",
      day: "numeric",
      month: "long",
      calendar: "gregory",
    });
    const capacity = Number(get("capacity"));
    const time = get("time").split(":");
    const hour = Number(time[0]);
    const event: HawlakEvent = {
      id: `event-${Date.now()}`,
      title: get("title"),
      titleAr: get("title"),
      category: category?.en ?? "Art & Crafts",
      categoryAr: category?.ar ?? "الفن والحرف",
      date: formatted,
      dateAr: arDate,
      time: `${hour % 12 || 12}:${time[1] ?? "00"} ${hour >= 12 ? "PM" : "AM"}`,
      venue: get("venue"),
      location: getDemoLocation(get("venue")),
      venueAr: get("venue"),
      distance: "1.8",
      price: Number(get("price")),
      capacity,
      seats: capacity,
      image: a.events.find((e) => e.category === category?.en)?.image ?? a.events[0]?.image ?? "",
      status: "pending",
      organiser: "Noura Al-Salem",
      description: get("description"),
      descriptionAr: get("description"),
      day: date,
    };
    a.propose(event);
    toast.success(a.t("Proposal submitted for admin approval", "تم إرسال المقترح لموافقة المشرف"));
    navigate({ to: "/my-events" });
  }
  return (
    <main className="container page-content">
      <div className="form-panel">
        <div className="page-heading">
          <h1>{a.t("Create something worth showing up for.", "اصنع تجربة تستحق الحضور.")}</h1>
          <p>
            {a.t(
              "Tell us about your event. We’ll review it before it goes live.",
              "أخبرنا عن فعاليتك. سنراجعها قبل نشرها.",
            )}
          </p>
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            submit(e.currentTarget);
          }}
        >
          <div className="form-grid">
            <label className="form-field wide">
              {a.t("Event title", "عنوان الفعالية")}
              <input
                name="title"
                required
                placeholder={a.t("Give your experience a name", "اختر اسماً لتجربتك")}
                maxLength={100}
              />
            </label>
            <label className="form-field wide">
              {a.t("Category", "الفئة")}
              <select name="category">
                {categories.slice(1).map((c) => (
                  <option key={c.en} value={c.en}>
                    {a.t(c.en, c.ar)}
                  </option>
                ))}
              </select>
            </label>
            <label className="form-field wide">
              {a.t("Description", "الوصف")}
              <textarea
                name="description"
                required
                placeholder={a.t("What can people look forward to?", "ماذا ينتظر المشاركين؟")}
              />
            </label>
            <label className="form-field">
              {a.t("Date", "التاريخ")}
              <input type="date" name="date" required />
            </label>
            <label className="form-field">
              {a.t("Time", "الوقت")}
              <input type="time" name="time" required />
            </label>
            <label className="form-field wide">
              {a.t("Venue / Place", "المكان")}
              <input
                name="venue"
                required
                placeholder={a.t("Where will you meet?", "أين سيكون اللقاء؟")}
              />
            </label>
            <label className="form-field">
              {a.t("Price (SAR, 0 for Free)", "السعر (ر.س، ٠ للمجانية)")}
              <input name="price" type="number" min="0" step="1" defaultValue="0" required />
            </label>
            <label className="form-field">
              {a.t("Seat capacity", "عدد المقاعد")}
              <input name="capacity" type="number" min="1" max="1000" defaultValue="20" required />
            </label>
          </div>
          <div className="info-notice mt-6">
            <CalendarDays />
            {a.t(
              "Your event will be visible to participants after admin approval.",
              "ستظهر فعاليتك للمشاركين بعد موافقة المشرف.",
            )}
          </div>
          <div className="form-actions">
            <Button variant="outline" type="button" asChild>
              <Link to="/my-events">{a.t("Cancel", "إلغاء")}</Link>
            </Button>
            <Button type="submit">{a.t("Submit for approval", "إرسال للموافقة")}</Button>
          </div>
        </form>
      </div>
    </main>
  );
}
