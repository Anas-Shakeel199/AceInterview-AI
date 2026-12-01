import {
  ArrowRight,
  PlayCircle,
  Sparkles,
  BrainCircuit,
  MessageSquareText,
  ChartNoAxesCombined,
  Target,
} from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "../components/home/Navbar";
import InterviewDashboardPreview from "../components/home/InterviewDashboardPreview";
import FeaturesSection from "../components/home/FeaturesSection";
import HowItWorksSection from "../components/home/HowItWorksSection";
import TechStack from "../components/home/TechStack";
import TestimonialsSection from "../components/home/TestimonialsSection";
import FAQ from "../components/home/FAQ";
import CtaSection from "../components/home/CtaSection";
import Footer from "../components/home/Footer";

function Home() {
  return (
    <div className="min-h-screen overflow-hidden bg-white">
      <Navbar />

      <main>
        <section
          id="home"
          className="relative isolate overflow-hidden bg-white"
        >
          {/* Background blur effects */}
          <div className="pointer-events-none absolute -right-40 -top-24 -z-10 h-96 w-96 rounded-full bg-blue-100/70 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-40 -left-40 -z-10 h-96 w-96 rounded-full bg-cyan-100/60 blur-3xl" />

          <div className="mx-auto grid max-w-[1480px] items-center gap-12 px-5 py-25 sm:py-30 lg:grid-cols-2 lg:px-8 lg:pt-50 ">
            <div>
              {/* Badge */}
              <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50/80 px-4 py-1.5 text-xs font-semibold text-blue-600">
                <Sparkles size={14} />
                AI-Powered Interview Coaching
              </div>

              {/* Heading */}
              <h1 className="max-w-2xl text-4xl leading-[1.15] font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
                Master Your Next{" "}
                <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
                  Technical Interview
                </span>{" "}
                with AI
              </h1>

              {/* Description */}
              <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
                Simulate real-world coding interviews with our advanced AI. Get
                instant, actionable feedback on your code quality,
                communication, and problem-solving skills to land your dream
                job.
              </p>

              {/* Buttons */}
              <div className="mt-8 flex flex-col gap-3.5 sm:flex-row">
                <Link
                  to="/register"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 font-semibold !text-white shadow-lg shadow-blue-500/20 transition hover:-translate-y-0.5 hover:bg-blue-700"
                >
                  Start Free Trial
                  <ArrowRight size={18} />
                </Link>

                <a
                  href="#how-it-works"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3.5 font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-50"
                >
                  <PlayCircle size={19} className="text-blue-600" />
                  Watch Demo
                </a>
              </div>

              {/* Trusted By */}
              <div className="mt-14 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-semibold tracking-wider text-slate-400 uppercase">
                <span>TRUSTED BY ENGINEERS AT</span>
                <div className="flex items-center gap-4 font-bold text-slate-800 normal-case">
                  <span className="text-sm">Google</span>
                  <span className="text-sm">Meta</span>
                  <span className="text-sm">Amazon</span>
                </div>
              </div>
            </div>

            {/* Right Section Image Box */}
            <div className="lg:pl-4">
              <InterviewDashboardPreview />
            </div>
          </div>
        </section>

        {/* feature section */}
        <FeaturesSection/>

        {/* How It Works Section */}
        <HowItWorksSection/>

        <TechStack/>
        <TestimonialsSection/>
        <FAQ/>
        <CtaSection/>
        <Footer/>

      </main>
    </div>
  );
}

export default Home;
