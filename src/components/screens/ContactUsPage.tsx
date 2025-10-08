import { useState } from "react";
import { motion } from "framer-motion";
import HeroSection from "../helpers/HeroSection";

const API = "https://admin.theproxima.org";
const ENDPOINT = `${API}/api`;

export default function ContactUsPage() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState({ type: "", text: "" });

  const onChange = (k, v) => setForm((s) => ({ ...s, [k]: v }));

  const onSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setResult({ type: "", text: "" });
    try {
      const res = await fetch(`${ENDPOINT}/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json?.message || "Failed to submit");
      setResult({ type: "ok", text: "Thanks! Your message has been sent." });
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch (err) {
      setResult({ type: "err", text: err.message || "Something went wrong." });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="relative">
      <HeroSection
        title="Contact Us"
        subtitle="We’re here to help. Reach out to us for any queries, collaborations, or conference information."
        bgImage="https://images.unsplash.com/photo-1521791055366-0d553872125f?auto=format&fit=crop&w=1920&q=80"
        gradient="from-purple-800 to-indigo-800"
      />

      {/* Offices */}
      <section className="py-20 bg-gray-50 relative overflow-hidden">
        <div className="container mx-auto px-6 lg:px-16 grid md:grid-cols-2 gap-12 relative z-10">
          <motion.div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all"
            initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} viewport={{ once: true }}>
            <h3 className="text-2xl font-bold text-gray-800 mb-4">United States Office</h3>
            <p className="text-gray-600">
              The Proxima <br /> 1400 W Lombard Street PMB 1140 <br />
              Baltimore, MD 21223, United States
            </p>
            <p className="mt-4"><strong>Ph:</strong> <a href="tel:+166674443988" className="text-indigo-600 hover:underline">+1-666-7444-3988</a></p>
            <p><strong>Email:</strong> <a href="mailto:contact@theproxima.org" className="text-indigo-600 hover:underline">contact@theproxima.org</a></p>
          </motion.div>

          <motion.div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all"
            initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }} viewport={{ once: true }}>
            <h3 className="text-2xl font-bold text-gray-800 mb-4">India Office</h3>
            <p className="text-gray-600">
              Proxima Conferences Private Limited <br />
              Flat 502, Plot 136, APPLE HOMES, <br />
              RK Layout, Pragathi Nagar, <br />
              Hyderabad, Telangana - 500090
            </p>
            <p className="mt-4"><strong>Ph:</strong> <a href="tel:+919160290696" className="text-indigo-600 hover:underline">+91 9160290696</a></p>
          </motion.div>
        </div>
        <span className="absolute top-20 left-10 w-16 h-16 bg-blue-300 rounded-full opacity-30 animate-bounce"></span>
        <span className="absolute bottom-10 right-20 w-24 h-24 bg-purple-300 rounded-full opacity-30 animate-ping"></span>
      </section>

      {/* Contact Form */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6 lg:px-16 max-w-4xl">
          <motion.h2 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-12"
            initial={{ opacity: 0, y: -50 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            Get in Touch
          </motion.h2>

          {result.text && (
            <div className={`mb-4 rounded-xl p-4 ${result.type === 'ok' ? 'bg-green-50 text-green-700 border border-green-200' : 'bg-red-50 text-red-700 border border-red-200'}`}>
              {result.text}
            </div>
          )}

          <motion.form
            onSubmit={onSubmit}
            className="bg-gradient-to-br from-gray-50 to-gray-100 p-10 rounded-2xl shadow-xl grid gap-8"
            initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}
          >
            <div className="grid md:grid-cols-2 gap-6">
              <div className="relative">
                <input type="text" id="name" value={form.name} onChange={(e) => onChange('name', e.target.value)}
                  className="peer p-4 w-full border border-gray-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500" placeholder=" " required />
                <label htmlFor="name" className="absolute left-4 top-2 text-gray-500 text-sm transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-gray-400 peer-placeholder-shown:text-base">
                  Your Name
                </label>
              </div>
              <div className="relative">
                <input type="email" id="email" value={form.email} onChange={(e) => onChange('email', e.target.value)}
                  className="peer p-4 w-full border border-gray-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500" placeholder=" " required />
                <label htmlFor="email" className="absolute left-4 top-2 text-gray-500 text-sm transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-gray-400 peer-placeholder-shown:text-base">
                  Your Email
                </label>
              </div>
            </div>

            <div className="relative">
              <input type="text" id="subject" value={form.subject} onChange={(e) => onChange('subject', e.target.value)}
                className="peer p-4 w-full border border-gray-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500" placeholder=" " />
              <label htmlFor="subject" className="absolute left-4 top-2 text-gray-500 text-sm transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-gray-400 peer-placeholder-shown:text-base">
                Subject
              </label>
            </div>

            <div className="relative">
              <textarea id="message" rows="5" value={form.message} onChange={(e) => onChange('message', e.target.value)}
                className="peer p-4 w-full border border-gray-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500" placeholder=" " />
              <label htmlFor="message" className="absolute left-4 top-2 text-gray-500 text-sm transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-gray-400 peer-placeholder-shown:text-base">
                Your Message
              </label>
            </div>

            <button type="submit" disabled={submitting}
              className={`px-6 py-3 text-white rounded-lg font-semibold shadow-lg transition transform ${submitting ? 'bg-gray-400 cursor-not-allowed' : 'bg-indigo-600 hover:bg-indigo-700 hover:shadow-xl hover:-translate-y-1'}`}>
              {submitting ? 'Sending…' : 'Send Message'}
            </button>
          </motion.form>
        </div>
      </section>
    </div>
  );
}
