import { motion } from 'framer-motion';
import { Github, ExternalLink, Clock } from 'lucide-react';

const projects = [
  {
    id: 1,
    title: 'Project Alpha',
    desc: 'A full-stack web application built with the MERN stack featuring real-time data and a clean, intuitive interface. Details coming soon.',
    stack: ['React', 'Node.js', 'MongoDB', 'Express'],
    image: 'https://images.pexels.com/photos/11035380/pexels-photo-11035380.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    id: 2,
    title: 'Project Beta',
    desc: 'An AI-powered tool leveraging machine learning for intelligent real-world problem solving and data analysis.',
    stack: ['Python', 'React', 'ML', 'TensorFlow'],
    image: 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    id: 3,
    title: 'Project Gamma',
    desc: 'A modern responsive web interface focused on performance, elegant design, and an exceptional user experience.',
    stack: ['React', 'TypeScript', 'Tailwind CSS'],
    image: 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
];

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};
const fadeCard = {
  hidden: { y: 28, opacity: 0 },
  show:   { y: 0,  opacity: 1, transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] } },
};

export default function Projects() {
  return (
    <section id="projects" className="py-28 bg-parchment-100 dark:bg-night-bg">
      <div className="section-container">
        <motion.div
          initial={{ y: 24, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
          className="mb-16"
        >
          <p className="section-label"><span className="w-5 h-px bg-sage-500" />Projects</p>
          <h2 className="section-heading">Featured Work</h2>
          <p className="section-subheading">Projects I've built, designed, and shipped.</p>
        </motion.div>

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {projects.map(({ id, title, desc, stack, image }) => (
            <motion.div key={id} variants={fadeCard}>
              <motion.div
                whileHover={{ y: -8 }}
                transition={{ duration: 0.28, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="group overflow-hidden rounded-glass-lg flex flex-col h-full"
                style={{
                  background: 'rgba(255,255,255,0.55)',
                  backdropFilter: 'blur(20px)',
                  WebkitBackdropFilter: 'blur(20px)',
                  border: '1px solid rgba(255,255,255,0.65)',
                  boxShadow: '0 8px 40px rgba(59,47,42,0.07)',
                }}
              >
                {/* Image */}
                <div className="relative overflow-hidden h-52">
                  <img
                    src={image}
                    alt={title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-espresso-800/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400 flex items-end justify-center pb-4">
                    <span
                      className="flex items-center gap-1.5 text-[11px] font-semibold text-parchment-100 px-3 py-1.5 rounded-full"
                      style={{
                        background: 'rgba(255,255,255,0.15)',
                        backdropFilter: 'blur(10px)',
                        border: '1px solid rgba(255,255,255,0.25)',
                      }}
                    >
                      <Clock size={11} />
                      Coming Soon
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5 flex flex-col gap-3 flex-1">
                  <h3 className="font-bold text-espresso-600 dark:text-parchment-100 tracking-tight">
                    {title}
                  </h3>
                  <p className="text-espresso-400 dark:text-parchment-300 text-sm leading-[1.7] font-light flex-1">
                    {desc}
                  </p>

                  <div className="flex flex-wrap gap-1.5">
                    {stack.map(t => (
                      <span key={t} className="chip">{t}</span>
                    ))}
                  </div>

                  <div
                    className="flex gap-2 pt-4 mt-auto"
                    style={{ borderTop: '1px solid rgba(216,210,200,0.5)' }}
                  >
                    <button
                      disabled
                      className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-semibold text-espresso-400 dark:text-parchment-400 cursor-not-allowed opacity-50 transition-all"
                      style={{
                        background: 'rgba(216,210,200,0.3)',
                        border: '1px solid rgba(216,210,200,0.5)',
                      }}
                    >
                      <Github size={13} /> GitHub
                    </button>
                    <button
                      disabled
                      className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-semibold text-espresso-400 dark:text-parchment-400 cursor-not-allowed opacity-50 transition-all"
                      style={{
                        background: 'rgba(216,210,200,0.3)',
                        border: '1px solid rgba(216,210,200,0.5)',
                      }}
                    >
                      <ExternalLink size={13} /> Live Demo
                    </button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
