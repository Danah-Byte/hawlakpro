import { Link, useNavigate, useLocation } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import {
  Compass,
  Ticket,
  UserRound,
  CalendarDays,
  Plus,
  ClipboardList,
  MapPin,
  Map,
  ChevronDown,
  Heart,
  ArrowUpRight,
  Users,
  Check,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { useHawlak } from "./context";
import { categories, type Role } from "@/lib/hawlak-data";
import { toast } from "sonner";
export function Shell({ children }: { children: ReactNode }) {
  const a = useHawlak();
  const navigate = useNavigate();
  const location = useLocation();
  const [entry, setEntry] = useState(false);
  const [onboard, setOnboard] = useState(false);
  const links =
    a.role === "student"
      ? [
          { to: "/" as const, en: "Discover", ar: "اكتشف", icon: Compass },
          { to: "/map" as const, en: "Map", ar: "الخريطة", icon: Map },
          { to: "/tickets" as const, en: "My Tickets", ar: "تذاكري", icon: Ticket },
          { to: "/profile" as const, en: "Profile", ar: "الملف الشخصي", icon: UserRound },
        ]
      : a.role === "organiser"
        ? [
            { to: "/my-events" as const, en: "My Events", ar: "فعالياتي", icon: CalendarDays },
            { to: "/create-event" as const, en: "Create Event", ar: "إنشاء فعالية", icon: Plus },
            { to: "/profile" as const, en: "Profile", ar: "الملف الشخصي", icon: UserRound },
          ]
        : [
            {
              to: "/requests" as const,
              en: "Event Requests",
              ar: "طلبات الفعاليات",
              icon: ClipboardList,
            },
            {
              to: "/all-events" as const,
              en: "All Events",
              ar: "كل الفعاليات",
              icon: CalendarDays,
            },
            { to: "/profile" as const, en: "Profile", ar: "الملف الشخصي", icon: UserRound },
          ];
  function switchRole(role: Role) {
    a.setRole(role);
    setEntry(false);
    navigate({ to: role === "student" ? "/" : role === "organiser" ? "/my-events" : "/requests" });
    if (role === "student" && !a.name) setOnboard(true);
  }
  const nav = links.map((l) => (
    <Link key={l.to} to={l.to} className={`nav-link ${location.pathname === l.to ? "active" : ""}`}>
      <l.icon />
      {a.t(l.en, l.ar)}
    </Link>
  ));
  return (
    <div className="app-shell" dir={a.lang === "ar" ? "rtl" : "ltr"} lang={a.lang}>
      <header className="topbar">
        <div className="container topbar-inner">
          <Link to="/" className="brand" aria-label="HAWLAK home">
            <span className="brand-mark" />
            <span>
              <span className="brand-word">HAWLAK</span>
              <span className="brand-ar block">حولك</span>
            </span>
          </Link>
          <nav className="desktop-nav">{nav}</nav>
          <div className="nav-tools">
            <Button
              variant="ghost"
              className="lang-button"
              onClick={() => a.setLang(a.lang === "en" ? "ar" : "en")}
              aria-label={a.t("Switch to Arabic", "Switch to English")}
            >
              {a.t("العربية", "English")}
            </Button>
            <div className="role-wrap">
              <select
                className="role-select"
                aria-label={a.t("Switch role", "تبديل الدور")}
                value={a.role}
                onChange={(e) => switchRole(e.target.value as Role)}
              >
                <option value="student">{a.t("Demo: participant", "تجربة: مشارك")}</option>
                <option value="organiser">{a.t("Demo: Organiser", "تجربة: منظّم")}</option>
                <option value="admin">{a.t("Demo: Admin", "تجربة: مشرف")}</option>
              </select>
              <ChevronDown />
            </div>
            <Link to="/profile" className="avatar" aria-label="Profile">
              {a.name ? a.name.slice(0, 2).toUpperCase() : "NA"}
            </Link>
          </div>
        </div>
      </header>
      {children}
      {location.pathname !== "/map" && (
        <div className="container">
          <footer className="footer">
            <span>© 2026 HAWLAK · {a.t("Made for our community.", "صُنع لمجتمعنا.")}</span>
            <span className="footer-tagline">
              <Heart />
              {a.t("Local events. Real connections.", "فعاليات قريبة. علاقات حقيقية.")}
            </span>
            <Button variant="link" size="sm" onClick={() => setEntry(true)}>
              {a.t("Explore demo roles", "استكشف أدوار التجربة")}
              <ArrowUpRight className="rtl-arrow" />
            </Button>
          </footer>
        </div>
      )}
      <nav className="bottom-nav">{nav}</nav>
      <Dialog open={entry} onOpenChange={setEntry}>
        <DialogContent dir={a.lang === "ar" ? "rtl" : "ltr"}>
          <div className="confirmation-icon">
            <Users />
          </div>
          <DialogTitle className="text-center text-2xl">
            {a.t("Welcome to HAWLAK", "مرحباً بك في حولك")}
          </DialogTitle>
          <DialogDescription className="text-center">
            {a.t("Local events. Real connections.", "فعاليات قريبة. علاقات حقيقية.")}
          </DialogDescription>
          <div className="grid gap-3 mt-3">
            {(["student", "organiser", "admin"] as const).map((r, i) => (
              <Button
                key={r}
                variant={i === 0 ? "default" : "outline"}
                onClick={() => switchRole(r)}
              >
                {a.t(
                  `Continue as ${r === "student" ? "Student" : r === "organiser" ? "Organiser" : "Admin"}`,
                  `متابعة كـ${r === "participant" ? "مشارك" : r === "organiser" ? "منظّم" : "مشرف"}`,
                )}
              </Button>
            ))}
          </div>
        </DialogContent>
      </Dialog>
      <Dialog open={onboard} onOpenChange={setOnboard}>
        <DialogContent dir={a.lang === "ar" ? "rtl" : "ltr"}>
          <DialogTitle>{a.t("Make yourself at home", "أهلاً بك في مجتمعك")}</DialogTitle>
          <DialogDescription>{a.t("A little about you", "عرّفنا بنفسك")}</DialogDescription>
          <label className="form-field">
            {a.t("Name", "الاسم")}
            <input
              value={a.name}
              onChange={(e) => a.setName(e.target.value)}
              placeholder={a.t("Your name", "اسمك")}
            />
          </label>
          <label className="form-field">
            {a.t("Email", "البريد الإلكتروني")}
            <input
              type="email"
              value={a.email}
              onChange={(e) => a.setEmail(e.target.value)}
              placeholder="you@example.com"
            />
          </label>
          <p className="font-medium text-xs">
            {a.t("Your interests (optional)", "اهتماماتك (اختياري)")}
          </p>
          <div className="onboard-interests">
            {categories.slice(1).map((c) => (
              <Button
                key={c.en}
                size="sm"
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
          <p className="text-xs text-muted-foreground leading-relaxed">
            {a.t(
              "We use your interests only to suggest better events. You can skip this.",
              "نستخدم اهتماماتك فقط لاقتراح فعاليات مناسبة. يمكنك تخطي هذه الخطوة.",
            )}
          </p>
          <div className="flex justify-end gap-3">
            <Button variant="ghost" onClick={() => setOnboard(false)}>
              {a.t("Skip", "تخطي")}
            </Button>
            <Button
              onClick={() => {
                setOnboard(false);
                toast.success(a.t("Your profile is ready", "ملفك الشخصي جاهز"));
              }}
            >
              {a.t("Save & Continue", "حفظ ومتابعة")}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
export function LocationLabel() {
  const a = useHawlak();
  return (
    <div className="location">
      <MapPin />
      {a.t("AL JOUF, SAUDI ARABIA", "الجوف، المملكة العربية السعودية")}
      <ChevronDown className="size-3" />
    </div>
  );
}
