import { 
  BrainCircuit, 
  BarChart3, 
  Award, 
  Layers, 
  TrendingUp, 
  Lock 
} from "lucide-react";

export default function FeaturesSection() {
  const features = [
    {
      icon: BrainCircuit,
      title: "AI Generated Questions",
      description: "Dynamic question generation based on target company, role level, and specific technologies you want to practice.",
      color: "bg-blue-50 text-blue-600",
    },
    {
      icon: BarChart3,
      title: "Real-time Evaluation",
      description: "Get line-by-line code reviews, algorithmic complexity analysis, and communication feedback as you type.",
      color: "bg-blue-50 text-blue-600",
      badge: "PREMIUM",
    },
    {
      icon: Award,
      title: "Comprehensive Scoring",
      description: "Detailed breakdown of your performance across problem-solving, code quality, speed, and communication.",
      color: "bg-blue-50 text-blue-600",
    },
    {
      icon: Layers,
      title: "Multiple Interview Types",
      description: "Practice Data Structures & Algorithms, System Design, or Behavioral interviews tailored to your needs.",
      color: "bg-orange-50 text-orange-600",
    },
    {
      icon: TrendingUp,
      title: "Progress Tracking",
      description: "Visualize your improvement over time with detailed analytics and identify weak areas to focus your study.",
      color: "bg-blue-50 text-blue-600",
    },
    {
      icon: Lock,
      title: "Secure Dashboard",
      description: "Keep all your interview history, code snippets, and feedback in one secure, easily accessible place.",
      color: "bg-cyan-50 text-cyan-600",
    },
  ];

  return (
    <section id="features" className="relative overflow-hidden border-t border-slate-100 bg-slate-50/50 py-20 sm:py-24">
      {/* Navbar aur Hero section ke sath width match karne ke liye max-w-[1480px] */}
      <div className="mx-auto max-w-[1480px] px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            Everything you need to ace the interview
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base text-slate-600 sm:text-lg">
            Our comprehensive suite of tools designed specifically for software engineers to prepare, practice, and perfect their interview skills.
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <article
                key={feature.title}
                className="group relative rounded-3xl border border-slate-200 bg-white p-8 transition-all duration-300 hover:-translate-y-1.5 hover:border-blue-400 hover:shadow-2xl hover:shadow-blue-900/10"
              >
                {/* Premium Badge (optional, agar card par show karna ho) */}
                {feature.badge && (
                  <span className="absolute top-6 right-6 rounded-full bg-blue-50 px-3 py-1 text-[10px] font-bold tracking-wider text-blue-600">
                    {feature.badge}
                  </span>
                )}

                <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${feature.color} transition duration-300 group-hover:scale-110`}>
                  <Icon size={24} />
                </div>

                <h3 className="mt-6 text-xl font-bold text-slate-900">
                  {feature.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                  {feature.description}
                </p>
              </article>
            );
          })}
        </div>

      </div>
    </section>
  );
}