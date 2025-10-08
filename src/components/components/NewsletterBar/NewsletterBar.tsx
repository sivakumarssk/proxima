import { useState } from "react";
import { Mail } from "lucide-react";

const API = "https://admin.theproxima.org";
const ENDPOINT = `${API}/api`;

export default function NewsletterBar() {
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState({ type: "", text: "" });

  const subscribe = async (e) => {
    e.preventDefault();
    if (!email) return;
    setSubmitting(true);
    setResult({ type: "", text: "" });
    try {
      const res = await fetch(`${ENDPOINT}/newsletter/subscribe`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json?.message || "Subscription failed");
      setResult({ type: "ok", text: "Thanks! You're subscribed." });
      setEmail("");
    } catch (e) {
      setResult({ type: "err", text: e.message || "Something went wrong." });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="relative">
      {/* Attractive gradient bar */}
      <div className="container mx-auto px-6 lg:px-16 mt-10">
        <div className="relative -translate-y-2 ">
          <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white rounded-2xl shadow-2xl p-8 md:p-10">
            <div className="grid md:grid-cols-2 gap-6 items-center">
              <div>
                <h3 className="text-2xl md:text-3xl font-extrabold">Stay in the loop</h3>
                <p className="opacity-90 mt-2">
                  Get fresh updates on conferences, deadlines & exclusive offers.
                </p>
              </div>
              <form onSubmit={subscribe} className="flex bg-white/10 rounded-xl overflow-hidden backdrop-blur">
                <div className="relative flex-1">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 opacity-80" size={18} />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="w-full pl-10 pr-4 py-3 bg-transparent placeholder-white/80 text-white outline-none"
                  />
                </div>
                <button
                  type="submit"
                  disabled={submitting}
                  className={`px-5 md:px-6 font-semibold bg-white text-indigo-700 hover:bg-gray-100 transition ${
                    submitting ? "opacity-70 cursor-not-allowed" : ""
                  }`}
                >
                  Subscribe
                </button>
              </form>
            </div>

            {/* Small status message */}
            {result.text && (
              <div
                className={`mt-3 text-sm rounded-md px-3 py-2 inline-block ${
                  result.type === "ok" ? "bg-white/15" : "bg-black/20"
                }`}
              >
                {result.text}
              </div>
            )}

            {/* Decorative bubbles */}
            <span className="absolute -top-3 -left-3 w-16 h-16 bg-white/10 rounded-full blur-xl" />
            <span className="absolute -bottom-4 right-6 w-24 h-24 bg-white/10 rounded-full blur-2xl" />
          </div>
        </div>
      </div>
    </div>
  );
}
