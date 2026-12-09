
import HeroVisual from "./HeroVisual";
import { motion } from "motion/react";
import { ArrowDown, ArrowUpRight } from "lucide-react";

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.18,
    },
  },
};

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 25,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: "easeOut",
    },
  },
};

export default function Hero() {
  return (
    <section
      id="home"
      className="relative mx-auto flex min-h-screen max-w-7xl flex-col justify-center px-6 pb-16 pt-32 md:px-10 lg:px-16"
    >
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid min-w-0 items-center gap-12 md:grid-cols-[1.1fr_0.9fr] md:gap-6"
      >
        <div className="relative z-10 min-w-0">
          <motion.p
            variants={itemVariants}
            className="mb-6 text-xs font-semibold uppercase tracking-[0.3em] text-accent"
          >
            Frontend Developer
          </motion.p>

          <motion.h1
            variants={itemVariants}
            className="font-display max-w-3xl text-6xl font-normal leading-[0.95] tracking-tight sm:text-7xl lg:text-8xl"
          >
            I BUILD
            <br />
            DIGITAL
            <br />
            <span className="text-accent">EXPERIENCES.</span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="mt-7 max-w-lg text-base leading-8 text-(--text-muted) sm:text-lg"
          >
            I'm                                      
             <span className="font-semibold text-(--text-primary) pl-1">
              Yahaya Sadeeq
            </span>
            , a frontend developer building responsive and interactive web
            experiences with HTML, CSS, JavaScript, React, and Tailwind CSS.
            I care about clean code, thoughtful design, and creating interfaces
            that are intuitive to use.
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a
              href="#projects"
              className="inline-flex items-center gap-3 rounded-md bg-accent px-6 py-4 text-xs font-bold uppercase tracking-wider text-black transition-transform hover:-translate-y-1"
            >
              View my work
              <ArrowUpRight size={17} />
            </a>

            <a
              href="#contact"
              className="rounded-md border border-current/20 px-6 py-4 text-xs font-semibold uppercase tracking-wider transition-colors hover:border-accent hover:text-accent"
            >
              Get in touch
            </a>
          </motion.div>
        </div>

        <div className="relative flex min-h-80 min-w-0 items-center justify-center md:min-h-120">
          <HeroVisual />
        </div>
      </motion.div>

      <motion.a
        href="#about"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2, duration: 0.7 }}
        className="mt-12 flex items-center gap-3 self-start text-xs uppercase tracking-[0.2em] text-(--text-muted) transition-colors hover:text-accent"
      >
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <ArrowDown size={16} />
        </motion.span>
        Scroll to explore
      </motion.a>
    </section>
  );
}
