import {
  Bot,
  Lightbulb,
  List,
  Sparkles,
  FileCode2,
  X,
} from "lucide-react";

const InterviewPreview = ({
  experienceLevel = "Fresher",
  interviewType = "Frontend Development",
  difficulty = "Medium",
  totalQuestions = 10,
  skills = ["React", "TypeScript"],
}) => {
  return (
    <aside className="sticky top-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">

      {/* Header */}
      <div className="flex items-center gap-2">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
          <Bot className="h-4 w-4" />
        </div>

        <h2 className="text-base font-semibold text-slate-900">
          AI Interview Preview
        </h2>
      </div>

      <div className="my-4 h-px bg-slate-200" />

      {/* Target Profile */}
      <div>
        <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">
          Target Profile
        </p>

        <p className="mt-1 text-sm font-medium text-slate-900">
          Frontend Developer
        </p>

        <p className="text-xs text-slate-500">
          {experienceLevel} Level
        </p>
      </div>

      {/* Format */}
      <div className="mt-6">
        <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">
          Format
        </p>

        <div className="mt-2 flex items-center gap-2 rounded-lg bg-slate-100 px-3 py-2.5">
          <FileCode2 className="h-4 w-4 text-blue-600" />

          <span className="text-xs font-medium text-slate-700">
            {interviewType}
          </span>
        </div>
      </div>

      {/* Difficulty + Questions */}
      <div className="mt-5 grid grid-cols-2 gap-3">

        {/* Difficulty */}
        <div className="rounded-lg bg-slate-100 p-3">
          <p className="text-[10px] font-medium text-slate-500">
            Difficulty
          </p>

          <div className="mt-1 flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-orange-500" />

            <span className="text-xs font-semibold text-slate-700">
              {difficulty}
            </span>
          </div>
        </div>

        {/* Questions */}
        <div className="rounded-lg bg-slate-100 p-3">
          <p className="text-[10px] font-medium text-slate-500">
            Questions
          </p>

          <div className="mt-1 flex items-center gap-1.5">
            <List className="h-3.5 w-3.5 text-blue-600" />

            <span className="text-xs font-semibold text-slate-700">
              {totalQuestions}
            </span>
          </div>
        </div>

      </div>

      {/* Focus Areas */}
      <div className="mt-5">
        <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">
          Focus Areas
        </p>

        <div className="mt-2 flex flex-wrap gap-2">
          {skills.map((skill) => (
            <span
              key={skill}
              className="rounded bg-indigo-100 px-2 py-1 text-[10px] font-medium text-indigo-700"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>

      {/* AI Info */}
      <div className="mt-5 border border-indigo-100 bg-indigo-50/50 p-3">
        <div className="flex gap-2">

          <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />

          <p className="text-[11px] leading-5 text-slate-600">
            Based on these settings, the AI will generate coding
            challenges focusing on component architecture and state
            management, along with conceptual questions suitable
            for a beginner.
          </p>

        </div>
      </div>

      {/* Generate Button */}
      <button
        type="button"
        className="mt-5 flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
      >
        <Sparkles className="h-4 w-4" />
        Generate Interview
      </button>

      {/* Cancel */}
      <button
        type="button"
        className="mt-3 flex w-full items-center justify-center gap-2 py-2 text-sm font-medium text-slate-600 transition hover:text-slate-900"
      >
        Cancel
      </button>

    </aside>
  );
};

export default InterviewPreview;