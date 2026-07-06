import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Github, Linkedin, Instagram, Send, CheckCircle } from 'lucide-react';

const info = [
  { icon: Mail,  label: 'Email',    value: 'ezzahfayazalam@gmail.com', href: 'mailto:ezzahfayazalam@gmail.com' },
  { icon: Phone, label: 'Phone',    value: '+91 83107 26960',           href: 'tel:+918310726960' },
  { icon: MapPin,label: 'Location', value: 'Mangalore, Karnataka',      href: '#' },
];

const socials = [
  { icon: Github,    label: 'GitHub',    href: '#' },
  { icon: Linkedin,  label: 'LinkedIn',  href: '#' },
  { icon: Instagram, label: 'Instagram', href: '#' },
];

export default function Contact() {
  const [form, setForm]           = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading]     = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise(r => setTimeout(r, 1200));
    setLoading(false);
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-28 bg-parchment-200/60 dark:bg-night-surface/60">
      <div className="section-container">
        <motion.div
          initial={{ y: 24, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
          className="mb-16"
        >
          <p className="section-label"><span className="w-5 h-px bg-sage-500" />Contact</p>
          <h2 className="section-heading">Get In Touch</h2>
          <p className="section-subheading">Have a project or opportunity in mind? Let's connect.</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-10 items-start">
          {/* Left */}
          <motion.div
            initial={{ x: -24, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="flex flex-col gap-7"
          >
            <p className="text-espresso-400 dark:text-parchment-300 font-light leading-[1.8] text-base">
              I'm currently open to internship extensions, freelance projects, and collaboration. Don't hesitate to reach out — I'd love to hear from you.
            </p>

            <div className="flex flex-col gap-4">
              {info.map(({ icon: Icon, label, value, href }) => (
                <a key={label} href={href} className="flex items-center gap-4 group">
                  <div
                    className="w-10 h-10 rounded-[12px] flex items-center justify-center transition-all duration-200 group-hover:shadow-sage-glow-sm"
                    style={{
                      background: 'rgba(255,255,255,0.55)',
                      backdropFilter: 'blur(12px)',
                      border: '1px solid rgba(255,255,255,0.65)',
                    }}
                  >
                    <Icon size={16} className="text-sage-500 dark:text-sage-400 group-hover:text-sage-600 transition-colors" />
                  </div>
                  <div>
                    <p className="text-[10px] font-semibold text-espresso-300 dark:text-parchment-400 uppercase tracking-[0.12em]">{label}</p>
                    <p className="text-espresso-600 dark:text-parchment-200 font-medium text-sm">{value}</p>
                  </div>
                </a>
              ))}
            </div>

            <div className="flex gap-2.5">
              {socials.map(({ icon: Icon, label, href }) => (
                <motion.a
                  key={label}
                  href={href}
                  aria-label={label}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.93 }}
                  className="w-10 h-10 rounded-[12px] flex items-center justify-center text-espresso-500 dark:text-parchment-300 transition-all duration-200 hover:shadow-sage-glow-sm"
                  style={{
                    background: 'rgba(255,255,255,0.55)',
                    backdropFilter: 'blur(12px)',
                    border: '1px solid rgba(255,255,255,0.65)',
                  }}
                >
                  <Icon size={16} />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Right: form */}
          <motion.div
            initial={{ x: 24, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            {submitted ? (
              <motion.div
                initial={{ scale: 0.88, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="glass-card p-10 flex flex-col items-center gap-4 text-center"
              >
                <div
                  className="w-14 h-14 rounded-full flex items-center justify-center"
                  style={{ background: 'rgba(143,160,122,0.15)', border: '1px solid rgba(143,160,122,0.3)' }}
                >
                  <CheckCircle size={26} className="text-sage-500" />
                </div>
                <h3 className="font-bold text-xl text-espresso-600 dark:text-parchment-100">Message Sent!</h3>
                <p className="text-espresso-400 dark:text-parchment-300 text-sm font-light">
                  Thanks for reaching out. I'll get back to you shortly.
                </p>
                <button
                  onClick={() => { setSubmitted(false); setForm({ name: '', email: '', message: '' }); }}
                  className="btn-glass text-xs mt-2"
                >
                  Send Another
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="glass-card p-7 flex flex-col gap-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="col-span-2 sm:col-span-1">
                    <label className="block text-[10px] font-semibold text-espresso-400 dark:text-parchment-400 mb-2 uppercase tracking-[0.12em]">
                      Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      required
                      placeholder="Your name"
                      className="field"
                    />
                  </div>
                  <div className="col-span-2 sm:col-span-1">
                    <label className="block text-[10px] font-semibold text-espresso-400 dark:text-parchment-400 mb-2 uppercase tracking-[0.12em]">
                      Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      required
                      placeholder="your@email.com"
                      className="field"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-semibold text-espresso-400 dark:text-parchment-400 mb-2 uppercase tracking-[0.12em]">
                    Message
                  </label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    placeholder="Tell me about your project..."
                    className="field resize-none"
                  />
                </div>

                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  disabled={loading}
                  className="btn-primary justify-center py-3 disabled:opacity-70 mt-1"
                >
                  {loading
                    ? <span className="w-4 h-4 border-2 border-parchment-100/40 border-t-parchment-100 rounded-full animate-spin" />
                    : <Send size={14} />
                  }
                  {loading ? 'Sending…' : 'Send Message'}
                </motion.button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
