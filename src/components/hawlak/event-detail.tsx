import { Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  ArrowLeft,
  CalendarDays,
  MapPin,
  Users,
  Bookmark,
  ShieldCheck,
  Check,
  Info,
  Ticket,
  Bell,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { useHawlak } from "./context";
import { toast } from "sonner";
export function EventDetail({ eventId }: { eventId: string }) {
  const a = useHawlak();
  const event = a.events.find((e) => e.id === eventId);
  const [booking, setBooking] = useState(false);
  const [success, setSuccess] = useState(false);
  const booked = a.tickets.some((t) => t.eventId === eventId && t.status === "confirmed");
  if (!event)
    return (
      <main className="container page-content">
        <div className="empty-state">
          <h1>{a.t("Event not found", "الفعالية غير موجودة")}</h1>
          <Link to="/">{a.t("Back to Discover", "العودة للاكتشاف")}</Link>
        </div>
      </main>
    );
  const canManage =
    a.role === "organiser" && event.organiser === "Noura Al-Salem" && event.status === "approved";
  if (event.status === "pending" && a.role === "student")
    return (
      <main className="container page-content">
        <div className="empty-state">
          <h1>{a.t("This event is not published yet", "هذه الفعالية لم تُنشر بعد")}</h1>
          <Link to="/">{a.t("Back to Discover", "العودة للاكتشاف")}</Link>
        </div>
      </main>
    );
  return (
    <main className="container page-content">
      <Link
        className="back-link"
        to={a.role === "student" ? "/" : a.role === "organiser" ? "/my-events" : "/all-events"}
      >
        <ArrowLeft className="rtl-arrow" />
        {a.t(
          a.role === "student" ? "Back to Discover" : "Back to events",
          a.role === "student" ? "العودة للاكتشاف" : "العودة للفعاليات",
        )}
      </Link>
      <div className="detail-grid">
        <div className="detail-body">
          <img className="detail-image" src={event.image} alt={a.t(event.title, event.titleAr)} />
          <div className="detail-category">
            <span className="badge">{a.t(event.category, event.categoryAr)}</span>
          </div>
          <h1>{a.t(event.title, event.titleAr)}</h1>
          <div className="meta-line">
            <Users />
            {a.t("Hosted by", "تنظيم")}{" "}
            {a.t(
              event.organiser,
              event.organiser === "Noura Al-Salem" ? "نورة السالم" : event.organiser,
            )}
          </div>
          <h2>{a.t("A little about the experience", "عن التجربة")}</h2>
          <p>{a.t(event.description, event.descriptionAr)}</p>
          <h2>{a.t("Where we’ll meet", "مكان اللقاء")}</h2>
          <div className="meta-line">
            <MapPin />
            {a.t(event.venue, event.venueAr)} · {a.t("Al Jouf", "الجوف")} · {event.distance}{" "}
            {a.t("km away", "كم")}
          </div>
          <div className="policy-box">
            <strong className="flex items-center gap-2">
              <ShieldCheck className="size-4" />
              {a.t("Plans change. We understand.", "نفهم أن الخطط قد تتغيّر.")}
            </strong>
            <p>
              {a.t(
                "Cancel up to 24h before the event for a full refund",
                "يمكنك الإلغاء حتى ٢٤ ساعة قبل الفعالية لاسترداد كامل المبلغ",
              )}
            </p>
          </div>
        </div>
        <aside className="booking-card">
          <span className={`badge ${event.status === "pending" ? "pending" : ""}`}>
            {a.t(
              event.status === "pending"
                ? "Pending Admin Approval"
                : a.role === "student"
                  ? "Registration Open"
                  : "Approved by Admin",
              event.status === "pending"
                ? "بانتظار موافقة المشرف"
                : a.role === "student"
                  ? "التسجيل مفتوح"
                  : "معتمدة من المشرف",
            )}
          </span>
          <div className="price mt-5">
            {event.price ? (
              <>
                <span className="currency">{a.t("SAR", "ر.س")}</span>
                {event.price}
              </>
            ) : (
              a.t("Free", "مجانية")
            )}
          </div>
          <p className="text-xs text-muted-foreground mt-2">
            {a.t(
              event.price ? "per person · materials included" : "No fee, just good company",
              event.price ? "للشخص · المواد مشمولة" : "مجاناً، فقط صحبة جميلة",
            )}
          </p>
          <div className="meta-line">
            <CalendarDays />
            {a.t(event.date, event.dateAr)} ·{" "}
            {a.t(event.time, event.time.replace("PM", "م").replace("AM", "ص"))}
          </div>
          <div className="meta-line">
            <MapPin />
            {a.t(event.venue, event.venueAr)}
          </div>
          <div className="seat-footer">
            <div className="seat-text">
              {a.t(
                `${event.seats} of ${event.capacity} seats left`,
                `${event.seats} من ${event.capacity} مقعد متاح`,
              )}
            </div>
            <div className="seat-bar">
              <progress value={event.capacity - event.seats} max={event.capacity} />
            </div>
          </div>
          {a.role === "student" ? (
            <>
              <Button
                disabled={booked || event.seats === 0}
                onClick={() => {
                  setSuccess(false);
                  setBooking(true);
                }}
              >
                {booked ? <Check /> : <Ticket />}
                {a.t(
                  booked ? "You’re registered" : event.seats === 0 ? "Sold out" : "Register Now",
                  booked ? "أنت مسجّل" : event.seats === 0 ? "اكتملت المقاعد" : "سجّل الآن",
                )}
              </Button>
              <Button
                variant="outline"
                onClick={() => {
                  a.toggleSave(event.id);
                  toast.success(
                    a.t(
                      a.saved.includes(event.id)
                        ? "Event removed from saved tickets"
                        : "Event saved to My Tickets",
                      a.saved.includes(event.id)
                        ? "تم إلغاء حفظ الفعالية"
                        : "تم حفظ الفعالية في تذاكري",
                    ),
                  );
                }}
              >
                <Bookmark />
                {a.t(
                  a.saved.includes(event.id) ? "Saved to My Tickets" : "Save to My Tickets",
                  a.saved.includes(event.id) ? "محفوظة في تذاكري" : "حفظ في تذاكري",
                )}
              </Button>
              <p className="booking-note">
                {a.t(
                  "No online payment. Pay at the venue.",
                  "لا دفع إلكتروني. الدفع في مكان الفعالية.",
                )}
              </p>
            </>
          ) : a.role === "admin" ? (
            <Button
              disabled={event.status === "approved"}
              onClick={() => {
                a.approve(event.id);
                toast.success(a.t("Event approved and published", "تم اعتماد الفعالية ونشرها"));
              }}
            >
              {a.t(
                event.status === "approved" ? "Already approved" : "Approve event",
                event.status === "approved" ? "معتمدة بالفعل" : "اعتماد الفعالية",
              )}
            </Button>
          ) : (
            <p className="booking-note">
              {a.t(
                canManage
                  ? "Manage your attendees below."
                  : "Awaiting admin review before publishing",
                canManage ? "إدارة المشاركين أدناه." : "بانتظار مراجعة المشرف قبل النشر",
              )}
            </p>
          )}
        </aside>
      </div>
      {canManage && (
        <>
          <div className="stat-grid">
            <div className="stat">
              <strong>
                {event.capacity - event.seats} / {event.capacity}
              </strong>
              <p>{a.t("Registered", "مسجّلون")}</p>
            </div>
            <div className="stat">
              <strong>{event.seats}</strong>
              <p>{a.t("Seats Left", "مقاعد متاحة")}</p>
            </div>
            <div className="stat">
              <strong>
                {2 +
                  a.tickets.filter((t) => t.eventId === event.id && t.status === "cancelled")
                    .length}
              </strong>
              <p>{a.t("Cancelled", "ملغاة")}</p>
            </div>
          </div>
          <div className="info-notice management-banner">
            <Info />
            {a.t(
              "This event is actively suggested to residents with matching interests.",
              "تُقترح هذه الفعالية للمشاركون ذوي الاهتمامات المناسبة.",
            )}
          </div>
          <div className="section-heading">
            <h2>{a.t("Participants", "المشاركون")}</h2>
            <Button
              variant="outline"
              onClick={() =>
                toast.success(
                  a.t("Reminder sent to confirmed attendees", "تم إرسال تذكير للمشاركين المؤكدين"),
                )
              }
            >
              <Bell />
              {a.t("Send Reminder to Attendees", "إرسال تذكير للمشاركين")}
            </Button>
          </div>
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>{a.t("Name", "الاسم")}</th>
                  <th>{a.t("Email", "البريد الإلكتروني")}</th>
                  <th>{a.t("Status", "الحالة")}</th>
                </tr>
              </thead>
              <tbody>
                {Array.from({ length: event.capacity - event.seats + 2 }, (_, i) => {
                 
                  const guestList = [
  { en: "Noura Al-Harbi", ar: "نورة الحربي", email: "noura.alharbi@example.com" },
  { en: "Faisal Al-Qahtani", ar: "فيصل القحطاني", email: "faisal.qahtani@example.com" },
  { en: "Lama Al-Ghamdi", ar: "لمى الغامدي", email: "lama.alghamdi@example.com" },
  { en: "Tariq Al-Dossari", ar: "طارق الدوسري", email: "tariq.dossari@example.com" },
  { en: "Sara Al-Mutairi", ar: "سارة المطيري", email: "sara.mutairi@example.com" },
  { en: "Yousef Al-Zahrani", ar: "يوسف الزهراني", email: "yousef.zahrani@example.com" },
  { en: "Huda Al-Shehri", ar: "هدى الشهري", email: "huda.shehri@example.com" },
  { en: "Bader Al-Otaibi", ar: "بدر العتيبي", email: "bader.otaibi@example.com" },
  { en: "Reema Al-Subaie", ar: "ريما السبيعي", email: "reema.subaie@example.com" },
  { en: "Majed Al-Anazi", ar: "ماجد العنزي", email: "majed.alanazi@example.com" },
];
const guest = guestList[i % guestList.length];
return (
  <tr key={i}>
    <td>
      {a.t(guest.en, guest.ar)}
    </td>
    <td>{guest.email}</td>
                      <td>
                        <span className={`badge ${i < 2 ? "cancelled" : ""}`}>
                          {a.t(i < 2 ? "Cancelled" : "Confirmed", i < 2 ? "ملغاة" : "مؤكدة")}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </>
      )}
      <Dialog open={booking} onOpenChange={setBooking}>
        <DialogContent dir={a.lang === "ar" ? "rtl" : "ltr"}>
          {success ? (
            <>
              <div className="confirmation">
                <div className="confirmation-icon">
                  <Check />
                </div>
                <DialogTitle className="text-2xl">
                  {a.t("You’re Registered!", "تم تسجيلك!")}
                </DialogTitle>
                <DialogDescription>
                  {a.t(
                    "A new experience is on your calendar. Your digital ticket is ready.",
                    "تجربة جديدة في انتظارك. تذكرتك الرقمية جاهزة.",
                  )}
                </DialogDescription>
              </div>
              <Button asChild onClick={() => setBooking(false)}>
                <Link to="/tickets">
                  <Ticket />
                  {a.t("View My Tickets", "عرض تذاكري")}
                </Link>
              </Button>
            </>
          ) : (
            <>
              <DialogTitle>{a.t("You’re one step away", "خطوة واحدة وتكون معنا")}</DialogTitle>
              <DialogDescription>
                {a.t(
                  "Confirm your spot at this local experience.",
                  "أكّد مقعدك في هذه التجربة المحلية.",
                )}
              </DialogDescription>
              <div className="modal-summary">
                <div>
                  <span>{a.t("Event", "الفعالية")}</span>
                  <strong>{a.t(event.title, event.titleAr)}</strong>
                </div>
                <div>
                  <span>{a.t("Date", "التاريخ")}</span>
                  <span>
                    {a.t(event.date, event.dateAr)} ·{" "}
                    {a.t(event.time, event.time.replace("PM", "م").replace("AM", "ص"))}
                  </span>
                </div>
                <div>
                  <span>{a.t("Venue", "المكان")}</span>
                  <span>{a.t(event.venue, event.venueAr)}</span>
                </div>
                <div>
                  <span>{a.t("Total", "الإجمالي")}</span>
                  <strong>
                    {event.price ? `${event.price} ${a.t("SAR", "ر.س")}` : a.t("Free", "مجانية")}
                  </strong>
                </div>
              </div>
              <div className="info-notice">
                <Info />
                {a.t(
                  "No online payment required now. Payment is handled at the venue by the organiser.",
                  "لا يلزم الدفع عبر الإنترنت الآن. يتولى المنظّم الدفع في مكان الفعالية.",
                )}
              </div>
              <Button
                onClick={() => {
                  a.register(event.id);
                  setSuccess(true);
                }}
              >
                {a.t("Confirm Registration", "تأكيد التسجيل")}
              </Button>
            </>
          )}
        </DialogContent>
      </Dialog>
    </main>
  );
}
