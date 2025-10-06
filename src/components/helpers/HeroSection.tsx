import { motion } from "framer-motion";

const fadeLeft = {
  hidden: { opacity: 0, x: -60 },
  show: { opacity: 1, x: 0, transition: { duration: 0.8 } },
};

const fadeRight = {
  hidden: { opacity: 0, x: 60 },
  show: { opacity: 1, x: 0, transition: { duration: 0.8 } },
};

export default function HeroSection({
  title,
  subtitle,
  bgImage = "https://www.transparenttextures.com/patterns/cubes.png", // fallback design bg
  gradient = "from-blue-700 to-purple-700",
}) {
  return (
    <section
      className={`relative text-center py-40 bg-gradient-to-r ${gradient} text-white overflow-hidden`}
      style={{
        backgroundImage: `url(${bgImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Overlay for darker readability */}
      <div className="absolute inset-0 bg-black/40"></div>

      <div className="relative z-10">
        <motion.h1
          className="text-5xl md:text-6xl font-extrabold mb-6"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={fadeLeft}
        >
          {title}
        </motion.h1>
        <motion.p
          className="text-lg md:text-2xl max-w-3xl mx-auto leading-relaxed"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={fadeRight}
        >
          {subtitle}
        </motion.p>
      </div>

      {/* Floating objects */}
      <span className="absolute -top-6 left-10 w-8 h-8 bg-pink-400 rounded-full animate-bounce z-10"></span>
      <span className="absolute top-20 right-16 w-10 h-10 bg-green-400 rounded-full animate-pulse z-10"></span>
    </section>
  );
}
