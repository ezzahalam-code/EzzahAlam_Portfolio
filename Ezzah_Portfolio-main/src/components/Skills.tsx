import { motion } from 'framer-motion';
import { Monitor, Server, Database, Wrench, Users } from 'lucide-react';

const groups = [
  {
    label: 'Frontend',
    icon: Monitor,
    skills: ['HTML', 'CSS', 'JavaScript', 'React', 'Tailwind CSS'],
    accent: 'rgba(143,160,122,0.18)',
    accentBorder: 'rgba(143,160,122,0.35)',
  },
  {
    label: 'Backend',
    icon: Server,
    skills: ['Node.js', 'Express', 'PHP', 'Python', 'Java'],
    accent: 'rgba(59,47,42,0.10)',
    accentBorder: 'rgba(59,47,42,0.18)',
  },
  {
    label: 'Database',
    icon: Database,
    skills: ['MySQL'],
    accent: 'rgba(107,123,79,0.14)',
    accentBorder: 'rgba(107,123,79,0.28)',
  },
  {
    label: 'Tools',
    icon: Wrench,
    skills: ['Git', 'GitHub', 'VS Code'],
    accent: 'rgba(216,210,200,0.45)',
    accentBorder: 'rgba(196,187,173,0.5)',
  },
  {
    label: 'Soft Skills',
    icon: Users,
    skills: ['Teamwork', 'Communication', 'Problem Solving', 'Adaptability'],
    accent: 'rgba(143,160,122,0.12)',
    accentBorder: 'rgba(143,160,122,0.25)',
  },
];

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09 } },
};
const fadeCard = {
  hidden: { y: 24, opacity: 0 },
  show:   { y: 0,  opacity: 1, transition: { duration: 0.55, ease: [0.25, 0.46, 0.45, 0.94] } },
};

export default function Skills() {
  return (
    <section id="skills" className="py-28 bg-parchment-200/60 dark:bg-night-surface/60">
      <div className="section-container">
        <motion.div
          initial={{ y: 24, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
          className="mb-16"
        >
          <p className="section-label"><span className="w-5 h-px bg-sage-500" />Skills</p>
          <h2 className="section-heading">What I Work With</h2>
          <p className="section-subheading">Technologies and tools I use to bring ideas to life.</p>
        </motion.div>

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {groups.map(({ label, icon: Icon, skills, accent, accentBorder }) => (
            <motion.div key={label} variants={fadeCard}>
              <div className="glass-card p-6 h-full flex flex-col gap-5">
                <div className="flex items-center gap-3">
                  <div
                    className="w-9 h-9 rounded-[10px] flex items-center justify-center"
                    style={{ background: accent, border: `1px solid ${accentBorder}` }}
                  >
                    <Icon size={17} className="text-espresso-500 dark:text-parchment-200" />
                  </div>
                  <h3 className="font-bold text-espresso-600 dark:text-parchment-100 tracking-tight">
                    {label}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {skills.map((skill, i) => (
                    <motion.span
                      key={skill}
                      initial={{ scale: 0.85, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.08 + i * 0.04, duration: 0.3 }}
                      whileHover={{ scale: 1.06 }}
                      className="chip"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
