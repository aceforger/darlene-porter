import { useEffect } from "react";
import Header from "./components/Header";
import Hero from "./sections/Hero";
import Book from "./sections/Book";
import About from "./sections/About";
import Contact from "./sections/Contact";

export default function App() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 },
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen flex flex-col font-serif selection:bg-navy selection:text-parchment">
      <Header />
      <main className="flex-1">
        <Hero />
        <Book />
        <About />
        <Contact />
      </main>
      <footer className="bg-navy-dark text-sky-light/40 py-6 text-center text-xs tracking-wider uppercase">
        <p>© {new Date().getFullYear()} Darlene Porter. All rights reserved.</p>
      </footer>
    </div>
  );
}
