
import ComponentPlayground from "../components/ComponentPlayground";
import {
  SiHtml5,
  SiCss3,
  SiJavascript,
  SiReact,
  SiTailwindcss,
  SiGit,
  SiGithub,
  SiVite,
} from "react-icons/si";

const technologies = [
  { name: "HTML5", icon: SiHtml5 },
  { name: "CSS3", icon: SiCss3 },
  { name: "JavaScript", icon: SiJavascript },
  { name: "React", icon: SiReact },
  { name: "Tailwind CSS", icon: SiTailwindcss },
  { name: "Git", icon: SiGit },
  { name: "GitHub", icon: SiGithub },
  { name: "Vite", icon: SiVite },
];

const skillGroups = [
  {
    title: "Frontend Development",
    skills: ["HTML5", "CSS3", "JavaScript", "React"],
  },
  {
    title: "Styling & Layout",
    skills: ["Tailwind CSS", "Responsive Design", "CSS Grid", "Flexbox"],
  },
  {
    title: "Tools & Workflow",
    skills: ["Git", "GitHub", "Vite"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="overflow-hidden py-20">
      <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-16">
        <p className="mb-5 text-xs font-semibold uppercase tracking-[0.3em] text-accent">
          My toolkit
        </p>

        <h2 className="font-display text-5xl font-normal leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl">
          TOOLS OF
          <br />
          THE TRADE.
        </h2>

        <p className="mt-6 max-w-xl leading-8 text-(--text-muted)">
          The technologies and tools I use to bring ideas to life and build
          responsive digital experiences.
        </p>
      </div>

      {/* Skills marquee */}
      <div className="skills-marquee mt-16" aria-label="Technologies and tools">
        <div className="skills-track skills-track-left">
          {[...technologies, ...technologies].map(
            ({ name, icon: Icon }, index) => (
              <div
                key={`left-${name}-${index}`}
                aria-hidden={index >= technologies.length}
                className="flex min-w-48 items-center gap-4 rounded-lg border border-current/10 bg-(--bg-primary) px-6 py-7 transition-colors duration-300 hover:border-accent/50"
              >
                <Icon className="text-3xl text-accent" />
                <span className="font-heading text-sm font-semibold">
                  {name}
                </span>
              </div>
            ),
          )}
        </div>

        <div className="skills-track skills-track-right">
          {[...technologies, ...technologies].map(
            ({ name, icon: Icon }, index) => (
              <div
                key={`right-${name}-${index}`}
                aria-hidden={index >= technologies.length}
                className="flex min-w-48 items-center gap-4 rounded-lg border border-current/10 bg-(--bg-primary) px-6 py-7 transition-colors duration-300 hover:border-accent/50"
              >
                <Icon className="text-3xl text-accent" />
                <span className="font-heading text-sm font-semibold">
                  {name}
                </span>
              </div>
            ),
          )}
        </div>
      </div>

      {/* Core skills */}
      <div className="mx-auto mt-24 max-w-7xl px-6 md:px-10 lg:px-16">
        <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-accent">
              What I work with
            </p>

            <h3 className="font-heading text-2xl font-bold sm:text-3xl">
              MY CORE SKILLS.
            </h3>
          </div>

          <p className="max-w-sm text-sm leading-7 text-(--text-muted)">
            A closer look at the areas I focus on when building digital
            experiences.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {skillGroups.map((group) => (
            <div
              key={group.title}
              className="rounded-lg border border-current/10 bg-(--bg-primary) p-7 transition-colors duration-300 hover:border-accent/50"
            >
              <h4 className="mb-6 font-heading text-xl font-bold">
                {group.title}
              </h4>

              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-md border border-current/10 px-3 py-2 text-xs text-(--text-muted)"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mx-auto mt-24 h-px max-w-7xl bg-current/10" />

      <ComponentPlayground />
    </section>
  );
}