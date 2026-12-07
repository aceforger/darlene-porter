import { site } from "../data/site";

export default function Contact() {
  return (
    <section
      id="contact"
      className="bg-navy min-h-screen flex flex-col justify-between relative overflow-hidden pt-10"
    >
      {/* Background Texture Overlay */}
      <div className="absolute inset-0 opacity-[0.05] mix-blend-overlay bg-[url('https://www.transparenttextures.com/patterns/old-map.png')] pointer-events-none" />

      {/* Decorative Brass Glows */}
      <div className="absolute top-0 left-0 w-[40vw] h-[40vw] bg-brass/10 blur-[120px] rounded-full -translate-y-1/2 -translate-x-1/3 pointer-events-none"></div>
      <div className="absolute bottom-0 right-0 w-[40vw] h-[40vw] bg-brass/10 blur-[120px] rounded-full translate-y-1/3 translate-x-1/3 pointer-events-none"></div>

      <div className="max-w-4xl mx-auto px-6 w-full relative z-10 flex-1 flex flex-col justify-center items-center text-center reveal pb-32">
        {/* Vintage Stamp / Seal Motif */}
        <div className="w-24 h-24 mb-10 relative flex items-center justify-center group">
          <div className="absolute inset-0 border-2 border-brass/40 rounded-full animate-[spin_20s_linear_infinite]" />
          <div className="absolute inset-2 border border-brass/20 rounded-full" />
          <svg
            className="w-10 h-10 text-brass"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1"
              d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
            />
          </svg>
        </div>

        <h2 className="text-4xl md:text-6xl text-parchment mb-6 font-display tracking-tight">
          Correspondence
        </h2>

        <div className="w-16 h-[2px] bg-brass mx-auto mb-8" />

        <p className="text-lg md:text-xl text-sky-light/80 mb-12 max-w-xl mx-auto font-serif leading-relaxed italic">
          "Darlene welcomes questions, discussions on history, genealogy, and
          correspondence from readers of the trilogy."
        </p>

        {/* Contact Card */}
        <div className="bg-parchment/5 backdrop-blur-sm border border-parchment/10 p-8 md:p-12 rounded-lg shadow-2xl w-full max-w-lg relative group">
          {/* Decorative Corners */}
          <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-brass/50 rounded-tl" />
          <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-brass/50 rounded-tr" />
          <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-brass/50 rounded-bl" />
          <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-brass/50 rounded-br" />

          <a
            href={`mailto:${site.email}`}
            className="flex flex-col md:flex-row items-center justify-center gap-4 text-parchment hover:text-brass transition-colors duration-300"
          >
            <div className="w-12 h-12 rounded-full bg-navy-dark flex items-center justify-center border border-brass/30 group-hover:scale-110 transition-transform">
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.5"
                  d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                />
              </svg>
            </div>
            <span className="font-serif text-xl md:text-2xl tracking-wide">
              {site.email}
            </span>
          </a>

          <div className="mt-8 pt-8 border-t border-parchment/10 flex items-center justify-center gap-3 text-sky-light/60 text-sm tracking-widest uppercase">
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
              />
            </svg>
            Sierra Madre Mountains, California
          </div>
        </div>
      </div>

      {/* Animated Ocean Waves */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0] z-0 pointer-events-none">
        <svg
          className="relative block w-[calc(100%+1.3px)] h-[80px] md:h-[120px]"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
        >
          {/* Back Wave (Parchment, faint) */}
          <path
            d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C59.71,118.08,130.83,119.63,195.18,101.6,238.38,89.3,279.85,69.94,321.39,56.44Z"
            fill="#fdfbf7"
            opacity="0.05"
          />
          {/* Middle Wave (Parchment, medium) */}
          <path
            d="M985.66,92.83C906.67,72,823.78,31,743.84,14.19c-82.26-17.34-168.06-16.33-250.45.39-57.84,11.73-114,31.07-172,41.86A600.21,600.21,0,0,1,0,95.8V120H1200V95.8C1132.19,118.08,1055.71,111.31,985.66,92.83Z"
            fill="#fdfbf7"
            opacity="0.1"
          />
          {/* Front Wave (Brass, solid) */}
          <path
            d="M0,120V85.8c50,20,110,30,170,15,60-15,120-40,180-50s120-10,180,10,120,50,180,60,120,10,180-10,120-40,180-50,120-10,180,10v50Z"
            fill="#b89762"
            opacity="0.2"
          />
        </svg>
      </div>
    </section>
  );
}
