import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer
      className="py-8 border-t"
      style={{
        background: 'rgba(248,245,240,0.8)',
        borderColor: 'rgba(216,210,200,0.6)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
      }}
    >
      <div className="section-container">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          <span className="font-display font-bold text-espresso-600 dark:text-parchment-200 tracking-tight">
            Ezzah Alam
          </span>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex items-center gap-1.5 text-xs text-espresso-400 dark:text-parchment-400 font-medium"
          >
            Designed & Developed by Ezzah Alam
            <Heart size={11} className="text-sage-500 fill-sage-400" />
            {year}
          </motion.p>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="text-xs font-semibold text-espresso-400 dark:text-parchment-400 hover:text-espresso-600 dark:hover:text-parchment-200 transition-colors tracking-wide uppercase"
          >
            Back to top
          </button>
        </div>
      </div>
    </footer>
  );
}
