import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import HeroSection from "../helpers/HeroSection";

const API = "https://admin.theproxima.org";
const ENDPOINT = `${API}/api`;

// Force all relative image paths to use `${API}/api/...`
const withBase = (src) => (!src ? "" : /^https?:\/\//i.test(src) ? src : `${API}${src.startsWith("/") ? "" : "/"}${src}`);

// Animations
const fadeIn = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.5 } },
};

export default function GalleryPage() {
  const [hero, setHero] = useState(null);             // { title, subtitle, bgImage } or null
  const [yearsData, setYearsData] = useState([]);     // [{ year, events: [{ title, images: [] }] }]
  const [selectedYear, setSelectedYear] = useState(null);
  const [visibleImages, setVisibleImages] = useState({}); // key `${year}-${eventIdx}` -> count
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");

  useEffect(() => {
    (async () => {
      setLoading(true);
      setLoadError("");
      try {
        const res = await fetch(`${ENDPOINT}/gallery`);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const json = await res.json();

        // Normalize hero (only if API provides something)
        const h = json?.hero && (json.hero.title || json.hero.subtitle || json.hero.bgImage)
          ? {
              title: json.hero.title || "",
              subtitle: json.hero.subtitle || "",
              bgImage: withBase(json.hero.bgImage || ""),
            }
          : null;

        // Normalize years/events/images (no defaults)
        const y = Array.isArray(json?.years)
          ? json.years
              .map((yr) => ({
                year: Number(yr?.year) || null,
                events: Array.isArray(yr?.events)
                  ? yr.events.map((e) => ({
                      title: e?.title || "",
                      images: Array.isArray(e?.images) ? e.images.filter(Boolean).map(withBase) : [],
                    }))
                  : [],
              }))
              .filter((it) => !!it.year) // keep only valid years
              .sort((a, b) => b.year - a.year)
          : [];

        setHero(h);
        setYearsData(y);
        setSelectedYear(y.length ? y[0].year : null);
      } catch (e) {
        console.error("Gallery fetch failed:", e);
        setLoadError("Unable to load gallery at the moment.");
        setHero(null);
        setYearsData([]);
        setSelectedYear(null);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const years = useMemo(() => yearsData.map((y) => y.year), [yearsData]);
  const selected = useMemo(
    () => yearsData.find((y) => y.year === selectedYear) || { events: [] },
    [yearsData, selectedYear]
  );

  const handleViewMore = (year, eventIdx) => {
    const key = `${year}-${eventIdx}`;
    setVisibleImages((prev) => ({ ...prev, [key]: (prev[key] || 8) + 8 }));
  };

  return (
    <div className="overflow-hidden">
      {/* Hero (only if API provided something) */}
      {hero ? (
        <HeroSection title={hero.title} subtitle={hero.subtitle} bgImage={hero.bgImage} />
      ) : (
        // Minimal header if no hero from API (not a full-blown default hero)
        <section className="bg-gradient-to-r from-blue-700 to-purple-700 py-16">
          <div className="container mx-auto px-6">
            <h1 className="text-3xl md:text-4xl font-bold text-white">Gallery</h1>
          </div>
        </section>
      )}

      {/* Loading / Error / Empty states */}
      {loading ? (
        <div className="py-16">
          <div className="container mx-auto px-6">
            <div className="rounded-xl border border-gray-200 bg-white shadow p-6 text-gray-600">
              Loading gallery…
            </div>
          </div>
        </div>
      ) : loadError ? (
        <div className="py-16">
          <div className="container mx-auto px-6">
            <div className="rounded-xl border border-amber-200 bg-amber-50 p-6 text-amber-800">
              {loadError}
            </div>
          </div>
        </div>
      ) : years.length === 0 ? (
        <div className="py-16">
          <div className="container mx-auto px-6">
            <div className="rounded-xl border border-gray-200 bg-white shadow p-8 text-center">
              <h2 className="text-xl font-semibold text-gray-800 mb-2">Gallery is not available</h2>
              <p className="text-gray-600">It looks like the event gallery has not been updated yet.</p>
            </div>
          </div>
        </div>
      ) : (
        <>
          {/* Year Filter */}
          <div className="bg-gray-100 py-6">
            <div className="container mx-auto px-6 flex gap-4 overflow-x-auto no-scrollbar">
              {years.map((year) => (
                <button
                  key={year}
                  onClick={() => setSelectedYear(year)}
                  className={`px-6 py-2 rounded-full text-lg font-medium whitespace-nowrap transition ${
                    selectedYear === year
                      ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow"
                      : "bg-white text-gray-700 border border-gray-300 hover:bg-gray-50"
                  }`}
                >
                  {year}
                </button>
              ))}
            </div>
          </div>

          {/* Events */}
          <section className="py-16 bg-white">
            <div className="container mx-auto px-6 space-y-16">
              {(selected.events || []).length === 0 ? (
                <div className="rounded-xl border border-gray-200 bg-white shadow p-8 text-center">
                  <h3 className="text-lg font-semibold text-gray-800 mb-1">
                    No events for this year yet
                  </h3>
                  <p className="text-gray-600">Please check back later.</p>
                </div>
              ) : (
                (selected.events || []).map((event, eventIdx) => {
                  const key = `${selectedYear}-${eventIdx}`;
                  const visibleCount = visibleImages[key] || 8;
                  const imgs = Array.isArray(event.images) ? event.images : [];
                  return (
                    <div key={eventIdx}>
                      <h2 className="text-2xl font-bold text-gray-800 mb-6">
                        {event.title || `Event ${eventIdx + 1}`}
                      </h2>

                      {imgs.length === 0 ? (
                        <div className="rounded-xl border border-gray-200 bg-white shadow p-6 text-gray-600">
                          No images uploaded for this event.
                        </div>
                      ) : (
                        <>
                          <motion.div
                            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4"
                            variants={fadeIn}
                            initial="hidden"
                            whileInView="show"
                            viewport={{ once: true }}
                          >
                            {imgs.slice(0, visibleCount).map((img, i) => (
                              <motion.img
                                key={i}
                                src={img}
                                alt={`${event.title || "Event"} ${i + 1}`}
                                className="w-full h-48 object-cover rounded-lg shadow-md hover:scale-105 transition"
                                whileHover={{ scale: 1.05 }}
                              />
                            ))}
                          </motion.div>

                          {visibleCount < imgs.length && (
                            <div className="text-center mt-6">
                              <button
                                onClick={() => handleViewMore(selectedYear, eventIdx)}
                                className="px-6 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full font-medium hover:opacity-90 transition"
                              >
                                View More
                              </button>
                            </div>
                          )}
                        </>
                      )}
                    </div>
                  );
                })
              )}
            </div>
          </section>
        </>
      )}
    </div>
  );
}
