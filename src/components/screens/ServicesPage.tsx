import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import HeroSection from "../helpers/HeroSection";

// Animation Variants
const fadeUp = {
  hidden: { opacity: 0, y: 50 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
};
const floatAnim = {
  animate: { y: [0, -15, 0], transition: { duration: 4, repeat: Infinity, ease: "easeInOut" } },
};

const API = "https://admin.theproxima.org";      // for images
const ENDPOINT = `${API}/api`;            // for JSON
const withBase = (src) => (!src ? "" : /^https?:\/\//i.test(src) ? src : `${API}${src.startsWith("/") ? "" : "/"}${src}`);

const DEFAULT = {
  hero: {
    title: "Our Services",
    subtitle:
      "Proxima delivers impactful conferences across multiple formats – In-Person, Hybrid, and Virtual – each designed to connect people and ideas worldwide.",
    bgImage: "https://images.unsplash.com/photo-1529070538774-1843cb3265df?q=80&w=1600",
  },
  services: [
    {
      title: "In-Person Conferences",
      description:
        "Our face-to-face conferences foster powerful human connections. We create engaging congresses that keep audiences inspired, promote collaboration, and deliver memorable experiences.",
      points: [
        "Top-notch scientific programs with global speakers.",
        "Multiple formats: oral, e-poster, poster presentations.",
        "Opportunities for young researchers to stand alongside experts.",
        "No parallel tracks – everyone shares the same stage.",
        "Focused networking with like-minded professionals.",
      ],
      image: "https://images.unsplash.com/photo-1518609878373-06d740f60d8b?q=80&w=1200",
    },
    {
      title: "Hybrid Events",
      description:
        "Hybrid events combine the energy of live conferences with the reach of digital. Whether in person or online, participants enjoy equal access to knowledge, interaction, and collaboration opportunities.",
      points: [
        "Seamless blend of on-site and online engagement.",
        "Wider reach for sponsors and attendees worldwide.",
        "Adaptable to fully virtual if required.",
        "Interactive cross-platform participation.",
        "Hosted on secure, GDPR-compliant platforms.",
      ],
      image: "https://images.unsplash.com/photo-1600880292089-90a7e086ee0c?q=80&w=1200",
    },
    {
      title: "Virtual Experiences",
      description:
        "Our virtual conferences erase geographical barriers. We provide interactive platforms that connect participants globally, ensuring every session is engaging and impactful.",
      points: [
        "Plenary sessions, e-posters, and breakout rooms.",
        "1:1 networking across continents.",
        "Immersive sponsor and exhibitor booths.",
        "Gamified features for higher engagement.",
        "Cost-effective and highly scalable.",
      ],
      image: "https://images.unsplash.com/photo-1581090700227-4c4f50b42f3a?q=80&w=1200",
    },
  ],
};

export default function ServicesPage() {
  const [data, setData] = useState(DEFAULT);

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch(`${ENDPOINT}/services`);
        if (!res.ok) throw new Error("Failed");
        const json = await res.json();
        const normalized = {
          hero: {
            title: json?.hero?.title || DEFAULT.hero.title,
            subtitle: json?.hero?.subtitle || DEFAULT.hero.subtitle,
            bgImage: withBase(json?.hero?.bgImage) || DEFAULT.hero.bgImage,
          },
          services: Array.isArray(json?.services) && json.services.length
            ? json.services.map((s, i) => ({
                title: s?.title || DEFAULT.services[i % DEFAULT.services.length].title,
                description: s?.description || DEFAULT.services[i % DEFAULT.services.length].description,
                points: Array.isArray(s?.points) && s.points.length
                  ? s.points
                  : DEFAULT.services[i % DEFAULT.services.length].points,
                image: withBase(s?.image || DEFAULT.services[i % DEFAULT.services.length].image),
              }))
            : DEFAULT.services,
        };
        setData(normalized);
      } catch (e) {
        // keep defaults
        console.error("Services fetch failed", e);
      }
    })();
  }, []);

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <HeroSection
        title={data.hero.title}
        subtitle={data.hero.subtitle}
        bgImage={data.hero.bgImage}
      />

      {/* Service Sections */}
      <section className="py-20 bg-gray-50 relative">
        <div className="container mx-auto px-6 lg:px-16 space-y-24">
          {data.services.map((service, idx) => (
            <motion.div
              key={idx}
              className={`flex flex-col md:flex-row items-center gap-12 ${idx % 2 === 1 ? "md:flex-row-reverse" : ""}`}
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.3 }}
            >
              {/* Image */}
              <motion.div className="md:w-1/2 relative" variants={fadeUp}>
                <motion.img
                  src={service.image}
                  alt={service.title}
                  className="rounded-2xl shadow-lg w-full h-[350px] object-cover"
                  whileHover={{ scale: 1.03 }}
                  transition={{ duration: 0.3 }}
                />
                {/* Floating objects */}
                <motion.span className="absolute -top-6 left-10 w-8 h-8 bg-pink-400 rounded-full opacity-70" variants={floatAnim} animate="animate" />
                <motion.span className="absolute top-1/3 -right-6 w-6 h-6 bg-blue-400 rounded-full opacity-70" variants={floatAnim} animate="animate" />
                <motion.span className="absolute bottom-10 right-20 w-5 h-5 bg-yellow-400 rounded-full opacity-70" variants={floatAnim} animate="animate" />
              </motion.div>

              {/* Content */}
              <motion.div className="md:w-1/2" variants={fadeUp}>
                <h2 className="text-3xl font-bold text-gray-800 mb-4">{service.title}</h2>
                <p className="text-gray-600 leading-relaxed mb-6">{service.description}</p>
                <ul className="list-disc pl-5 space-y-2 text-gray-700">
                  {service.points.map((point, i) => <li key={i}>{point}</li>)}
                </ul>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
