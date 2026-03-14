import React, { useState } from 'react';
import { motion } from 'framer-motion';

const fadeUp = { hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0 } };

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    // Simulate sending
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1500);
  };

  return (
    <section id="contact" className="relative py-24 px-6">
      <div className="absolute right-0 top-1/2 w-80 h-80 bg-teal-500/5 rounded-full blur-3xl" />
      <div className="absolute left-0 bottom-0 w-64 h-64 bg-medical-500/5 rounded-full blur-3xl" />

      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-teal-400 text-sm uppercase tracking-widest mb-3 font-medium">Get In Touch</p>
          <h2 className="section-title">Contact Me</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-teal-500 to-medical-500 mx-auto rounded-full mt-4" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-10">
          {/* Info column */}
          <motion.div
            variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h3 className="font-display font-bold text-2xl text-white mb-4">Let's Connect</h3>
            <p className="text-white/60 leading-relaxed mb-8">
              I'm open to clinical research opportunities, internships, collaborations, and mentorship in the field of pharmacovigilance and regulatory affairs.
            </p>

            {/* Contact items */}
            {[
              { icon: '📧', label: 'Email', value: 'harshithamende2619@gmail.com', href: 'mailto:harshithamende2619@gmail.com' },
              { icon: '📱', label: 'Phone', value: '+91 9848681189', href: 'tel:+919848681189' },
              { icon: '📍', label: 'Location', value: 'Vijayawada, Andhra Pradesh, India', href: null },
            ].map((item) => (
              <motion.div
                key={item.label}
                className="flex items-center gap-4 mb-5 group"
                whileHover={{ x: 6 }}
              >
                <div className="w-12 h-12 rounded-xl glass border border-teal-500/30 flex items-center justify-center text-xl flex-shrink-0 group-hover:border-teal-400/50 transition-colors">
                  {item.icon}
                </div>
                <div>
                  <p className="text-white/40 text-xs uppercase tracking-wider">{item.label}</p>
                  {item.href ? (
                    <a href={item.href} className="text-white/80 text-sm hover:text-teal-400 transition-colors">
                      {item.value}
                    </a>
                  ) : (
                    <p className="text-white/80 text-sm">{item.value}</p>
                  )}
                </div>
              </motion.div>
            ))}

            {/* Professional Profiles */}
            <div className="mt-8">
              <p className="text-white/40 text-xs uppercase tracking-wider mb-3">Professional Profiles</p>
              <motion.a
                href="https://www.linkedin.com/in/harshitha-mende"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="View Harshitha Mende's LinkedIn Profile"
                className="flex items-center gap-4 p-4 rounded-2xl glass border border-blue-500/30 hover:border-blue-400/60 hover:bg-blue-500/10 transition-all duration-300 group"
                whileHover={{ x: 6 }}
              >
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg"
                  style={{ background: 'linear-gradient(135deg,#0077B5,#005885)', boxShadow: '0 4px 16px rgba(0,119,181,0.35)' }}
                >
                  <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                </div>
                <div className="flex-1">
                  <p className="text-white/80 text-sm font-semibold group-hover:text-blue-300 transition-colors">LinkedIn</p>
                  <p className="text-white/40 text-xs">linkedin.com/in/harshitha-mende</p>
                </div>
                <svg className="w-4 h-4 text-white/30 group-hover:text-blue-400 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </motion.a>
            </div>

            {/* Social icon row */}
            <div className="flex gap-3 mt-5">
              <motion.a
                href="https://www.linkedin.com/in/harshitha-mende"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Connect with Harshitha Mende on LinkedIn"
                title="Connect on LinkedIn"
                className="w-10 h-10 rounded-xl flex items-center justify-center text-white shadow-lg"
                style={{ background: 'linear-gradient(135deg,#0077B5,#005885)' }}
                whileHover={{ scale: 1.15, y: -3, boxShadow: '0 6px 24px rgba(0,119,181,0.5)' }}
                whileTap={{ scale: 0.9 }}
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </motion.a>
              <motion.a
                href="mailto:harshithamende2619@gmail.com"
                aria-label="Email Harshitha Mende"
                title="Send Email"
                className="w-10 h-10 rounded-xl flex items-center justify-center text-white shadow-lg"
                style={{ background: 'linear-gradient(135deg,#14b8a6,#0d9488)' }}
                whileHover={{ scale: 1.15, y: -3, boxShadow: '0 6px 24px rgba(20,184,166,0.5)' }}
                whileTap={{ scale: 0.9 }}
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </motion.a>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="glass rounded-2xl p-10 text-center border border-teal-500/30"
              >
                <div className="text-5xl mb-4">🎉</div>
                <h3 className="font-display font-bold text-xl text-white mb-2">Message Sent!</h3>
                <p className="text-white/60 text-sm">
                  Thank you for reaching out. I'll get back to you soon!
                </p>
                <motion.button
                  onClick={() => { setSubmitted(false); setForm({ name: '', email: '', message: '' }); }}
                  className="mt-6 px-6 py-2 rounded-xl glass border border-teal-500/30 text-teal-400 text-sm hover:bg-teal-500/10 transition-colors"
                  whileHover={{ scale: 1.05 }}
                >
                  Send Another
                </motion.button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="glass rounded-2xl p-8 border border-white/10">
                {/* Name */}
                <div className="mb-5">
                  <label className="block text-white/60 text-xs uppercase tracking-wider mb-2" htmlFor="contact-name">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Harshitha Mende"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder-white/20 focus:outline-none focus:border-teal-500/50 focus:bg-white/8 transition-all"
                  />
                </div>
                {/* Email */}
                <div className="mb-5">
                  <label className="block text-white/60 text-xs uppercase tracking-wider mb-2" htmlFor="contact-email">
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder-white/20 focus:outline-none focus:border-teal-500/50 focus:bg-white/8 transition-all"
                  />
                </div>
                {/* Message */}
                <div className="mb-6">
                  <label className="block text-white/60 text-xs uppercase tracking-wider mb-2" htmlFor="contact-message">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    required
                    value={form.message}
                    onChange={handleChange}
                    placeholder="I'd love to discuss a research opportunity..."
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder-white/20 focus:outline-none focus:border-teal-500/50 focus:bg-white/8 transition-all resize-none"
                  />
                </div>
                {/* Submit */}
                <motion.button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-teal-500 to-medical-500 text-white font-semibold text-sm shadow-lg shadow-teal-500/30 hover:shadow-teal-500/50 transition-all duration-300 disabled:opacity-70 flex items-center justify-center gap-2"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  id="send-message-btn"
                >
                  {loading ? (
                    <>
                      <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                      </svg>
                      Sending...
                    </>
                  ) : (
                    <>
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                      </svg>
                      Send Message
                    </>
                  )}
                </motion.button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
