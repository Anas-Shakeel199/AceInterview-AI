import { 
  FileEdit, 
  Cpu, 
  Timer, 
  FileCheck, 
  ArrowRight, 
  PlayCircle 
} from "lucide-react";

import { Link } from "react-router-dom";

export default function HowItWorksSection() {
  const steps = [
    {
      stepNumber: "Step 1",
      title: "Create Interview",
      description: "Choose your role and interview settings.",
      icon: FileEdit,
    },
    {
      stepNumber: "Step 2",
      title: "Generate Questions",
      description: "AI generates personalized interview questions.",
      icon: Cpu,
    },
    {
      stepNumber: "Step 3",
      title: "Take Interview",
      description: "Answer every question at your own pace.",
      icon: Timer,
    },
    {
      stepNumber: "Step 4",
      title: "Get AI Feedback",
      description: "Receive scores, feedback, and improvement suggestions.",
      icon: FileCheck,
    },
  ];

  return (
    <section id="how-it-works" className="relative overflow-hidden bg-white py-20 sm:py-24">
      {/* Width match karne ke liye max-w-[1480px] */}
      <div className="mx-auto max-w-[1480px] px-4 sm:px-6 lg:px-8">
        
        {/* Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            How It Works
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base text-slate-600 sm:text-lg">
            Your journey to acing the technical interview in four simple steps.
          </p>
        </div>

        {/* 4 Steps Grid Layout */}
        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((item) => {
            const Icon = item.icon;
            return (
              <div 
                key={item.stepNumber}
                className="flex flex-col items-center text-center p-6 rounded-3xl transition-all duration-300 hover:-translate-y-1 hover:bg-slate-50/80"
              >
                {/* Circular Icon Container */}
                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-white shadow-lg shadow-slate-200/60 border border-slate-100 text-blue-600 transition duration-300 hover:scale-105">
                  <Icon size={28} />
                </div>

                {/* Title & Description */}
                <h3 className="mt-6 text-lg font-bold text-slate-900">
                  <span className="block text-sm font-semibold text-blue-600 mb-1">{item.stepNumber}:</span>
                  {item.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* CTA Button */}
        <div className="mt-12 text-center">
          <Link
            to="/register"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 font-semibold !text-white shadow-lg shadow-blue-500/20 transition hover:-translate-y-0.5 hover:bg-blue-700"
          >
            Start Your First Interview
            <ArrowRight size={18} />
          </Link>
        </div>




      </div>
    </section>
  );
}