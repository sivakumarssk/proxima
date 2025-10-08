import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import HeroSection from "../helpers/HeroSection";

const API = "https://admin.theproxima.org";

export default function SponsorsPage() {
  const [formData, setFormData] = useState({
    title: "Dr.",
    name: "",
    email: "",
    organization: "",
    phone: "",
    city: "",
    country: "",
    sponsor: "", // optional
  });

  const [conferences, setConferences] = useState([]);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState({ t: "", c: "" });
  const [guidelines, setGuidelines] = useState("");

  // Fetch guidelines on load
  useEffect(() => {
    fetch(`${API}/api/guidelines`)
      .then((res) => res.json())
      .then((json) => {
        if (json.success && json.data) setGuidelines(json.data.speaker);
      })
      .catch(() => setGuidelines(""));
  }, []);

  useEffect(() => {
    fetch(`${API}/api/conferences`)
      .then((res) => res.json())
      .then((json) => {
        if (json.success && Array.isArray(json.data)) setConferences(json.data);
      })
      .catch(() => setConferences([]));
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((s) => ({ ...s, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg({ t: "", c: "" });

    if (!formData.name || !formData.email || !formData.country) {
      setMsg({ t: "err", c: "Please fill Name, Email, and Country." });
      return;
    }

    setBusy(true);
    try {
      const res = await fetch(`${API}/api/sponsors`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.message || "Submission failed");

      setMsg({ t: "ok", c: "Thank you! Your sponsorship form has been submitted." });
      setFormData({
        title: "Dr.",
        name: "",
        email: "",
        organization: "",
        phone: "",
        city: "",
        country: "",
        sponsor: "",
      });
    } catch (err) {
      setMsg({ t: "err", c: err.message });
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="overflow-hidden">
      <HeroSection
        title="Become a Sponsor"
        subtitle="Partner with us and showcase your brand to a global audience."
        bgImage="https://images.unsplash.com/photo-1506784983877-45594efa4cbe?q=80&w=1600"
      />

      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-6 lg:px-16 max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="bg-white rounded-2xl shadow-lg p-8 md:p-10 space-y-6"
          >
            <h2 className="text-3xl font-semibold text-gray-800">Sponsorship Interest Form</h2>

            {msg.c && (
              <div
                className={`rounded-xl px-4 py-3 text-sm ${
                  msg.t === "ok"
                    ? "bg-green-50 text-green-700 border border-green-200"
                    : "bg-red-50 text-red-700 border border-red-200"
                }`}
              >
                {msg.c}
              </div>
            )}

            <form onSubmit={handleSubmit} className="grid gap-6">
              {/* Row 1 */}
              <div className="grid md:grid-cols-3 gap-4">
                <label className="flex flex-col gap-1">
                  <span className="text-sm text-gray-700">Title</span>
                  <select
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    className="border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
                  >
                    <option>Dr.</option>
                    <option>Mr.</option>
                    <option>Ms.</option>
                    <option>Prof.</option>
                  </select>
                </label>

                <label className="flex flex-col gap-1 md:col-span-2">
                  <span className="text-sm text-gray-700">Full Name *</span>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
                    placeholder="Enter your name"
                    required
                  />
                </label>
              </div>

              {/* Row 2 */}
              <div className="grid md:grid-cols-2 gap-4">
                <label className="flex flex-col gap-1">
                  <span className="text-sm text-gray-700">Email *</span>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
                    placeholder="you@example.com"
                    required
                  />
                </label>

                <label className="flex flex-col gap-1">
                  <span className="text-sm text-gray-700">Organization</span>
                  <input
                    type="text"
                    name="organization"
                    value={formData.organization}
                    onChange={handleChange}
                    className="border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
                    placeholder="Your organization"
                  />
                </label>
              </div>

              {/* Row 3 */}
              <div className="grid md:grid-cols-3 gap-4">
                <label className="flex flex-col gap-1">
                  <span className="text-sm text-gray-700">Phone *</span>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
                    placeholder="Phone number"
                    required
                  />
                </label>

                <label className="flex flex-col gap-1">
                  <span className="text-sm text-gray-700">City *</span>
                  <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    className="border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
                    placeholder="City"
                    required
                  />
                </label>

                <label className="flex flex-col gap-1">
                  <span className="text-sm text-gray-700">Country *</span>
                  <input
                    type="text"
                    name="country"
                    value={formData.country}
                    onChange={handleChange}
                    required
                    className="border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
                    placeholder="Country"
                  />
                </label>
              </div>

              {/* Sponsor dropdown */}
              <label className="flex flex-col gap-1">
                <span className="text-sm text-gray-700">Sponsor for Conference</span>
                <select
                  name="sponsor"
                  value={formData.sponsor}
                  onChange={handleChange}
                  className="border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
                >
                  <option value="">Select Conference</option>
                  {conferences.map((c) => (
                    <option key={c._id} value={c._id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </label>

              <button
                type="submit"
                disabled={busy}
                className={`w-full py-3 rounded-lg text-white font-semibold transition ${
                  busy ? "bg-gray-400 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700"
                }`}
              >
                {busy ? "Submitting..." : "Submit"}
              </button>
            </form>
          </motion.div>
        </div>

         <div className="overflow-hidden">
      {/* ...existing Hero and Form code... */}

      {/* Sponsorship Guidelines Section */}
      {guidelines && (
        <section className="py-16">
          <div className="container px-2 lg:px- max-w-4xl">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6">
              Sponsorship Guidelines
            </h2>
            <div
              className="prose max-w-none text-gray-700"
              dangerouslySetInnerHTML={{ __html: guidelines }}
            />
          </div>
        </section>
      )}
    </div>
      </section>
    </div>
  );
}
