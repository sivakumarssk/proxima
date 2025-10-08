import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import HeroSection from "../helpers/HeroSection";

const API = "https://admin.theproxima.org";
const ENDPOINT = `${API}/api`;

const withBase = (src) => (!src ? "" : /^https?:\/\//i.test(src) ? src : `${API}${src.startsWith("/") ? "" : "/"}${src}`);


const fmt = (d) => {
  if (!d) return "";
  // if already dd/mm/yyyy keep; else turn 'YYYY-MM-DD' -> 'DD/MM/YYYY'
  if (/^\d{2}\/\d{2}\/\d{4}$/.test(d)) return d;
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(d);
  return m ? `${m[3]}/${m[2]}/${m[1]}` : d;
};

export default function UpcomingEventsPage() {
  const [hero, setHero] = useState(null);
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");

  useEffect(() => {
    (async () => {
      setLoading(true);
      setLoadError("");
      try {
        const res = await fetch(`${ENDPOINT}/upcoming`);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const json = await res.json();

        const h = json?.hero && (json.hero.title || json.hero.subtitle || json.hero.bgImage)
          ? { title: json.hero.title || "", subtitle: json.hero.subtitle || "", bgImage: withBase(json.hero.bgImage || "") }
          : null;

        const evs = Array.isArray(json?.events)
          ? json.events
              .map(e => ({
                title: e?.title || "",
                startDate: e?.startDate || "",
                endDate: e?.endDate || "",
                country: e?.country || "",
                city: e?.city || "",
                image: withBase(e?.image || ""),
                website: e?.website || "",
              }))
              .sort((a,b) => (a.startDate||"").localeCompare(b.startDate||""))
          : [];

        setHero(h);
        setEvents(evs);
      } catch (e) {
        console.error(e);
        setLoadError("Unable to load upcoming events.");
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  return (
    <div className="overflow-hidden">
      {hero ? (
        <HeroSection title={hero.title} subtitle={hero.subtitle} bgImage={hero.bgImage} />
      ) : (
        <section className="bg-gradient-to-r from-blue-700 to-purple-700 py-16">
          <div className="container mx-auto px-6">
            <h1 className="text-3xl md:text-4xl font-bold text-white">Upcoming Events</h1>
          </div>
        </section>
      )}

      {/* States */}
      {loading ? (
        <div className="py-16">
          <div className="container mx-auto px-6">
            <div className="rounded-xl border border-gray-200 bg-white shadow p-6 text-gray-600">Loading…</div>
          </div>
        </div>
      ) : loadError ? (
        <div className="py-16">
          <div className="container mx-auto px-6">
            <div className="rounded-xl border border-amber-200 bg-amber-50 p-6 text-amber-800">{loadError}</div>
          </div>
        </div>
      ) : events.length === 0 ? (
        <div className="py-16">
          <div className="container mx-auto px-6">
            <div className="rounded-xl border border-gray-200 bg-white shadow p-8 text-center">
              <h2 className="text-xl font-semibold text-gray-800 mb-2">No upcoming events</h2>
              <p className="text-gray-600">This page has not been updated yet.</p>
            </div>
          </div>
        </div>
      ) : (
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {events.map((event, i) => (
                <motion.div
                  key={i}
                  className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition flex flex-col"
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.05 }}
                >
                  {event.image ? (
                    <img src={event.image} alt={event.title} className="w-full h-56 object-cover" />
                  ) : (
                    <div className="w-full h-56 bg-gray-200" />
                  )}
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="text-xl font-bold text-gray-800 mb-3">{event.title || "Untitled Event"}</h3>
                      <ul className="space-y-1 text-gray-600 text-sm mb-4">
                        {event.startDate && <li><span className="font-semibold">Start Date:</span> {fmt(event.startDate)}</li>}
                        {event.endDate   && <li><span className="font-semibold">End Date:</span> {fmt(event.endDate)}</li>}
                        {(event.country || event.city) && <li><span className="font-semibold">Location:</span> {`${event.city ? event.city + ', ' : ''}${event.country || ''}`}</li>}
                      </ul>
                    </div>
                    {event.website && (
                      <button onClick={() => window.open(event.website, "_blank")} className="mt-auto w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg transition">
                        Visit Website
                      </button>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
