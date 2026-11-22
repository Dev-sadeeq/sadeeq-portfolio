import { useState } from "react";
import { Menu, X, Sun, Moon, ArrowUpRight, Download } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "Projects", href: "#projects" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Contact", href: "#contact" },
  ];

  function closeMenu() {
    setIsMenuOpen(false);
  }

  return (
    <header className="sticky top-0 z-50 w-full px-5 pt-5 md:px-10">
      <nav className="mx-auto flex max-w-7xl items-center justify-between rounded-xl border border-current/10 bg-(--bg-primary)/80 px-5 py-3 shadow-lg backdrop-blur-xl md:px-7">
        <a
          href="#home"
          onClick={closeMenu}
          aria-label="Home"
          className="font-heading text-3xl font-bold tracking-tight"
        >
          SaDeEq
        </a>

        <div className="hidden items-center gap-1 rounded-xl border border-current/10 p-1 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-md px-4 py-2 text-xs font-medium uppercase tracking-widest transition-colors hover:bg-accent hover:text-black"
            >
              {link.name}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            className="rounded-full border border-current/15 p-2.5 transition-colors hover:border-accent hover:text-accent"
          >
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          <a
            href="/Yahaya-Sadeeq-Resume.pdf"
            download="Yahaya-Sadeeq-Resume.pdf"
            className="hidden items-center gap-2 rounded-md bg-accent px-4 py-3 text-xs font-semibold uppercase tracking-wider text-black transition-transform hover:-translate-y-0.5 lg:flex"
          >
            Resume
            <Download size={15} />
          </a>

          <button
            type="button"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-label={
              isMenuOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            className="rounded-full border border-current/15 p-2.5 transition-colors hover:border-accent hover:text-accent lg:hidden"
          >
            {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      <div
        id="mobile-navigation"
        inert={!isMenuOpen}
        className={`mx-auto mt-3 max-w-7xl overflow-hidden rounded-2xl border border-current/10 bg-(--bg-primary)/95 shadow-xl backdrop-blur-xl transition-all duration-300 lg:hidden ${
          isMenuOpen
            ? "visible max-h-96 opacity-100"
            : "invisible max-h-0 opacity-0"
        }`}
      >
        <div className="flex flex-col gap-1 p-4">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={closeMenu}
              className="rounded-xl px-4 py-4 text-sm font-medium uppercase tracking-widest transition-colors hover:bg-accent hover:text-black"
            >
              {link.name}
            </a>
          ))}

          <div className="mt-2 grid grid-cols-2 gap-3">
            <a
              href="/Yahaya-Sadeeq-Resume.pdf"
              download="Yahaya-Sadeeq-Resume.pdf"
              onClick={closeMenu}
              className="flex items-center justify-center gap-2 rounded-xl bg-accent px-3 py-4 text-xs font-semibold uppercase tracking-wider text-black transition-transform hover:-translate-y-0.5"
            >
              Resume
              <Download size={16} />
            </a>

            <a
              href="#contact"
              onClick={closeMenu}
              className="flex items-center justify-center gap-2 rounded-xl border border-accent px-3 py-4 text-xs font-semibold uppercase tracking-wider text-accent transition-colors hover:bg-accent hover:text-black"
            >
              Contact
              <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
