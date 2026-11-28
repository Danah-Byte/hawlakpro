import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { CalendarDays, MapPin, Ticket, Bookmark, Check, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { useHawlak } from "./context";
import { EventCard } from "./discover";
import { categories } from "@/lib/hawlak-data";
import { toast } from "sonner";
function TicketQr({ seed }: { seed: string }) {
  return (
    <svg className="qr" viewBox="0 0 29 29" aria-label="Demo QR ticket" role="img">
      <title>Demo QR ticket</title>
      {[
        [1, 1],
        [21, 1],
        [1, 21],
      ].map(([x, y], i) => (
        <g key={i}>
          <rect x={x} y={y} width="7" height="7" fill="currentColor" />
          <rect x={(x ?? 0) + 1} y={(y ?? 0) + 1} width="5" height="5" className="fill-card" />
          <rect x={(x ?? 0) + 2} y={(y ?? 0) + 2} width="3" height="3" fill="currentColor" />
        </g>
      ))}
      {Array.from({ length: 29 * 29 }, (_, i) => {
        const x = i % 29;
        const y = Math.floor(i / 29);
        if ((x < 9 && y < 9) || (x > 19 && y < 9) || (x < 9 && y > 19)) return null;
        return (x * y + x + y + seed.length) % 3 === 0 ? (
          <rect key={i} x={x} y={y} width="1" height="1" fill="currentColor" />
        ) : null;
      })}
    </svg>
  );
}
export function Tickets() {
  const a = useHawlak();
  const [tab, setTab] = useState("tickets");
  const [cancelId, setCancelId] = useState<string | null>(null);
  return (
    <main className="container page-content">
      <div className="page-heading">
        <h1>{a.t("My Tickets", "تذاكري")}</h1>
        <p>
          {a.t("Your next good memory, all in one place.", "ذكرياتك الجميلة القادمة في مكان واحد.")}
        </p>
      </div>
      <div className="flex gap-2 mb-7">
        <Button
          variant={tab === "tickets" ? "default" : "outline"}
          onClick={() => setTab("tickets")}
        >
          <Ticket />
          {a.t("Registrations", "التسجيلات")} ({a.tickets.length})
        </Button>
        <Button variant={tab === "saved" ? "default" : "outline"} onClick={() => setTab("saved")}>
          <Bookmark />
          {a.t("Saved events", "فعاليات محفوظة")} ({a.saved.length})
        </Button>
      </div>
      <div className="events-grid">
        {tab === "saved"
          ? a.events
              .filter((e) => a.saved.includes(e.id) && e.status === "approved")
              .map((e) => <EventCard key={e.id} event={e} />)
          : a.tickets.map((ticket) => {
              const e = a.events.find((x) => x.id === ticket.eventId);
              if (!e) return null;
              return (
                <article className="ticket-card" key={ticket.id}>
                  <div className="ticket-top">
                    <span className={`badge ${ticket.status === "cancelled" ? "cancelled" : ""}`}>
                      <Check className="size-3" />
                      {a.t(
                        ticket.status === "confirmed" ? "Confirmed" : "Cancelled",
                        ticket.status === "confirmed" ? "مؤكدة" : "ملغاة",
                      )}
                    </span>
                    <span className="ticket-id">{ticket.id}</span>
                  </div>
                  <h3>{a.t(e.title, e.titleAr)}</h3>
                  <div className="meta-line">
                    <CalendarDays />
                    {a.t(e.date, e.dateAr)} · {a.t(e.time, e.time.replace("PM", "م").replace("AM", "ص"))}
                  </div>
                  <div className="meta-line">
                    <MapPin />
                    {a.t(e.venue, e.venueAr)}
                  </div>
                  <div className="ticket-code">
                    <div>
                      <strong>{a.name || a.t("HAWLAK Guest", "ضيف حولك")}</strong>
                      <p>
                        {a.t("1 person · Pay at venue", "شخص واحد · الدفع في المكان")}
                        <br />
                        {e.price
                          ? `${e.price} ${a.t("SAR", "ر.س")}`
                          : a.t("Free admission", "دخول مجاني")}
                      </p>
                    </div>
                    <TicketQr seed={ticket.id} />
                  </div>
                  <div className="flex justify-between items-center">
                    <Link
                      to="/events/$eventId"
                      params={{ eventId: e.id }}
                      className="text-xs text-primary"
                    >
                      {a.t("Event details", "تفاصيل الفعالية")}
                    </Link>
                    <Button
                      size="sm"
                      variant="outline"
                      disabled={ticket.status === "cancelled"}
                      onClick={() => setCancelId(ticket.id)}
                    >
                      {a.t(
                        ticket.status === "cancelled" ? "Cancelled" : "Cancel Registration",
                        ticket.status === "cancelled" ? "ملغاة" : "إلغاء التسجيل",
                      )}
                    </Button>
                  </div>
                </article>
              );
            })}
        {((tab === "tickets" && !a.tickets.length) || (tab === "saved" && !a.saved.length)) && (
          <div className="empty-state">
            <Ticket />
            <h3>
              {a.t(
                tab === "tickets"
                  ? "Your next experience awaits"
                  : "A little inspiration for later",
                tab === "tickets" ? "تجربتك القادمة في انتظارك" : "إلهام جميل لوقت لاحق",
              )}
            </h3>
            <p>
              {a.t(
                tab === "tickets"
                  ? "Find an event you love and make it a plan."
                  : "Save the events that catch your eye.",
                tab === "tickets"
                  ? "اختر فعالية تحبها واجعلها جزءاً من خططك."
                  : "احفظ الفعاليات التي تلفت انتباهك.",
              )}
            </p>
            <Button asChild>
              <Link to="/">{a.t("Discover events", "اكتشف الفعاليات")}</Link>
            </Button>
          </div>
        )}
      </div>
      <Dialog
        open={!!cancelId}
        onOpenChange={(open) => {
          if (!open) setCancelId(null);
        }}
      >
        <DialogContent dir={a.lang === "ar" ? "rtl" : "ltr"}>
          <DialogTitle>{a.t("Cancel your registration?", "هل تريد إلغاء تسجيلك؟")}</DialogTitle>
          <DialogDescription>
            {a.t("Your seat will be released for someone else.", "سيصبح مقعدك متاحاً لشخص آخر.")}
          </DialogDescription>
          <div className="info-notice">
            <Info />
            {a.t(
              "Cancel up to 24h before the event for a full refund. No online payment has been taken for this demo.",
              "يمكنك الإلغاء حتى ٢٤ ساعة قبل الفعالية لاسترداد كامل المبلغ. لم يُحصّل أي دفع إلكتروني في هذه التجربة.",
            )}
          </div>
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setCancelId(null)}>
              {a.t("Keep my ticket", "الاحتفاظ بتذكرتي")}
            </Button>
            <Button
              variant="destructive"
              onClick={() => {
                if (cancelId) a.cancel(cancelId);
                setCancelId(null);
                toast.success(
                  a.t(
                    "Registration cancelled. Your seat has been released.",
                    "تم إلغاء التسجيل وإتاحة مقعدك.",
                  ),
                );
              }}
            >
              {a.t("Confirm Cancellation", "تأكيد الإلغاء")}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </main>
  );
}
export function Profile() {
  const a = useHawlak();
  return (
    <main className="container page-content">
      <div className="page-heading">
        <h1>{a.t("Your Profile", "ملفك الشخصي")}</h1>
        <p>
          {a.t(
            "A few details that make HAWLAK feel more like you.",
            "تفاصيل صغيرة تجعل حولك أقرب إليك.",
          )}
        </p>
      </div>
      <form
        className="profile-layout"
        onSubmit={(e) => {
          e.preventDefault();
          toast.success(a.t("Profile saved", "تم حفظ الملف الشخصي"));
        }}
      >
        <div className="avatar profile-avatar">
          {a.name ? a.name.slice(0, 2).toUpperCase() : "NA"}
        </div>
        <div className="form-grid">
          <label className="form-field">
            {a.t("Name", "الاسم")}
            <input
              value={a.name}
              placeholder={a.t("Your name", "اسمك")}
              onChange={(e) => a.setName(e.target.value)}
            />
          </label>
          <label className="form-field">
            {a.t("Email", "البريد الإلكتروني")}
            <input
              type="email"
              value={a.email}
              placeholder="you@example.com"
              onChange={(e) => a.setEmail(e.target.value)}
            />
          </label>
          <label className="form-field">
            {a.t("City", "المدينة")}
            <input readOnly value={a.t("Al Jouf", "الجوف")} />
          </label>
          <label className="form-field">
            {a.t("Demo role", "دور التجربة")}
            <input
              readOnly
              value={a.t(
                a.role === "student"
                  ? "Student / Resident"
                  : a.role === "organiser"
                    ? "Organiser"
                    : "Admin",
                a.role === "participant" ? "مشارك" : a.role === "organiser" ? "منظّم" : "مشرف",
              )}
            />
          </label>
        </div>
        <div className="profile-interests">
          <h3>{a.t("Your interests", "اهتماماتك")}</h3>
          <div className="onboard-interests">
            {categories.slice(1).map((c) => (
              <Button
                key={c.en}
                type="button"
                variant={a.interests.includes(c.en) ? "default" : "outline"}
                onClick={() =>
                  a.setInterests(
                    a.interests.includes(c.en)
                      ? a.interests.filter((x) => x !== c.en)
                      : [...a.interests, c.en],
                  )
                }
              >
                {a.interests.includes(c.en) && <Check />}
                {a.t(c.en, c.ar)}
              </Button>
            ))}
          </div>
          <p className="text-xs text-muted-foreground mt-4 leading-relaxed">
            {a.t(
              "We use your interests only to suggest better events. You can skip this.",
              "نستخدم اهتماماتك فقط لاقتراح فعاليات مناسبة. يمكنك تخطي هذه الخطوة.",
            )}
          </p>
        </div>
        <div className="form-actions">
          <Button type="submit">{a.t("Save changes", "حفظ التغييرات")}</Button>
        </div>
      </form>
    </main>
  );
}
