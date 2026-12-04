import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Button } from './ui/Button';

export function NotFoundView() {
  return (
    <section
      data-nav-surface="dark"
      aria-labelledby="not-found-heading"
      className="relative overflow-hidden bg-[#090909] text-white min-h-[72vh] flex items-center justify-center pt-32 pb-24 sm:pt-36 sm:pb-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.07)_1px,transparent_1px)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_75%_65%_at_50%_45%,black_25%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 inset-x-0 h-[30rem] bg-[radial-gradient(ellipse_55%_50%_at_50%_40%,rgba(255,155,125,0.14),rgba(255,142,163,0.07)_46%,transparent_76%)]"
      />

      <div className="relative z-10 mx-auto max-w-2xl px-5 sm:px-8 text-center">
        <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-[#FF957A]">
          404 · Page Not Found
        </p>

        <h1
          id="not-found-heading"
          className="mt-4 font-display text-[clamp(2rem,4.5vw,3.5rem)] font-bold tracking-tight leading-[1.1] text-white"
        >
          The page you are looking for does not exist.
        </h1>

        <p className="mt-5 mx-auto max-w-lg text-sm sm:text-base leading-relaxed text-white/68">
          The URL may be misspelled or no longer active. Return to the AutomateZero homepage or explore our portfolio.
        </p>

        <div className="mt-9 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5">
          <Button to="/" variant="primary" size="lg" className="w-full sm:w-auto">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Button>
          <Button to="/work" variant="secondary-dark" size="lg" className="w-full sm:w-auto">
            <span>Explore Our Work</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>
      </div>
    </section>
  );
}
