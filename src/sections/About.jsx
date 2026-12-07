import { site } from "../data/site";

export default function About() {
  return (
    <section
      id="about"
      className="py-12 md:py-16 bg-sky-light border-y border-border relative overflow-hidden"
    >
      {/* Decorative background element */}
      <div className="texture-overlay" />

      <div className="max-w-6xl mx-auto px-6 relative z-10 grid md:grid-cols-[1fr_350px] gap-16 items-center">
        {/* Text Content */}
        <div className="reveal order-2 md:order-1">
          <h2 className="text-4xl md:text-5xl text-navy mb-8">
            About the Author
          </h2>
          <div className="w-16 h-[2px] bg-brass mb-10" />

          <div className="text-lg md:text-xl text-ink-light leading-loose space-y-6">
            <p>{site.bio.intro}</p>
            <p>{site.bio.middle}</p>
            <p>{site.bio.end}</p>
          </div>
        </div>

        {/* Author Portrait Frame */}
        <div className="reveal order-1 md:order-2 flex justify-center">
          <div className="relative">
            {/* Outer Archival Frame */}
            <div className="w-64 h-80 md:w-72 md:h-96 bg-parchment border-8 border-white shadow-2xl flex flex-col items-center justify-center relative overflow-hidden group">
              {/* Inner Navy Frame */}
              <div className="absolute inset-4 border border-navy/20" />

              {/* Monogram / Placeholder */}
              <span className="font-display text-7xl md:text-8xl text-navy/80 tracking-tighter relative z-10 group-hover:scale-105 transition-transform duration-500">
                DP
              </span>

              {/* Subtitle under monogram */}
              <span className="absolute bottom-8 text-[10px] font-bold tracking-[0.3em] uppercase text-brass z-10">
                Author & Historian
              </span>

              {/* Background texture inside frame */}
              <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cream-paper.png')] opacity-50 mix-blend-multiply" />
            </div>

            {/* Decorative Brass Pin/Seal */}
            <div className="absolute -bottom-4 -right-4 w-12 h-12 bg-brass rounded-full shadow-lg flex items-center justify-center text-white border-2 border-white z-20">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
