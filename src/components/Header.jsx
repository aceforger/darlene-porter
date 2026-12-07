import { useState, useEffect } from "react";
import { site } from "../data/site";

function scrollToId(e, id) {
  e.preventDefault();
  const el = document.getElementById(id);
  if (!el) return;
  const headerHeight = document.querySelector("header")?.offsetHeight || 80;
  const y = el.getBoundingClientRect().top + window.scrollY - headerHeight;
  window.scrollTo({ top: y, behavior: "smooth" });
}

// Custom Compass/History Icon
function LogoIcon() {
  return (
    <div className="relative w-10 h-10 flex items-center justify-center group-hover:rotate-45 transition-transform duration-700">
      <div className="absolute inset-0 rounded-full border-2 border-brass/40" />
      <div className="absolute inset-1 rounded-full border border-navy/20" />
      <svg
        className="w-5 h-5 text-navy"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          d="M12 2l3 7 7 3-7 3-3 7-3-7-7-3 7-3 3-7z"
        />
      </svg>
    </div>
  );
}

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-500 border-b ${
        scrolled
          ? "bg-parchment/90 backdrop-blur-md border-parchment-dark py-3 shadow-[0_4px_30px_rgba(30,44,122,0.05)]"
          : "bg-transparent border-transparent py-6"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        {/* Logo + Name */}
        <a
          href="#home"
          onClick={(e) => scrollToId(e, "home")}
          className="flex items-center gap-4 group"
        >
          <LogoIcon />
          <div className="flex flex-col">
            <span className="font-display text-xl md:text-2xl tracking-widest uppercase text-navy leading-none group-hover:text-brass transition-colors">
              {site.name}
            </span>
            <span className="text-[10px] font-bold tracking-[0.25em] uppercase text-ink-light/70 mt-1">
              Author & Historian
            </span>
          </div>
        </a>

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center gap-8">
          {[
            { label: "The Book", id: "book" },
            { label: "The Author", id: "about" },
            { label: "Contact", id: "contact" },
          ].map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => scrollToId(e, item.id)}
              className="group relative text-sm font-semibold tracking-wider uppercase text-ink-light hover:text-navy transition-colors py-2"
            >
              {item.label}
              {/* Animated Brass Underline */}
              <span className="absolute left-0 bottom-0 w-full h-[2px] bg-brass scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
            </a>
          ))}
        </nav>

        {/* Mobile Menu Icon (Visual only) */}
        <button className="md:hidden text-navy focus:outline-none">
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </button>
      </div>
    </header>
  );
}
