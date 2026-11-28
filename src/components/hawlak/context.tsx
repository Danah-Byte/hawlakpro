import { createContext, useContext, useState, type ReactNode } from "react";
import {
  initialEvents,
  registerForEvent,
  cancelTicket,
  approveEvent,
  type Role,
  type HawlakEvent,
  type Ticket,
} from "@/lib/hawlak-data";

type AppState = {
  lang: "en" | "ar";
  setLang: (lang: "en" | "ar") => void;
  role: Role;
  setRole: (role: Role) => void;
  events: HawlakEvent[];
  tickets: Ticket[];
  saved: string[];
  toggleSave: (id: string) => void;
  register: (id: string) => void;
  cancel: (id: string) => void;
  approve: (id: string) => void;
  reject: (id: string) => void;
  propose: (event: HawlakEvent) => void;
  name: string;
  setName: (name: string) => void;
  email: string;
  setEmail: (email: string) => void;
  interests: string[];
  setInterests: (interests: string[]) => void;
  t: (en: string, ar: string) => string;
};
const Context = createContext<AppState | null>(null);
export function HawlakProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<"en" | "ar">("en");
  const [role, setRole] = useState<Role>("student");
  const [data, setData] = useState<{ events: HawlakEvent[]; tickets: Ticket[] }>({
    events: initialEvents,
    tickets: [],
  });
  const [saved, setSaved] = useState<string[]>([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [interests, setInterests] = useState<string[]>([]);
  return (
    <Context.Provider
      value={{
        lang,
        setLang,
        role,
        setRole,
        ...data,
        saved,
        toggleSave: (id) =>
          setSaved((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id])),
        register: (id) => setData((d) => registerForEvent(d.events, d.tickets, id)),
        cancel: (id) => setData((d) => cancelTicket(d.events, d.tickets, id)),
        reject: (id) =>
  setData((d) => ({
    ...d,
    events: d.events.map((ev) =>
      ev.id === id ? { ...ev, status: "rejected" } : ev
    ),
  })),
        approve: (id) => setData((d) => ({ ...d, events: approveEvent(d.events, id) })),
        propose: (event) => setData((d) => ({ ...d, events: [...d.events, event] })),
        name,
        setName,
        email,
        setEmail,
        interests,
        setInterests,
        t: (en, ar) => (lang === "ar" ? ar : en),
      }}
    >
      {children}
    </Context.Provider>
  );
}
export function useHawlak() {
  const context = useContext(Context);
  if (!context) throw new Error("HAWLAK provider missing");
  return context;
}
