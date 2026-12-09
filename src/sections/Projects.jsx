
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    name: "Audiophile",
    category: "E-commerce website",
    description:
      "A responsive audio equipment store with product browsing, cart management, checkout and order confirmation.",
    technologies: ["React", "Tailwind CSS", "React Router", "Context API"],
    image: "images/audiophile-preview.png",
    live: "https://audiophile-ecommercemine.vercel.app/",
    github: "https://github.com/Dev-sadeeq/audiophile-ecommerce",
  },
  {
    name: "Space Tourism",
    category: "Multi-page website",
    description:
      "An immersive space tourism website featuring destination exploration, crew profiles and spacecraft information.",
    technologies: ["JavaScript", "HTML", "CSS"],
    image: "images/space-tourism-preview.jpeg",
    live: "https://space-tourism-website-pied.vercel.app/",
    github: "https://github.com/Dev-sadeeq/space-tourism-website",
  },
  {
    name: "Weather App",
    category: "Weather application",
    description:
      "A weather application that presents weather conditions and forecasts through a clean, responsive interface.",
    technologies: ["JavaScript", "HTML", "CSS", "API"],
    image: "images/weather-app-preview.png",
    live: "https://dev-sadeeq.github.io/weather-app/",
    github: "https://github.com/Dev-sadeeq/weather-app",
  },
  {
    name: "Digitalbank",
    category: "Banking landing page",
    description:
      "A modern digital banking landing page focused on responsive layouts, clear content and an intuitive user experience.",
    technologies: ["HTML", "CSS", "JavaScript"],
    image: "images/digitalbank-preview.png",
    live: "https://dev-sadeeq.github.io/Digital-Bank-Landing-Page/",
    github: "https://github.com/Dev-sadeeq/Digital-Bank-Landing-Page",
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="mx-auto max-w-7xl px-6 py-20 md:px-10 lg:px-16"
    >
      <div className="mb-16">
        <p className="mb-5 text-xs font-semibold uppercase tracking-[0.3em] text-accent">
          Selected work
        </p>

        <h2 className="font-display text-5xl font-normal leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl">
          THINGS I'VE
          <br />
          BUILT.
        </h2>

        <p className="mt-6 max-w-xl leading-8 text-(--text-muted)">
          A selection of projects where I turn ideas into functional, responsive
          and interactive experiences.
        </p>
      </div>

      <div className="grid gap-x-8 gap-y-16 md:grid-cols-2 lg:gap-x-10 lg:gap-y-20">
        {projects.map((project) => (
          <motion.article
            key={project.name}
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="flex min-w-0 flex-col"
          >
            {/* Project screenshot */}
            <div className="relative overflow-x-clip pt-12">
              {/* Left hanging rope */}
              <motion.div
                initial={{ opacity: 1 }}
                whileInView={{ opacity: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: 3.5, duration: 0.5 }}
                className="absolute left-[28%] top-0 h-12 w-px bg-white/50"
              />

              {/* Right hanging rope */}
              <motion.div
                initial={{ opacity: 1 }}
                whileInView={{ opacity: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: 3.5, duration: 0.5 }}
                className="absolute right-[28%] top-0 h-12 w-px bg-white/50"
              />

              {/* Hanging screenshot */}
              <motion.div
                initial={{ opacity: 0, y: -180, rotate: -9 }}
                whileInView={{
                  opacity: [0, 1, 1, 1],
                  y: [-180, 12, -5, 0],
                  rotate: [-9, 4, -2, 0],
                }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 1.5,
                  times: [0, 0.65, 0.85, 1],
                  ease: ["easeIn", "easeOut", "easeInOut"],
                }}
                className="group relative flex aspect-4/3 origin-top items-center justify-center overflow-hidden rounded-lg border border-current/10 bg-(--card-bg) transition-colors duration-500 hover:border-accent/40"
              >
                <img
                  src={`${import.meta.env.BASE_URL}${project.image}`}
                  alt={`${project.name} website preview`}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
              </motion.div>
            </div>

            {/* Project details */}
            <div className="flex flex-1 flex-col pt-7">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-accent">
                {project.category}
              </p>

              <h3 className="font-heading text-2xl font-bold sm:text-3xl">
                {project.name}
              </h3>

              <p className="mt-4 leading-7 text-(--text-muted)">
                {project.description}
              </p>

              {/* Technologies */}
              <div className="mt-6 flex flex-wrap gap-2">
                {project.technologies.map((technology) => (
                  <span
                    key={technology}
                    className="rounded-md border border-current/15 px-3 py-2 text-xs text-(--text-muted)"
                  >
                    {technology}
                  </span>
                ))}
              </div>

              {/* Project links */}
              {(project.live || project.github) && (
                <div className="mt-auto flex flex-wrap gap-6 pt-8">
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-semibold underline decoration-transparent underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
                    >
                      Live preview
                      <ArrowUpRight size={17} />
                    </a>
                  )}

                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-semibold underline decoration-transparent underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
                    >
                      Source code
                      <ArrowUpRight size={17} />
                    </a>
                  )}
                </div>
              )}
            </div>
          </motion.article>
        ))}
      </div>

      <div className="mt-24 h-px w-full bg-current/10" />
    </section>
  );
}
