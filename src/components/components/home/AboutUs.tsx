import { motion } from "framer-motion";
import { Briefcase, Users, Leaf } from "lucide-react";

const ICONS = {
  briefcase: <Briefcase className="w-10 h-10 text-blue-600" />,
  users: <Users className="w-10 h-10 text-purple-600" />,
  leaf: <Leaf className="w-10 h-10 text-green-600" />,
};

export default function AboutUs({ items = [] }) {
  const sections = items.length
    ? items
    : [
        { iconKey: "briefcase", heading: "HOW DO WE OPERATE", content: "..." },
        { iconKey: "users", heading: "PASSIONATE ABOUT OUR SERVICES", content: "..." },
        { iconKey: "leaf", heading: "SUSTAINABLE CONFERENCES", content: "..." },
      ];

  return (
    <section className="relative py-20 bg-gray-50 overflow-hidden">
      <div className="container mx-auto px-6 lg:px-16 relative z-10">
        <motion.h2
          className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-800"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: false, amount: 0.3 }}
        >
          About Us
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-10 relative">
          {sections.map((item, i) => (
            <motion.div
              key={i}
              className="relative bg-white rounded-2xl shadow-lg p-8 flex flex-col items-center text-center hover:shadow-xl transition"
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: i * 0.2 }}
              viewport={{ once: false, amount: 0.3 }}
            >
              <div className="mb-4">
                {item?.image ? (
                  <img src={item.image} alt={item.heading || `Block ${i + 1}`} className="w-10 h-10 object-contain" />
                ) : (
                  ICONS[item?.iconKey || "briefcase"]
                )}
              </div>
              <h3 className="text-xl font-semibold mb-4 text-gray-800">{item.heading}</h3>
              <p className="text-gray-600 leading-relaxed text-center">{item.content}</p>
            </motion.div>
          ))}

          {/* Floating objects */}
          <span className="absolute -top-6 left-12 w-4 h-4 bg-blue-400 rounded-full animate-bounce"></span>
          <span className="absolute top-1/3 -left-6 w-5 h-5 bg-purple-400 rounded-full animate-ping"></span>
          <span className="absolute bottom-8 right-16 w-3 h-3 bg-green-400 rounded-full animate-pulse"></span>
          <span className="absolute -bottom-10 left-1/2 w-6 h-6 bg-yellow-400 rounded-full animate-bounce"></span>
        </div>
      </div>

      {/* Background blobs */}
      <div className="absolute -top-32 -left-20 w-[18rem] h-[18rem] bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
      <div className="absolute bottom-0 right-0 w-[18rem] h-[18rem] bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
      <div className="absolute top-1/2 left-1/2 w-[14rem] h-[14rem] bg-green-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
    </section>
  );
}
