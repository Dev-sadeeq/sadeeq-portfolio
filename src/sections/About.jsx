
import { motion } from "motion/react";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

export default function About() {
  return (
    <section
      id="about"
      className="relative mx-auto max-w-7xl px-6 py-20 md:px-10 lg:px-16"
    >
      <div className="grid gap-12 md:grid-cols-2 md:gap-20">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.3em] text-accent">
            About me
          </p>

          <h2 className="font-display text-5xl font-normal leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl">
            MORE THAN JUST
            <br />
            WRITING
            <br />
            CODE.
          </h2>
        </motion.div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          transition={{ delay: 0.2 }}
          className="flex max-w-xl flex-col justify-center"
        >
          <p className="mb-6 text-lg leading-8 text-(--text-muted)">
            I'm a frontend developer who enjoys the space where design meets
            problem-solving. I like turning ideas into responsive interfaces
            that are both visually engaging and easy to use.
          </p>

          <p className="mb-8 text-base leading-8 text-(--text-muted)">
            I'm particularly interested in the details that make a digital
            experience feel right thoughtful layouts, smooth interactions,
            accessibility, and how an interface adapts across devices. I'm
            always learning, experimenting, and looking for better ways to
            bring ideas to life.
          </p>

          <a
            href="#contact"
            className="group inline-flex w-fit items-center gap-3 border-b border-accent pb-2 text-sm font-semibold uppercase tracking-wider transition-colors hover:text-accent"
          >
            Let's work together
            <span className="transition-transform group-hover:translate-x-1">
              →
            </span>
          </a>
        </motion.div>
      </div>

      <div className="mt-24 h-px w-full bg-current/10" />
    </section>
  );
}
