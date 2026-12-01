const technologies = [
  { name: "React" },
  { name: "Node.js" },
  { name: "Express.js" },
  { name: "MongoDB" },
  { name: "Tailwind CSS" },
  { name: "Groq AI" },
  { name: "JWT Authentication" },
  { name: "REST API" },
];

function TechStack() {
  return (
    <section
      id="tech-stack"
      className="bg-white px-4 py-16 sm:px-6 lg:px-8 lg:py-20"
    >
      <div className="mx-auto max-w-[1480px] text-center lg:pt-20">
        
        {/* Section Heading */}
        <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          Powered By Modern Technologies
        </h2>

        {/* Pills / Badges Row */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
          {technologies.map((tech) => (
            <div
              key={tech.name}
              className="rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-800 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-md"
            >
              {tech.name}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default TechStack;