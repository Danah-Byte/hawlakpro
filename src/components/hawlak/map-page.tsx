import { lazy, Suspense, useEffect, useState } from "react";
import { MapPin } from "lucide-react";
import { useHawlak } from "./context";
const InteractiveMap = lazy(() => import("./interactive-map"));
export function MapPage() {
  const a = useHawlak();
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  const loading = (
    <div className="map-loading">
      <MapPin />
      <span>{a.t("Opening Al Jouf…", "جاري عرض الجوف…")}</span>
    </div>
  );
  return ready ? (
    <Suspense fallback={loading}>
      <InteractiveMap />
    </Suspense>
  ) : (
    loading
  );
}
