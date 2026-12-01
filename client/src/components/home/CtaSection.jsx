import { Link } from "react-router-dom";

export default function CtaSection() {
  return (
    <section className="relative overflow-hidden bg-white py-20 sm:py-24">
      {/* Container width matched with other sections: max-w-[1480px] */}
      <div className="mx-auto max-w-[1480px] px-4 sm:px-6 lg:px-8">
        
        {/* Gradient Banner Card */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-blue-700 via-blue-600 to-cyan-600 px-6 py-16 text-center shadow-xl sm:px-12 sm:py-20 lg:px-16">
          
          {/* Heading */}
          <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Ready to Master Your Next Interview?
          </h2>

          {/* Subtitle */}
          <p className="mx-auto mt-4 max-w-2xl text-base text-blue-100 sm:text-lg">
            Join thousands of engineers who have landed jobs at top tech companies using our AI-powered coaching platform.
          </p>

          {/* Buttons Row */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/register"
              className="rounded-full bg-white px-8 py-4 text-sm font-bold text-blue-700 shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-slate-50 hover:shadow-lg"
            >
              Start Practicing for Free
            </Link>

            <Link
              to="/pricing"
              className="rounded-full border border-white/30 bg-white/10 px-8 py-4 text-sm font-bold !text-white backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/20"
            >
              View Pricing Plans
            </Link>
          </div>

        </div>

      </div>
    </section>
  );
}