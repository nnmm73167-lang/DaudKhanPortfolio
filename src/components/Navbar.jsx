
import { useState } from "react";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#work" },

  ];

  return (
    <header className="relative z-50 w-full bg-main px-5 py-5 sm:px-8 lg:px-12">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between">

        {/* Logo */}
        <a
          href="#"
          className="whitespace-nowrap font-mono text-xl font-extrabold text-primary sm:text-2xl lg:text-3xl"
        >
          Daud Khan<span className="text-gray-500">.dev</span>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-10 md:flex lg:gap-14">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="font-mono text-base text-muted transition-colors duration-300 hover:text-primary lg:text-xl"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-3 sm:gap-5">

          <a
            href="#contact"
            className="rounded-full bg-primary px-5 py-3 font-heading text-base font-semibold text-black transition-all duration-300 hover:-translate-y-1 hover:bg-[var(--color-primary-hover)] hover:shadow-lg hover:shadow-[var(--color-primary-glow)] sm:px-8 sm:py-4 sm:text-lg"
          >
            Hire Me
          </a>

          {/* Theme Button */}
          <button
            type="button"
            aria-label="Toggle theme"
            className="hidden h-11 w-11 items-center justify-center rounded-full border border-[var(--color-border)] bg-elevated text-2xl transition-transform hover:rotate-45 sm:flex"
          >
            ☀️
          </button>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 md:hidden"
            aria-label="Toggle navigation"
          >
            <span className="h-0.5 w-6 rounded bg-primary" />
            <span className="h-0.5 w-6 rounded bg-primary" />
            <span className="h-0.5 w-6 rounded bg-primary" />
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <nav
        className={`absolute left-0 top-full w-full border-t border-[var(--color-border)] bg-elevated px-6 py-6 shadow-xl transition-all duration-300 md:hidden ${
          menuOpen
            ? "visible translate-y-0 opacity-100"
            : "invisible -translate-y-3 opacity-0"
        }`}
      >
        <div className="flex flex-col items-center gap-6">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="font-mono text-lg text-muted transition-colors hover:text-primary"
            >
              {link.name}
            </a>
          ))}
        </div>
      </nav>
    </header>
  );
};

export default Navbar;