import { site } from "../data/site";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen bg-sky-light flex items-center pt-20 overflow-hidden"
    >
      {/* Historical Background Watermark */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-sky-light via-sky-light/95 to-parchment/90 z-10" />
        <img
          src="/images/lives-of-our-mothers.jpg"
          alt="Background texture"
          className="w-full h-full object-cover opacity-20 blur-[2px] scale-110"
        />
      </div>

      {/* Decorative Animated Clouds */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        {/* Cloud 1 */}
        <div className="absolute top-24 left-[10%] text-white/60 blur-[2px] animate-[floatCloud_40s_linear_infinite]">
          <svg width="200" height="60" viewBox="0 0 200 60" fill="currentColor">
            <path d="M170,60 C180,60 190,55 190,45 C190,35 180,30 170,30 C165,15 150,10 135,10 C120,10 105,20 100,35 C90,30 80,30 70,35 C55,25 35,30 30,45 C15,45 5,55 5,60 L170,60 Z" />
          </svg>
        </div>
        {/* Cloud 2 */}
        <div className="absolute top-[30%] right-[5%] text-white/40 blur-[3px] animate-[floatCloud_60s_linear_infinite_reverse]">
          <svg width="260" height="80" viewBox="0 0 260 80" fill="currentColor">
            <path d="M230,80 C245,80 260,70 260,55 C260,40 245,30 230,30 C220,15 200,5 180,5 C160,5 140,15 130,35 C120,25 105,25 90,35 C75,20 50,25 40,45 C25,45 10,55 10,70 L230,80 Z" />
          </svg>
        </div>
        {/* Cloud 3 */}
        <div className="absolute bottom-[20%] left-[30%] text-white/30 blur-[4px] animate-[floatCloud_50s_linear_infinite]">
          <svg width="150" height="40" viewBox="0 0 150 40" fill="currentColor">
            <path d="M130,40 C140,40 150,35 150,25 C150,15 140,10 130,10 C120,0 100,0 90,10 C80,5 70,10 65,20 C50,20 40,30 40,40 L130,40 Z" />
          </svg>
        </div>
      </div>

      {/* Decorative Animated Birds */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        {/* Bird Flock 1 */}
        <div className="absolute top-[25%] left-[-10%] animate-[flyBird_25s_linear_infinite] flex gap-4 text-navy/40">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
            <path
              d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z"
              transform="scale(0.5)"
            />
          </svg>
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="mt-4"
          >
            <path
              d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z"
              transform="scale(0.5)"
            />
          </svg>
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="mt-2"
          >
            <path
              d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z"
              transform="scale(0.5)"
            />
          </svg>
        </div>
        {/* Bird Flock 2 */}
        <div className="absolute top-[45%] right-[-10%] animate-[flyBirdReverse_35s_linear_infinite] flex gap-6 text-navy/30">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <path
              d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z"
              transform="scale(0.5)"
            />
          </svg>
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="mt-3"
          >
            <path
              d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z"
              transform="scale(0.5)"
            />
          </svg>
        </div>
      </div>

      <div className="texture-overlay" />

      <div className="max-w-6xl w-full mx-auto px-6 grid md:grid-cols-2 gap-16 items-center relative z-20">
        <div className="reveal mt-12 md:mt-0">
          <div className="inline-block bg-navy/5 border border-navy/20 px-4 py-1.5 rounded-full mb-6">
            <p className="text-navy font-bold tracking-[0.2em] uppercase text-xs">
              A True Telling
            </p>
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-[5.5rem] leading-[1.05] mb-6 text-navy-dark font-display uppercase tracking-tight">
            Lives of <br /> Our Mothers
          </h1>

          <p className="text-xl text-navy/80 mb-10 max-w-md font-serif italic border-l-2 border-brass pl-4 leading-relaxed">
            "A True Telling of Women’s Lives as Pilgrims in Puritan New England"
          </p>

          <div className="flex items-center gap-6">
            <a
              href="#book"
              className="inline-block bg-navy text-parchment px-8 py-4 text-sm font-bold tracking-widest uppercase hover:bg-brass transition-colors duration-300 shadow-xl shadow-navy/20"
            >
              Discover the Book
            </a>
            <a
              href="#about"
              className="text-sm font-bold tracking-widest uppercase text-navy hover:text-brass transition-colors border-b border-transparent hover:border-brass pb-1"
            >
              Meet Darlene
            </a>
          </div>
        </div>

        {/* Framed Book Presentation */}
        <div className="reveal flex justify-center md:justify-end relative">
          {/* Decorative Frame Behind Book */}
          <div className="absolute inset-0 bg-parchment border-2 border-brass/30 rounded-sm translate-x-4 translate-y-4 md:translate-x-8 md:translate-y-8 shadow-2xl" />

          <img
            src={site.book.cover}
            alt={site.book.title}
            className="book-3d w-64 md:w-[22rem] lg:w-[26rem] h-auto object-contain relative z-10 border-4 border-white"
          />
        </div>
      </div>
    </section>
  );
}
