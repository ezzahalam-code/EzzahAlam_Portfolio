import { motion } from 'framer-motion';
import { Award, Clock } from 'lucide-react';

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};
const fadeCard = {
  hidden: { y: 20, opacity: 0 },
  show:   { y: 0,  opacity: 1, transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] } },
};

export default function Certifications() {
  return (
    <section id="certifications" className="py-28 bg-parchment-200/60 dark:bg-night-surface/60">
      <div className="section-container">
        <motion.div
          initial={{ y: 24, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
          className="mb-16"
        >
          <p className="section-label"><span className="w-5 h-px bg-sage-500" />Certifications</p>
          <h2 className="section-heading">Credentials</h2>
          <p className="section-subheading">Professional certifications and achievements.</p>
        </motion.div>

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {[1, 2, 3].map(id => (
            <motion.div key={id} variants={fadeCard}>
              <div
                className="rounded-glass min-h-44 flex flex-col items-center justify-center gap-4 text-center py-10 px-6 transition-all duration-300 hover:-translate-y-1"
                style={{
                  background: 'rgba(255,255,255,0.35)',
                  backdropFilter: 'blur(16px)',
                  WebkitBackdropFilter: 'blur(16px)',
                  border: '1.5px dashed rgba(216,210,200,0.8)',
                }}
              >
                <div
                  className="w-11 h-11 rounded-full flex items-center justify-center"
                  style={{ background: 'rgba(216,210,200,0.4)', border: '1px solid rgba(196,187,173,0.5)' }}
                >
                  <Award size={20} className="text-espresso-400 dark:text-parchment-400" />
                </div>
                <div>
                  <p className="font-semibold text-espresso-500 dark:text-parchment-300 text-sm">
                    More certifications
                  </p>
                  <p className="text-espresso-300 dark:text-parchment-400 text-xs mt-1 flex items-center justify-center gap-1 font-light">
                    <Clock size={11} /> Coming Soon
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
