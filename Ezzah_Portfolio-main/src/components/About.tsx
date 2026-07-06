import { motion } from 'framer-motion';
import { GraduationCap, Briefcase, Code2, Lightbulb } from 'lucide-react';

const highlights = [
  {
    icon: GraduationCap,
    title: 'BCA – AI & ML',
    desc: 'Bachelor of Computer Applications with specialization in Artificial Intelligence and Machine Learning at The Yenepoya College.',
  },
  {
    icon: Briefcase,
    title: 'Intern @ Zephyr',
    desc: 'Full Stack Web Development Intern at Zephyr Company, Mangalore — building real-world web applications.',
  },
  {
    icon: Code2,
    title: 'Full Stack Focus',
    desc: 'Passionate about end-to-end solutions with the MERN stack and Python-based backends.',
  },
  {
    icon: Lightbulb,
    title: 'Problem Solver',
    desc: 'Loves discovering elegant, efficient solutions to real-world problems through software.',
  },
];

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};
const fadeCard = {
  hidden: { y: 24, opacity: 0 },
  show:   { y: 0,  opacity: 1, transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] } },
};

export default function About() {
  return (
    <section id="about" className="py-28 bg-parchment-200/60 dark:bg-night-surface/60">
      <div className="section-container">
        <motion.div
          initial={{ y: 24, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
          className="mb-16"
        >
          <p className="section-label"><span className="w-5 h-px bg-sage-500" />About Me</p>
          <h2 className="section-heading">Who I Am</h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Bio */}
          <motion.div
            initial={{ x: -24, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="flex flex-col gap-5"
          >
            <p className="text-espresso-500 dark:text-parchment-200 leading-[1.8] text-lg font-light">
              I'm <span className="font-semibold text-espresso-600 dark:text-parchment-100">Ezzah Alam</span>, a Full Stack Web Development Intern currently pursuing my Bachelor of Computer Applications with a specialization in Artificial Intelligence & Machine Learning.
            </p>
            <p className="text-espresso-400 dark:text-parchment-300 leading-[1.8] font-light">
              Based in Mangalore, Karnataka, I work at Zephyr Company where I develop responsive, high-performance web applications using modern technologies like the MERN stack and Python.
            </p>
            <p className="text-espresso-400 dark:text-parchment-300 leading-[1.8] font-light">
              I'm deeply passionate about learning new technologies, crafting clean user experiences, and bridging the worlds of web development and artificial intelligence.
            </p>

            <div className="flex flex-wrap gap-2.5 pt-2">
              {['Open to Opportunities', 'Mangalore, KA', 'BCA 2025–2028'].map(tag => (
                <span key={tag} className="chip">{tag}</span>
              ))}
            </div>
          </motion.div>

          {/* Highlight cards */}
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {highlights.map(({ icon: Icon, title, desc }) => (
              <motion.div key={title} variants={fadeCard}>
                <div className="glass-card p-5 h-full flex flex-col gap-3">
                  <div className="w-9 h-9 rounded-xl flex items-center justify-center"
                    style={{ background: 'rgba(143,160,122,0.15)', border: '1px solid rgba(143,160,122,0.25)' }}
                  >
                    <Icon size={17} className="text-sage-500 dark:text-sage-400" />
                  </div>
                  <h3 className="font-semibold text-espresso-600 dark:text-parchment-100 text-sm">{title}</h3>
                  <p className="text-espresso-400 dark:text-parchment-300 text-xs leading-[1.7] font-light">{desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
