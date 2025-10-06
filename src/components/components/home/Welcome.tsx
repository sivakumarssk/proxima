import { BookOpen, Globe2, Briefcase, BadgeCheck } from "lucide-react";
import { motion } from "framer-motion";

const containerVariants = { hidden: {}, visible: { transition: { staggerChildren: 0.25 } } };
const fadeUp = { hidden: { opacity: 0, y: 50 }, visible: { opacity: 1, y: 0 } };

// tiny map for fallback icons (only used when no image)
const CARD_ICON = {
  badge: <BadgeCheck className="w-8 h-8 text-blue-600" />,
  briefcase: <Briefcase className="w-8 h-8 text-blue-600" />,
  book: <BookOpen className="w-8 h-8 text-blue-600" />,
  globe: <Globe2 className="w-8 h-8 text-blue-600" />,
};

function Welcome({ heading, content, cards = [] }) {
  return (
    <section className="relative py-24 bg-gradient-to-br from-gray-50 to-gray-100 overflow-hidden">
      <div className="container mx-auto px-4 md:px-6 lg:px-4 relative z-10">
        <div className="flex flex-col md:flex-row gap-12 items-start text-justify">
          <motion.div
            className="w-full md:w-3/5"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.4 }}
            transition={{ duration: 0.8 }}
            variants={fadeUp}
          >
            <motion.h2 className="text-4xl md:text-5xl font-extrabold text-gray-800 mb-6" variants={fadeUp}>
              {heading?.includes("Proxima") ? (
                <>Welcome to <span className="text-blue-600">Proxima</span></>
              ) : (
                heading || "Welcome to Proxima"
              )}
            </motion.h2>
            <motion.p className="text-gray-600 text-lg leading-relaxed whitespace-pre-line" variants={fadeUp}>
              {content}
            </motion.p>
          </motion.div>

          <motion.div
            className="w-full md:w-4/5 grid grid-cols-1 sm:grid-cols-2 gap-6"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.3 }}
          >
            {cards.map((card, i) => (
              <motion.div
                key={i}
                className="flex flex-col p-6 min-h-[160px] bg-white/90 backdrop-blur-md rounded-xl shadow-lg hover:shadow-2xl transition"
                variants={fadeUp}
                transition={{ duration: 0.7, delay: i * 0.2 }}
              >
                <div className="flex items-center gap-3 mb-3">
                  {card?.image ? (
                    <img src={card.image} alt={card.title || `Card ${i + 1}`} className="w-8 h-8 object-contain" />
                  ) : (
                    CARD_ICON[card?.iconKey || "badge"]
                  )}
                  <h3 className="font-semibold text-lg">{card?.title || ""}</h3>
                </div>
                <p className="text-gray-600 text-sm">{card?.desc || ""}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Floating Blobs (unchanged) */}
      <div className="absolute -top-32 -left-32 w-[28rem] h-[28rem] bg-gradient-to-r from-blue-300 to-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
      <div className="absolute top-20 -right-32 w-[28rem] h-[28rem] bg-gradient-to-r from-pink-300 to-blue-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
      <div className="absolute bottom-0 left-1/2 w-[28rem] h-[28rem] bg-gradient-to-r from-green-300 to-yellow-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>
    </section>
  );
}

export default Welcome;
