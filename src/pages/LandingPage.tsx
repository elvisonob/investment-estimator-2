import { Link } from 'react-router-dom';
import Header from '../components/Header';

export default function LandingPage() {
  const heading = 'How much could your investments grow?';

  return (
    <main className="min-h-screen flex items-center justify-center px-4">
      <section className="w-full max-w-xl rounded-2xl border border-emerald-200 dark:border-[#376353] bg-white dark:bg-[#263a33] p-8 md:p-12 text-center shadow-xl transition-colors duration-300">
        <div className="motion-safe:animate-fadeInUp">
          <Header />
        </div>

        <h2 className="text-2xl md:text-3xl font-bold text-emerald-700 dark:text-emerald-300 mb-5">
          <span className="sr-only">{heading}</span>

          <span aria-hidden="true">
            {heading.split(' ').map((word, wordIndex, words) => (
              <span key={wordIndex}>
                <span className="inline-block whitespace-nowrap">
                  {word.split('').map((letter, letterIndex) => {
                    const previousLetters = words
                      .slice(0, wordIndex)
                      .join('').length;

                    return (
                      <span
                        key={letterIndex}
                        className="inline-block motion-safe:animate-fadeInUp"
                        style={{
                          animationDelay: `${
                            150 + (previousLetters + letterIndex) * 25
                          }ms`,
                        }}
                      >
                        {letter}
                      </span>
                    );
                  })}
                </span>{' '}
              </span>
            ))}
          </span>
        </h2>

        <p
          className="text-base md:text-lg leading-relaxed text-gray-700 dark:text-emerald-100 mb-6 motion-safe:animate-fadeInUp"
          style={{ animationDelay: '700ms' }}
        >
          Discover how your initial investment, regular contributions and
          compound interest could shape your financial future.
        </p>

        <p
          className="text-base leading-relaxed text-gray-700 dark:text-emerald-100 mb-8 motion-safe:animate-fadeInUp"
          style={{ animationDelay: '900ms' }}
        >
          Explore different investment scenarios and visualise your projected
          growth over time.
        </p>

        <div
          className="motion-safe:animate-fadeInUp"
          style={{ animationDelay: '1100ms' }}
        >
          <Link
            to="/calculator"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-700 dark:bg-emerald-400 px-8 py-3 font-bold text-white dark:text-emerald-950 transition-colors hover:bg-emerald-800 dark:hover:bg-emerald-300 focus-visible:ring-2 focus-visible:ring-emerald-500"
          >
            Get Started
            <span aria-hidden="true">→</span>
          </Link>

          <p className="mt-6 text-xs text-gray-600 dark:text-emerald-200">
            For illustrative purposes only. Investment returns are not
            guaranteed.
          </p>
        </div>
      </section>
    </main>
  );
}
