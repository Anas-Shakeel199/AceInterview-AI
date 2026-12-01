import { Star } from "lucide-react";

export default function TestimonialsSection() {
  const testimonials = [
    {
      quote: "The feedback on time complexity was spot on. I learned how to optimize my solutions significantly before my Google loop. I got the offer!",
      name: "Sarah J.",
      role: "Frontend Engineer",
      initial: "S",
      bgColor: "bg-slate-200 text-slate-700",
    },
    {
      quote: "Practicing System Design with an AI felt incredibly real. The follow-up questions it asked really tested the depth of my architecture knowledge.",
      name: "Michael T.",
      role: "Backend Engineer",
      initial: "M",
      bgColor: "bg-blue-100 text-blue-700",
    },
    {
      quote: "I struggled with behavioral questions, but the structured feedback helped me formulate my STAR method stories much more effectively.",
      name: "Alex P.",
      role: "Full Stack Developer",
      initial: "A",
      bgColor: "bg-cyan-100 text-cyan-700",
    },
  ];

  return (
    <section id="testimonials" className="relative overflow-hidden bg-white py-20 sm:py-24">
      {/* Container width matched with other sections */}
      <div className="mx-auto max-w-[1480px] px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            Loved by Future Engineers
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base text-slate-600 sm:text-lg">
            See what candidates are saying about their experience with InterviewAI.
          </p>
        </div>

        {/* Testimonial Cards Grid (3 Columns) */}
        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((item, index) => (
            <div
              key={index}
              className="flex flex-col justify-between rounded-3xl border border-slate-200/80 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-xl hover:shadow-blue-500/5"
            >
              <div>
                {/* 5 Stars */}
                <div className="flex items-center gap-1 text-cyan-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={18} fill="currentColor" />
                  ))}
                </div>

                {/* Quote Text */}
                <p className="mt-6 text-sm leading-relaxed text-slate-700 sm:text-base">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              {/* Author Info */}
              <div className="mt-8 flex items-center gap-3.5 border-t border-slate-100 pt-6">
                <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full font-bold ${item.bgColor}`}>
                  {item.initial}
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900">{item.name}</h3>
                  <p className="text-xs font-medium text-slate-500">{item.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}