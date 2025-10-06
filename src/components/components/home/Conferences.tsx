import { motion } from "framer-motion";

export default function Conferences({ items = [] }) {
  const conferences = items.length
    ? items
    : [
        {
          title: "Global Science Summit",
          img: "https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg",
          text: "...",
          link: "https://example.com/science-summit",
        },
      ];

  return (
    <section className="relative py-20 bg-white overflow-hidden">
      <div className="absolute -top-32 -left-20 w-[20rem] h-[20rem] bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-25 animate-blob"></div>
      <div className="absolute top-1/3 -right-16 w-[18rem] h-[18rem] bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-25 animate-blob animation-delay-2000"></div>
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[22rem] h-[22rem] bg-pink-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>

      <div className="container mx-auto px-6 lg:px-16 relative z-10">
        <motion.h2
          className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-800"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: false, amount: 0.3 }}
        >
          Our Signature Conferences
        </motion.h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {conferences.map((conf, i) => (
            <motion.a
              key={i}
              href={conf.link || "#"}
              target="_blank"
              rel="noopener noreferrer"
              className="relative bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition block group"
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: i * 0.2 }}
              viewport={{ once: false, amount: 0.3 }}
            >
              <span className="absolute bottom-4 right-4 w-4 h-4 bg-purple-400 rounded-full animate-bounce"></span>

              <div className="flex justify-center items-center bg-gray-50 h-40">
                <img
                  src={conf.img}
                  alt={conf.title || `Conference ${i + 1}`}
                  className="max-h-24 object-contain transition-transform duration-300 group-hover:scale-110"
                />
              </div>

              <div className="p-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-3">{conf.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed line-clamp-3">{conf.text}</p>
              </div>
            </motion.a>
          ))}
        </div>

        <div className="text-center mt-12 relative z-10">
          <button className="px-8 py-3 bg-blue-600 text-white font-semibold rounded-xl shadow hover:bg-blue-700 transition">
            Explore Upcoming Events
          </button>
        </div>
      </div>
    </section>
  );
}
