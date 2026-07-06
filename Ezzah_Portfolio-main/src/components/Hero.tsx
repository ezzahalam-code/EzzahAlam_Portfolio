import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Download, Mail, ArrowDown } from 'lucide-react';

const fadeUp = (delay = 0) => ({
  initial: { y: 32, opacity: 0 },
  animate:  { y: 0,  opacity: 1 },
  transition: { duration: 0.75, ease: [0.25, 0.46, 0.45, 0.94], delay },
});

export default function Hero() {
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = glowRef.current;
    if (!el) return;
    const move = (e: MouseEvent) => {
      el.style.left = `${e.clientX}px`;
      el.style.top  = `${e.clientY}px`;
    };
    window.addEventListener('mousemove', move);
    return () => window.removeEventListener('mousemove', move);
  }, []);

  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden bg-parchment-gradient dark:bg-night-bg noise-overlay">
      {/* Cursor-following glow */}
      <div
        ref={glowRef}
        id="cursor-glow"
        className="hidden lg:block"
        style={{ left: '50%', top: '50%' }}
      />

      {/* Ambient blobs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          animate={{ y: [0, -28, 0], x: [0, 18, 0], scale: [1, 1.05, 1] }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-32 -right-32 w-[500px] h-[500px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(143,160,122,0.13) 0%, transparent 70%)' }}
        />
        <motion.div
          animate={{ y: [0, 22, 0], x: [0, -16, 0] }}
          transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -bottom-40 -left-32 w-[460px] h-[460px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(107,79,59,0.09) 0%, transparent 70%)' }}
        />
        <motion.div
          animate={{ y: [0, -14, 0] }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut', delay: 3 }}
          className="absolute top-1/3 left-1/2 -translate-x-1/2 w-80 h-80 rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(143,160,122,0.07) 0%, transparent 70%)' }}
        />
      </div>

      <div className="section-container relative z-10 py-32 md:py-0">
        <div className="grid md:grid-cols-2 gap-12 items-center min-h-screen md:min-h-0 md:py-36">

          {/* Left: copy */}
          <div className="flex flex-col gap-6">
            <motion.div {...fadeUp(0.1)} className="inline-flex items-center gap-2.5">
              <span className="flex h-2 w-2 rounded-full bg-sage-400 animate-pulse-soft" />
              <span className="text-xs font-semibold text-sage-500 dark:text-sage-400 tracking-[0.18em] uppercase">
                Available for Opportunities
              </span>
            </motion.div>

            <motion.div {...fadeUp(0.2)}>
              <p className="text-lg text-espresso-400 dark:text-parchment-300 font-light mb-1">
                Hi, I'm
              </p>
              <h1 className="font-display text-6xl sm:text-7xl font-extrabold leading-[1.0] tracking-tight">
                <span className="text-gradient">Ezzah</span>
                <br />
                <span className="text-espresso-600 dark:text-parchment-100">Alam</span>
              </h1>
            </motion.div>

            <motion.div {...fadeUp(0.32)} className="flex flex-col gap-1">
              <p className="text-xl font-semibold text-espresso-500 dark:text-parchment-200">
                Full Stack Web Developer
              </p>
              <p className="text-base text-sage-500 dark:text-sage-400 font-medium">
                AI & ML Student
              </p>
            </motion.div>

            <motion.p {...fadeUp(0.42)} className="text-espresso-400 dark:text-parchment-300 leading-[1.75] text-base font-light max-w-md">
              Full Stack Web Development Intern passionate about creating modern, responsive web applications while exploring Artificial Intelligence and Machine Learning.
            </motion.p>

            <motion.div {...fadeUp(0.52)} className="flex flex-wrap gap-3 pt-1">
              <a href="#" onClick={e => e.preventDefault()} className="btn-primary">
                <Download size={15} />
                Download Resume
              </a>
              <button onClick={() => scrollTo('contact')} className="btn-glass">
                <Mail size={15} />
                Contact Me
              </button>
            </motion.div>
          </div>

          {/* Right: glass illustration card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.88, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.25 }}
            className="flex items-center justify-center"
          >
            <div className="relative w-72 h-72 sm:w-80 sm:h-80 md:w-[380px] md:h-[380px]">
              {/* Outer rotating ring */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 35, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-0 rounded-full"
                style={{
                  border: '1px dashed rgba(143,160,122,0.3)',
                }}
              />
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-8 rounded-full"
                style={{ border: '1px solid rgba(59,47,42,0.1)' }}
              />

              {/* Core glass card */}
              <div
                className="absolute inset-12 rounded-glass-lg flex flex-col items-center justify-center gap-4 p-5 noise-overlay"
                style={{
                  background: 'rgba(255,255,255,0.62)',
                  backdropFilter: 'blur(24px)',
                  WebkitBackdropFilter: 'blur(24px)',
                  border: '1px solid rgba(255,255,255,0.75)',
                  boxShadow: '0 8px 40px rgba(59,47,42,0.10)',
                }}
              >
                {/* Animated code bars */}
                <div className="w-full flex flex-col gap-2">
                  {[
                    { w: 'w-full',  bg: 'bg-sage-400/60' },
                    { w: 'w-3/4',   bg: 'bg-espresso-400/40' },
                    { w: 'w-5/6',   bg: 'bg-sage-300/50' },
                    { w: 'w-1/2',   bg: 'bg-parchment-400/60' },
                    { w: 'w-4/5',   bg: 'bg-sage-400/50' },
                    { w: 'w-2/3',   bg: 'bg-espresso-300/35' },
                  ].map((l, i) => (
                    <motion.div
                      key={i}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ delay: 0.7 + i * 0.09, duration: 0.55, ease: 'easeOut' }}
                      style={{ transformOrigin: 'left' }}
                      className={`h-1.5 rounded-full ${l.bg} ${l.w}`}
                    />
                  ))}
                </div>

                <motion.div
                  animate={{ scale: [1, 1.04, 1] }}
                  transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
                  className="mt-1 text-[11px] font-semibold text-espresso-400 px-3 py-1 rounded-full"
                  style={{
                    background: 'rgba(255,255,255,0.7)',
                    border: '1px solid rgba(216,210,200,0.8)',
                  }}
                >
                  &lt;/&gt; building ideas
                </motion.div>
              </div>

              {/* Orbiting dots */}
              {[0, 120, 240].map((deg, i) => (
                <motion.div
                  key={i}
                  animate={{ rotate: 360 }}
                  transition={{ duration: 10 + i * 4, repeat: Infinity, ease: 'linear' }}
                  className="absolute inset-0"
                >
                  <div
                    className="absolute w-2.5 h-2.5 rounded-full bg-sage-400 shadow-sage-glow-sm"
                    style={{
                      top: '2px',
                      left: '50%',
                      transformOrigin: `0 ${i === 0 ? 178 : i === 1 ? 178 : 178}px`,
                      transform: `translateX(-50%) rotate(${deg}deg) translateY(-50%)`,
                    }}
                  />
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll hint */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        onClick={() => scrollTo('about')}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 text-espresso-400 dark:text-parchment-400 hover:text-espresso-600 dark:hover:text-parchment-200 transition-colors"
      >
        <span className="text-[10px] font-semibold tracking-[0.18em] uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown size={16} />
        </motion.div>
      </motion.button>
    </section>
  );
}
