"use client";

import { useState } from "react";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!name || !email || !message) {
      alert("Please fill all fields");
      return;
    }

    setSubmitted(true);

    setName("");
    setEmail("");
    setMessage("");

    setTimeout(() => {
      setSubmitted(false);
    }, 3000);
  };

  return (
    <section
      id="contact"
      className="py-24 px-6 bg-gradient-to-br from-zinc-950 via-slate-900 to-indigo-950 text-white"
    >
      <div className="max-w-2xl mx-auto">

        {/* Heading */}
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
          Contact Us
        </h2>

        <p className="text-gray-300 text-center mb-10 leading-relaxed">
          Let’s build something amazing together.
        </p>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">

          <input
            type="text"
            placeholder="Your Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full rounded-xl border border-white/20 bg-white/10 backdrop-blur-md px-4 py-3 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />

          <input
            type="email"
            placeholder="Your Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-xl border border-white/20 bg-white/10 backdrop-blur-md px-4 py-3 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />

          <textarea
            placeholder="Your Message"
            rows={5}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="w-full rounded-xl border border-white/20 bg-white/10 backdrop-blur-md px-4 py-3 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-400 resize-none"
          />

          <button
            type="submit"
            className="w-full rounded-xl bg-white py-3 font-semibold text-slate-900 transition duration-300 hover:bg-gray-300"
          >
            Send Message
          </button>

        </form>

        {/* Success Message */}
        {submitted && (
          <p className="mt-6 text-center font-medium text-green-300">
            ✓ Message sent successfully!
          </p>
        )}

      </div>
    </section>
  );
}