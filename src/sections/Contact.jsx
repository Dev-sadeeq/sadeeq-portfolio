
import { useState } from "react";
import { motion } from "motion/react";
import { ArrowUpRight, Mail } from "lucide-react";

function HangingCard({ children }) {
  return (
    <div className="relative overflow-x-clip pt-12">
      <motion.div
        initial={{ opacity: 1 }}
        whileInView={{ opacity: 0 }}
        viewport={{ once: false, amount: 0.2 }}
        transition={{ delay: 3.5, duration: 0.5 }}
        className="absolute left-[28%] top-0 h-12 w-px bg-current/50"
      />

      <motion.div
        initial={{ opacity: 1 }}
        whileInView={{ opacity: 0 }}
        viewport={{ once: false, amount: 0.2 }}
        transition={{ delay: 3.5, duration: 0.5 }}
        className="absolute right-[28%] top-0 h-12 w-px bg-current/50"
      />

      <motion.div
        initial={{ opacity: 0, y: -180, rotate: -9 }}
        whileInView={{
          opacity: [0, 1, 1, 1],
          y: [-180, 12, -5, 0],
          rotate: [-9, 4, -2, 0],
        }}
        viewport={{ once: false, amount: 0.2 }}
        transition={{
          duration: 1.5,
          times: [0, 0.65, 0.85, 1],
          ease: ["easeIn", "easeOut", "easeInOut"],
        }}
        className="group relative flex h-full min-h-85 flex-col overflow-hidden rounded-lg border border-current/10 bg-(--bg-primary) p-7 text-(--text-primary) transition-colors duration-500 hover:border-accent/50 sm:p-9"
      >
        <div className="relative flex h-full flex-col">
          {children}
        </div>
      </motion.div>
    </div>
  );
}

