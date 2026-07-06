import { motion } from 'framer-motion';
import { Briefcase, CalendarDays, MapPin } from 'lucide-react';

const responsibilities = [
  'Developing responsive web applications with modern HTML, CSS, and JavaScript',
  'Building full-stack features using the MERN stack (MongoDB, Express, React, Node.js)',
  'Python scripting and backend service development',
  'Integrating REST APIs and backend services with frontend interfaces',
  'Writing tests and performing end-to-end debugging',
  'Optimizing application performance and load times',
  'Collaborating within an agile team environment',
];

export default function Experience() {
  return (
    <section id="experience" className="py-28 bg-parchment-100 dark:bg-night-bg">
      <div className="section-container">
        <motion.div
          initial={{ y: 24, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
          className="mb-16"
        >
          <p className="section-label"><span className="w-5 h-px bg-sage-500" />Experience</p>
          <h2 className="section-heading">My Journey</h2>
        </motion.div>

        <div className="relative max-w-3xl">
          {/* Timeline spine */}
          <div
            className="absolute left-5 md:left-8 top-0 bottom-0 w-px"
            style={{ background: 'linear-gradient(to bottom, rgba(143,160,122,0.5), transparent)' }}
          />

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative pl-16 md:pl-24"
          >
            {/* Dot */}
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.2 }}
              className="absolute left-[14px] md:left-[26px] top-7 w-4 h-4 rounded-full bg-sage-400 shadow-sage-glow-sm"
              style={{ border: '3px solid rgba(248,245,240,1)', boxShadow: '0 0 0 3px rgba(143,160,122,0.2)' }}
            />

            <div className="glass-card p-7">
              {/* Header */}
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-7">
                <div className="flex gap-4 items-start">
                  <div
                    className="w-11 h-11 rounded-[14px] flex items-center justify-center flex-shrink-0"
                    style={{
                      background: 'linear-gradient(135deg, #3B2F2A, #6B7B4F)',
                      boxShadow: '0 4px 14px rgba(59,47,42,0.25)',
                    }}
                  >
                    <Briefcase size={20} className="text-parchment-50" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-espresso-600 dark:text-parchment-100 leading-tight">
                      Full Stack Web Development Intern
                    </h3>
                    <p className="text-sage-500 dark:text-sage-400 font-semibold text-sm mt-0.5">
                      Zephyr Company
                    </p>
                  </div>
                </div>

                <div className="flex flex-col gap-1.5 sm:items-end shrink-0">
                  <span className="inline-flex items-center gap-1.5 text-xs text-espresso-400 dark:text-parchment-300 font-medium">
                    <CalendarDays size={12} /> July 2026 – Present
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs text-espresso-400 dark:text-parchment-300 font-medium">
                    <MapPin size={12} /> Mangalore, KA
                  </span>
                  <span
                    className="mt-1 px-2.5 py-0.5 rounded-full text-[10px] font-semibold text-sage-600 dark:text-sage-400 tracking-wide"
                    style={{
                      background: 'rgba(143,160,122,0.15)',
                      border: '1px solid rgba(143,160,122,0.3)',
                    }}
                  >
                    Active
                  </span>
                </div>
              </div>

              {/* Responsibilities */}
              <ul className="flex flex-col gap-3">
                {responsibilities.map((r, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: -8 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.06, duration: 0.4 }}
                    className="flex gap-3 items-start"
                  >
                    <span className="mt-[7px] w-1 h-1 rounded-full bg-sage-400 flex-shrink-0" />
                    <span className="text-espresso-400 dark:text-parchment-300 text-sm leading-[1.7] font-light">{r}</span>
                  </motion.li>
                ))}
              </ul>

              {/* Tech chips */}
              <div
                className="flex flex-wrap gap-2 mt-7 pt-6"
                style={{ borderTop: '1px solid rgba(216,210,200,0.5)' }}
              >
                {['React', 'Node.js', 'Express', 'MongoDB', 'Python', 'JavaScript', 'HTML/CSS'].map(t => (
                  <span key={t} className="chip">{t}</span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
