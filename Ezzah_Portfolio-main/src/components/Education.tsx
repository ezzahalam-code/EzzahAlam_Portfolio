import { motion } from 'framer-motion';
import { BookOpen, CalendarDays, MapPin } from 'lucide-react';

export default function Education() {
  return (
    <section id="education" className="py-28 bg-parchment-100 dark:bg-night-bg">
      <div className="section-container">
        <motion.div
          initial={{ y: 24, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
          className="mb-16"
        >
          <p className="section-label"><span className="w-5 h-px bg-sage-500" />Education</p>
          <h2 className="section-heading">Academic Background</h2>
        </motion.div>

        <div className="relative max-w-3xl">
          <div
            className="absolute left-5 md:left-8 top-0 bottom-0 w-px"
            style={{ background: 'linear-gradient(to bottom, rgba(59,47,42,0.3), transparent)' }}
          />

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative pl-16 md:pl-24"
          >
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.2 }}
              className="absolute left-[14px] md:left-[26px] top-7 w-4 h-4 rounded-full bg-espresso-500"
              style={{
                border: '3px solid rgba(248,245,240,1)',
                boxShadow: '0 0 0 3px rgba(59,47,42,0.15)',
              }}
            />

            <div className="glass-card p-7">
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
                <div className="flex gap-4 items-start">
                  <div
                    className="w-11 h-11 rounded-[14px] flex items-center justify-center flex-shrink-0"
                    style={{
                      background: 'linear-gradient(135deg, #6B7B4F, #8FA07A)',
                      boxShadow: '0 4px 14px rgba(107,123,79,0.25)',
                    }}
                  >
                    <BookOpen size={20} className="text-parchment-50" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-espresso-600 dark:text-parchment-100 leading-tight">
                      Bachelor of Computer Applications
                    </h3>
                    <p className="text-sage-500 dark:text-sage-400 font-semibold text-sm mt-0.5">
                      Artificial Intelligence & Machine Learning
                    </p>
                    <p className="text-espresso-400 dark:text-parchment-300 text-sm mt-1 font-light">
                      The Yenepoya College
                    </p>
                  </div>
                </div>

                <div className="flex flex-col gap-1.5 sm:items-end shrink-0">
                  <span className="inline-flex items-center gap-1.5 text-xs text-espresso-400 dark:text-parchment-300 font-medium">
                    <CalendarDays size={12} /> 2025 – 2028
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs text-espresso-400 dark:text-parchment-300 font-medium">
                    <MapPin size={12} /> Mangalore, KA
                  </span>
                  <span
                    className="mt-1 px-2.5 py-0.5 rounded-full text-[10px] font-semibold text-espresso-500 dark:text-parchment-300 tracking-wide"
                    style={{
                      background: 'rgba(59,47,42,0.08)',
                      border: '1px solid rgba(59,47,42,0.15)',
                    }}
                  >
                    Ongoing
                  </span>
                </div>
              </div>

              <p className="text-espresso-400 dark:text-parchment-300 text-sm leading-[1.8] font-light mb-5">
                Pursuing a comprehensive program that blends core computer science fundamentals with cutting-edge AI and ML concepts — covering deep learning, neural networks, data science, and modern software engineering practices.
              </p>

              <div className="flex flex-wrap gap-2">
                {['Artificial Intelligence', 'Machine Learning', 'Data Science', 'Software Engineering', 'Python', 'Algorithms'].map(t => (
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
