import { site } from "../data/site";

function StarRating({ count }) {
  return (
    <div className="flex gap-1 text-brass mb-3">
      {[1, 2, 3, 4, 5].map((n) => (
        <svg
          key={n}
          className={`w-4 h-4 ${n <= count ? "fill-current" : "text-gray-300 fill-current opacity-30"}`}
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function Book() {
  const { book } = site;
  return (
    <section
      id="book"
      className="py-12 md:py-16 bg-parchment relative overflow-hidden"
    >
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-16 reveal">
          <p className="text-brass font-bold tracking-[0.3em] uppercase text-xs mb-2">
            Volume I
          </p>
          <h2 className="text-4xl md:text-5xl text-navy mb-4">The Book</h2>
          <div className="w-24 h-[1px] bg-brass mx-auto" />
        </div>

        <div className="bg-white p-8 md:p-14 shadow-2xl shadow-navy/5 border border-border relative reveal">
          <div className="flex flex-col md:flex-row gap-12 items-start relative z-10">
            <div className="w-56 md:w-72 shrink-0 mx-auto md:mx-0 relative">
              <div className="absolute inset-0 bg-navy translate-x-2 translate-y-2 opacity-10 rounded-sm" />
              <img
                src={book.cover}
                alt={book.title}
                className="w-full h-auto object-contain shadow-lg relative z-10 border border-border/50"
              />
            </div>

            <div className="flex-1">
              <h3 className="text-3xl md:text-4xl font-display text-navy mb-2">
                {book.title}
              </h3>
              <p className="text-sm font-bold tracking-wider uppercase text-brass mb-8">
                {book.subtitle}
              </p>

              <div className="space-y-5 text-ink-light text-lg leading-relaxed mb-10">
                <p>{book.blurb}</p>
                <p>{book.extendedBlurb}</p>
              </div>

              {/* Author Quote Block */}
              <div className="bg-sky-light/30 p-6 md:p-8 rounded-lg border-l-4 border-navy mb-10">
                <p className="font-serif italic text-navy/80 text-lg mb-4">
                  "She stumbled on the story of the compelling life of Susannah
                  Mary Wiggin. Darlene knew it needed to be shared."
                </p>
                <p className="text-sm font-bold uppercase tracking-wider text-navy">
                  — The Author's Journey
                </p>
              </div>

              {/* Reviews */}
              <div className="bg-parchment-dark p-6 rounded border border-border/60 mb-10">
                <h4 className="text-sm font-bold uppercase tracking-widest text-navy mb-4 border-b border-border pb-2">
                  Early Praise
                </h4>
                {book.reviews.map((rev, i) => (
                  <div key={i}>
                    <StarRating count={rev.rating} />
                    <p className="italic text-ink-light mb-2">"{rev.text}"</p>
                    <p className="text-xs font-bold uppercase tracking-wider text-navy">
                      — {rev.reviewer}
                    </p>
                  </div>
                ))}
              </div>

              {book.buyLink ? (
                <a
                  href={book.buyLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block bg-navy text-parchment px-8 py-3 text-sm font-bold tracking-widest uppercase hover:bg-brass transition-colors"
                >
                  Buy the Book
                </a>
              ) : (
                <span className="inline-block border-2 border-dashed border-navy/30 text-navy/60 px-8 py-3 text-sm font-bold tracking-widest uppercase">
                  Buy Link Coming Soon
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
