import { useEffect, useState } from "react";
import { motion } from "framer-motion";

function Counter({ value = 0, suffix = "" }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const end = Number(value) || 0;
    if (end <= 0) {
      setCount(0);
      return;
    }
    const duration = 2000;
    const stepTime = Math.max(10, Math.floor(duration / end));
    let current = 0;
    const id = setInterval(() => {
      current += 1;
      setCount(current);
      if (current >= end) clearInterval(id);
    }, stepTime);
    return () => clearInterval(id);
  }, [value]);

  return (
    <span className="text-4xl md:text-5xl font-extrabold text-blue-600">
      {count.toLocaleString()}
      {suffix}
    </span>
  );
}

export default function Stats({ items = [] }) {
  const stats = items.length
    ? items
    : [
        { label: "Success Conferences", value: 124, suffix: "+" },
        { label: "Committee Members", value: 200, suffix: "+" },
        { label: "All Participants", value: 5000, suffix: "+" },
        { label: "Host Countries", value: 19, suffix: "+" },
      ];

  return (
    <section className="py-20 bg-white relative overflow-hidden">
      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 text-center">
          {stats.map((item, i) => (
            <motion.div
              key={i}
              className="flex flex-col items-center justify-center"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: i * 0.2 }}
              viewport={{ once: false, amount: 0.4 }}
            >
              <Counter value={item.value} suffix={item.suffix} />
              <p className="mt-3 text-gray-600 text-lg font-medium">{item.label}</p>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="absolute -top-32 left-0 w-[20rem] h-[20rem] bg-blue-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
      <div className="absolute bottom-0 right-0 w-[20rem] h-[20rem] bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
    </section>
  );
}
