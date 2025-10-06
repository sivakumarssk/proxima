import { motion } from "framer-motion";

export default function SustainableConferences({ content, image, imageAlt }) {
  const text = content || "We are committed to sustainable events...";
  const img = image || "https://picsum.photos/id/1040/600/400";
  const alt = imageAlt || "Sustainable Conferences";

  return (
    <section className="relative py-20 bg-white overflow-hidden">
      <div className="container mx-auto px-6 lg:px-16 flex flex-col md:flex-row items-center gap-12 relative z-10">
        <motion.div
          className="md:w-2/5"
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: false, amount: 0.3 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">Sustainable Conferences</h2>
          <p className="text-gray-600 leading-relaxed whitespace-pre-line">{text}</p>
        </motion.div>

        <motion.div
          className="md:w-3/5 relative flex justify-center"
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: false, amount: 0.3 }}
        >
          <img src={img} alt={alt} className="rounded-2xl shadow-lg relative z-10" />
          <span className="absolute -top-6 left-10 w-5 h-5 bg-green-400 rounded-full animate-bounce"></span>
          <span className="absolute top-1/3 -right-6 w-6 h-6 bg-blue-400 rounded-full animate-ping"></span>
          <span className="absolute bottom-10 right-20 w-4 h-4 bg-yellow-400 rounded-full animate-pulse"></span>
          <span className="absolute -bottom-8 left-1/4 w-8 h-8 bg-purple-400 rounded-full animate-bounce"></span>
        </motion.div>
      </div>

      <div className="absolute -top-20 left-1/3 w-[20rem] h-[20rem] bg-green-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
    </section>
  );
}