function Contact() {
  const [copied, setCopied] = useState("");

  async function handleCopy(value, label) {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(label);
    } catch {
      setCopied("Copy failed");
    }
  }

  const email = "sadiqyahaya888@gmail.com";
  const phone = "+2347013929462";
  const whatsapp = "+2349129421274";

  const socials = [
    {
      name: "GitHub",
      username: "@Dev-sadeeq",
      url: "https://github.com/Dev-sadeeq",
      mark: "GH",
    },
    {
      name: "TikTok",
      username: "@dev_sadeeq",
      url: "https://www.tiktok.com/@dev_sadeeq",
      mark: "♪",
    },
    {
      name: "X / Twitter",
      username: "@Dev_sadeeqq",
      url: "https://x.com/Dev_sadeeqq",
      mark: "𝕏",
    },
  ];

  return (
    <section
      id="contact"
      className="mx-auto max-w-7xl px-6 pb-10 pt-28 md:px-10 lg:px-16"
    >
      <div className="mb-16 grid gap-8 md:grid-cols-2 md:items-end">
        <div>
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.3em] text-accent">
            Get in touch
          </p>

          <h2 className="font-display text-5xl font-normal leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl">
            LET'S WORK
            <br />
            TOGETHER.
          </h2>
        </div>

        <p className="max-w-lg text-base leading-8 text-(--text-muted) md:justify-self-end">
          Have a project in mind, an opportunity to share, or simply want to
          connect? I'd love to hear from you. Choose your preferred way to reach
          me below.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <HangingCard>
          <div className="mb-10 flex items-center justify-between">
            <span className="text-xs font-semibold tracking-[0.25em] text-accent">
              EMAIL
            </span>
            <Mail size={25} className="text-accent" />
          </div>

          <h3 className="mb-3 font-heading text-3xl font-bold">
            Let's talk.
          </h3>

          <p className="mb-8 text-sm leading-7 text-(--text-muted)">
            Got an opportunity, project or question? Send me an email.
          </p>

          <p className="mb-8 break-all font-heading text-lg font-medium">
            {email}
          </p>

          <div className="mt-auto flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => handleCopy(email, "email")}
              className="rounded-md border border-current/20 px-5 py-3 text-xs font-semibold uppercase tracking-wider transition-colors hover:border-accent hover:text-accent"
            >
              {copied === "email" ? "Copied!" : "Copy email"}
            </button>

            <a
              href={`mailto:${email}`}
              className="inline-flex items-center gap-2 rounded-md bg-accent px-5 py-3 text-xs font-bold uppercase tracking-wider text-dark-bg transition-colors hover:bg-white"
            >
              Send email
              <ArrowUpRight size={16} />
            </a>
          </div>
        </HangingCard>

        <HangingCard>
          <div className="mb-10 flex items-center justify-between">
            <span className="text-xs font-semibold tracking-[0.25em] text-accent">
              PHONE & WHATSAPP
            </span>
            <span className="text-2xl text-[#25D366]">◉</span>
          </div>

          <h3 className="mb-3 font-heading text-3xl font-bold">
            Let's connect.
          </h3>

          <p className="mb-8 text-sm leading-7 text-(--text-muted)">
            Prefer a call or a quick WhatsApp conversation? Reach me directly.
          </p>

          <p className="mb-8 font-heading text-lg font-medium">
            Phone: {phone}
          </p>

          <p className="mb-8 font-heading text-lg font-medium">
            Whatsapp: {whatsapp}
          </p>

          <div className="mt-auto flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => handleCopy(whatsapp, "whatsapp")}
              className="rounded-md border border-current/20 px-5 py-3 text-xs font-semibold uppercase tracking-wider transition-colors hover:border-accent hover:text-accent"
            >
              {copied === "whatsapp" ? "Copied!" : "Copy WhatsApp"}
            </button>

            <a
              href="https://wa.me/2349129421274"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md bg-[#25D366] px-5 py-3 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#1DA851]"
            >
              Chat on WhatsApp
              <ArrowUpRight size={16} />
            </a>
          </div>
        </HangingCard>

        <HangingCard>
          <div className="mb-10 flex items-center justify-between">
            <span className="text-xs font-semibold tracking-[0.25em] text-accent">
              LOCATION
            </span>
            <span className="text-2xl text-accent">◎</span>
          </div>

          <h3 className="mb-3 font-heading text-3xl font-bold">
            Available worldwide.
          </h3>

          <p className="mb-8 text-sm leading-7 text-(--text-muted)">
            Based in Nigeria, open to opportunities and collaborations from
            anywhere in the world.
          </p>

          <div className="mt-auto space-y-5">
            <div className="flex items-center justify-between gap-4 border-b border-current/10 pb-4">
              <span className="text-sm text-(--text-muted)">Location</span>
              <span className="text-sm font-medium">Nigeria, West Africa</span>
            </div>

            <div className="flex items-center justify-between gap-4 border-b border-current/10 pb-4">
              <span className="text-sm text-(--text-muted)">Timezone</span>
              <span className="text-sm font-medium">WAT (UTC+1)</span>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="text-sm text-(--text-muted)">Availability</span>
              <span className="rounded-md border border-accent/50 px-3 py-2 text-xs font-semibold text-accent">
                Remote · Worldwide
              </span>
            </div>

            <div className="inline-flex rounded-md border border-current/15 px-3 py-2 text-xs text-(--text-muted)">
              <span className="mr-2 text-accent">●</span>
              Fast response (&lt;24h)
            </div>
          </div>
        </HangingCard>

        <HangingCard>
          <div className="mb-10 flex items-center justify-between">
            <span className="text-xs font-semibold tracking-[0.25em] text-accent">
              SOCIAL PROFILES
            </span>
            <span className="text-2xl text-accent">↗</span>
          </div>

          <h3 className="mb-3 font-heading text-3xl font-bold">
            Find me online.
          </h3>

          <p className="mb-8 text-sm leading-7 text-(--text-muted)">
            Follow along, explore my work and connect with me across platforms.
          </p>

          <div className="mt-auto space-y-3">
            {socials.map((social) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group/link flex items-center justify-between rounded-md border border-current/15 px-5 py-4 transition-colors hover:border-accent"
              >
                <div className="flex items-center gap-4">
                  <span className="grid size-9 place-items-center rounded-md border border-current/15 font-heading text-xs font-bold text-accent">
                    {social.mark}
                  </span>

                  <div>
                    <p className="font-heading text-sm font-semibold">
                      {social.name}
                    </p>
                    <p className="mt-1 text-xs text-(--text-muted)">
                      {social.username}
                    </p>
                  </div>
                </div>

                <ArrowUpRight
                  size={18}
                  className="text-(--text-muted) transition-all group-hover/link:-translate-y-1 group-hover/link:translate-x-1 group-hover/link:text-accent"
                />
              </a>
            ))}
          </div>
        </HangingCard>
      </div>

      <footer className="mt-24 flex flex-col gap-5 border-t border-current/10 py-8 sm:flex-row sm:items-center sm:justify-between">
        <p className="font-heading text-xl font-bold">
          SaDeEq <span className="opacity-10">/ Frontend Developer</span>
        </p>

        <p className="text-sm text-(--text-muted)">
          © {new Date().getFullYear()} Sadeeq. All rights reserved.
        </p>

        <a
          href="#home"
          className="w-fit text-xs font-semibold uppercase tracking-wider transition-colors hover:text-accent"
        >
          Back to top ↑
        </a>
      </footer>
    </section>
  );
}

export default Contact;
