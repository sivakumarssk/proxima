import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import HeroSection from "../helpers/HeroSection";

const API = "https://admin.theproxima.org";      // for images
const ENDPOINT = `${API}/api`;            // for JSON

const withBase = (src) => {
  if (!src) return "";
  if (/^https?:\/\//i.test(src)) return src;
  // normalize both "/uploads/.." and "uploads/.."
  return src.startsWith("/") ? `${API}${src}` : `${API}/${src}`;
};

const defaultData = {
  hero: {
    title: "About Proxima",
    subtitle: "Creating impactful conferences that connect academia, industry, and global leaders for knowledge sharing and innovation.",
    bgImage: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
  },
  contentSections: [
    { heading: "Who We Are", description: "Proxima is a global platform...", image: "https://picsum.photos/id/1011/600/400" },
    { heading: "Why Us", description: "With carefully selected attendees...", image: "https://picsum.photos/id/1015/600/400" },
    { heading: "What We Do", description: "We organize conferences, summits...", image: "https://picsum.photos/id/1025/600/400" }
  ],
  counters: [
    { title: "Success Conferences", number: "124+" },
    { title: "Committee Members", number: "200+" },
    { title: "All Participants", number: "5000+" },
    { title: "Host Countries", number: "19+" }
  ],
  approach: [
    { title: "Our Goal", text: "Proxima supports scholars...", color: "border-blue-500" },
    { title: "Our Methods", text: "We provide cost-effective...", color: "border-green-500" },
    { title: "Our Result", text: "We deliver high-quality...", color: "border-purple-500" }
  ]
};

export default function AboutUsPage() {
  const [pageData, setPageData] = useState(defaultData);

  useEffect(() => {
    (async () => {
      try {
        const response = await fetch(`${ENDPOINT}/aboutus`);
        const data = await response.json();

        if (!data) return;

        const d = data;

        const processedSections = Array.isArray(d.contentSections) && d.contentSections.length
          ? d.contentSections.map(s => ({
            heading: s?.heading || "",
            description: s?.description || "",
            image: withBase(s?.image || ""),
          }))
          : defaultData.contentSections;

        setPageData({
          hero: {
            title: d?.hero?.title || defaultData.hero.title,
            subtitle: d?.hero?.subtitle || defaultData.hero.subtitle,
            bgImage: withBase(d?.hero?.bgImage) || defaultData.hero.bgImage,
          },
          contentSections: processedSections,
          counters: Array.isArray(d?.counters) && d.counters.length ? d.counters : defaultData.counters,
          approach: Array.isArray(d?.approach) && d.approach.length ? d.approach : defaultData.approach,
        });
      } catch (e) {
        // keep defaults quietly
        console.error("AboutUs fetch failed", e);
      }
    })();
  }, []);

  const fadeLeft = { hidden: { opacity: 0, x: -60 }, show: { opacity: 1, x: 0, transition: { duration: 0.8 } } };
  const fadeRight = { hidden: { opacity: 0, x: 60 }, show: { opacity: 1, x: 0, transition: { duration: 0.8 } } };

  const decorativeColors = ['bg-blue-400', 'bg-purple-400', 'bg-red-400', 'bg-green-400', 'bg-yellow-400', 'bg-pink-400'];

  return (
    <div className="relative bg-white overflow-hidden">
      <HeroSection
        title={pageData.hero.title}
        subtitle={pageData.hero.subtitle}
        bgImage={pageData.hero.bgImage}
        gradient="from-blue-800 to-purple-800"
      />

      {pageData.contentSections.map((section, index) => {
        const isEven = index % 2 === 0;
        const decorativeColor = decorativeColors[index % decorativeColors.length];

        return (
          <section key={index} className="relative container mx-auto px-6 lg:px-16 py-24 grid md:grid-cols-2 gap-12 items-center">
            {isEven ? (
              <>
                <motion.img
                  src={section.image}
                  alt={section.heading}
                  className="rounded-2xl shadow-lg object-cover w-full h-[400px]"
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: false, amount: 0.3 }}
                  variants={fadeLeft}
                />
                <motion.div initial="hidden" whileInView="show" viewport={{ once: false, amount: 0.3 }} variants={fadeRight}>
                  <h2 className="text-4xl font-bold mb-6 text-gray-800">{section.heading}</h2>
                  <p className="text-gray-600 leading-relaxed text-lg">{section.description}</p>
                </motion.div>
              </>
            ) : (
              <>
                <motion.div initial="hidden" whileInView="show" viewport={{ once: false, amount: 0.3 }} variants={fadeLeft}>
                  <h2 className="text-4xl font-bold mb-6 text-gray-800">{section.heading}</h2>
                  <p className="text-gray-600 leading-relaxed text-lg">{section.description}</p>
                </motion.div>
                <motion.img
                  src={section.image}
                  alt={section.heading}
                  className="rounded-2xl shadow-lg object-cover w-full h-[400px]"
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: false, amount: 0.3 }}
                  variants={fadeRight}
                />
              </>
            )}

            <span className={`absolute ${isEven ? '-top-0 right-20' : 'top-10 left-24'} w-10 h-10 ${decorativeColor} rounded-full animate-bounce`}></span>
          </section>
        );
      })}

      <section className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12 text-center px-6">
          {pageData.counters.map((item, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: false, amount: 0.3 }} transition={{ duration: 0.8, delay: i * 0.2 }} className="p-8 bg-gradient-to-r from-blue-100 to-purple-100 rounded-2xl shadow-lg">
              <h3 className="text-5xl font-extrabold text-gray-800 mb-4">{item.number}</h3>
              <p className="text-gray-600 text-lg">{item.title}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ==== Our Approach ==== */}
      <section className="bg-gray-50 py-24 relative">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-5xl font-bold text-gray-800 mb-16">
            Our Approach
          </h2>
          <div className="grid md:grid-cols-3 gap-12">
            {pageData.approach.map((item, i) => {
              const useHex = item?.colorHex && /^#([0-9a-f]{3}){1,2}$/i.test(item.colorHex);
              return (
                <motion.div
                  key={i}
                  className={`p-10 bg-white rounded-2xl shadow-lg border-t-4 ${useHex ? "" : (item.color || "border-blue-500")}`}
                  style={useHex ? { borderTopColor: item.colorHex } : undefined}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, amount: 0.3 }}
                  transition={{ duration: 0.8, delay: i * 0.2 }}
                >
                  <h3 className="text-2xl font-bold mb-4">{item.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{item.text}</p>
                </motion.div>
              );
            })}
          </div>
        </div>

        <div className="absolute -bottom-20 left-1/2 w-[22rem] h-[22rem] bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
      </section>

    </div>
  );
}
