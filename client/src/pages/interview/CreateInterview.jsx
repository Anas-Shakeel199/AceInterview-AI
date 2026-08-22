import React, { useState } from "react";
import interviewService from "../../services/interviewService.js";
import {
  Info,
  Settings2,
  Code2,
  Sparkles,
  X,
  GraduationCap,
  BriefcaseBusiness,
  Award,
  FileCode2,
  Bot,
  Lightbulb,
  List,
} from "lucide-react";

const CreateInterview = () => {
  // ---------------------------------------
  // Basic Information
  // ---------------------------------------
  const [interviewTitle, setInterviewTitle] = useState("");
  const [jobRole, setJobRole] = useState("");
  const [companyName, setCompanyName] = useState("");

  // ---------------------------------------
  // Interview Configuration
  // ---------------------------------------
  const [experienceLevel, setExperienceLevel] = useState("Fresher");
  const [interviewType, setInterviewType] = useState("Frontend");
  const [difficulty, setDifficulty] = useState("Medium");
  const interviewTypes = [
    {
      label: "Frontend Development",
      value: "Frontend",
    },
    {
      label: "Backend Development",
      value: "Backend",
    },
    {
      label: "Full Stack Development",
      value: "Full Stack",
    },
    {
      label: "HR Interview",
      value: "HR",
    },
    {
      label: "DSA Interview",
      value: "DSA",
    },
    {
      label: "System Design",
      value: "System Design",
    },
  ];

  const difficulties = [
    {
      label: "Easy - Conceptual",
      value: "Easy",
    },
    {
      label: "Medium - Practical",
      value: "Medium",
    },
    {
      label: "Hard - Advanced",
      value: "Hard",
    },
  ];

  // ---------------------------------------
  // Technical Details
  // ---------------------------------------
  const [skills, setSkills] = useState(["React", "TypeScript"]);

  const [skillInput, setSkillInput] = useState("");

  const [totalQuestions, setTotalQuestions] = useState(10);

  // ---------------------------------------
  // Add Skill
  // ---------------------------------------
  const addSkill = () => {
    const skill = skillInput.trim();

    if (!skill) return;

    const alreadyExists = skills.some(
      (item) => item.toLowerCase() === skill.toLowerCase(),
    );

    if (alreadyExists) {
      setSkillInput("");
      return;
    }

    setSkills((prev) => [...prev, skill]);
    setSkillInput("");
  };

  // ---------------------------------------
  // Remove Skill
  // ---------------------------------------
  const removeSkill = (skillToRemove) => {
    setSkills((prev) => prev.filter((skill) => skill !== skillToRemove));
  };

  // ---------------------------------------
  // Skill Input
  // ---------------------------------------
  const handleSkillKeyDown = (event) => {
    if (event.key === "Enter" || event.key === ",") {
      event.preventDefault();
      addSkill();
    }
  };

  // ---------------------------------------
  // Generate Interview
  // ---------------------------------------
  const handleGenerateInterview = async () => {
    try {
      const interviewData = {
        title: interviewTitle.trim(),
        jobRole: jobRole.trim(),
        company: companyName.trim(),
        experienceLevel,
        interviewType,
        difficulty,
        techStack: skills,
        totalQuestions: Number(totalQuestions),
      };

      console.log("Creating Interview:", interviewData);

      const response = await interviewService.createInterview(interviewData);

      console.log("Interview Created:", response);

      const interviewId = response?.data?._id;

      if (!interviewId) {
        throw new Error("Interview ID was not returned by server.");
      }

      const generatedResponse =
        await interviewService.generateQuestions(interviewId);

      console.log("AI Questions Generated:", generatedResponse);
    } catch (error) {
      console.error(
        "Create Interview Error:",
        error?.response?.data || error.message,
      );
    }
  };

  return (
    <div className="min-h-full bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        {/* =====================================================
            PAGE HEADER
        ====================================================== */}
        <section>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Create New Interview
          </h1>

          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500 sm:text-base">
            Configure your interview settings and let AI generate personalized
            interview questions for you.
          </p>
        </section>

        {/* =====================================================
            MAIN CONTENT
        ====================================================== */}
        <div className="mt-7 grid gap-7 lg:grid-cols-[minmax(0,1fr)_450px]">
          {/* ===================================================
              LEFT CONTENT
          ==================================================== */}
          <div>
            {/* =================================================
                AI POWERED HERO
            ================================================== */}
            <section>
              <div className="relative min-h-[250px] overflow-hidden rounded-2xl border border-slate-200 bg-gradient-to-r from-slate-100 via-slate-50 to-blue-100 shadow-sm">
                {/* Background decoration */}
                <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-blue-200/30 blur-3xl" />

                <div className="absolute -bottom-20 left-20 h-52 w-52 rounded-full bg-cyan-200/30 blur-3xl" />

                <div className="relative grid min-h-[250px] md:grid-cols-2">
                  {/* Hero Content */}
                  <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-10">
                    <div className="mb-4 flex w-fit items-center gap-2 rounded-full bg-blue-100 px-3 py-1.5 text-xs font-semibold text-blue-700">
                      <Sparkles className="h-3.5 w-3.5" />
                      AI Powered
                    </div>

                    <h2 className="max-w-md text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                      AI-Powered Prep
                    </h2>

                    <p className="mt-3 max-w-lg text-sm leading-6 text-slate-600 sm:text-base">
                      Our AI analyzes your criteria to build a realistic,
                      challenging interview scenario tailored just for you.
                    </p>

                    <div className="mt-5 flex items-center gap-2 text-xs font-medium text-slate-500">
                      <span className="h-2 w-2 rounded-full bg-blue-600" />
                      Personalized questions
                    </div>
                  </div>

                  {/* AI Visual */}
                  <div className="relative hidden items-center justify-center md:flex">
                    <div className="relative flex h-48 w-48 items-center justify-center rounded-full bg-blue-200/40">
                      <div className="flex h-32 w-32 items-center justify-center rounded-3xl bg-white shadow-xl">
                        <span className="text-6xl">🤖</span>
                      </div>

                      <div className="absolute right-0 top-4 rounded-lg bg-white px-3 py-2 text-xs font-medium text-slate-600 shadow-md">
                        AI Questions
                      </div>

                      <div className="absolute bottom-4 left-0 rounded-lg bg-white px-3 py-2 text-xs font-medium text-slate-600 shadow-md">
                        Smart Analysis
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* =================================================
                BASIC INFORMATION
            ================================================== */}
            <section className="mt-7">
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-7">
                {/* Header */}
                <div className="mb-6 flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                    <Info className="h-5 w-5" />
                  </div>

                  <h2 className="text-lg font-semibold text-slate-900">
                    Basic Information
                  </h2>
                </div>

                <div className="space-y-5">
                  {/* Interview Title */}
                  <div>
                    <label
                      htmlFor="interviewTitle"
                      className="mb-2 block text-sm font-medium text-slate-700"
                    >
                      Interview Title <span className="text-red-500">*</span>
                    </label>

                    <input
                      id="interviewTitle"
                      type="text"
                      value={interviewTitle}
                      onChange={(event) =>
                        setInterviewTitle(event.target.value)
                      }
                      placeholder="e.g. Acme Corp Frontend Interview"
                      className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    />
                  </div>

                  {/* Job Role + Company */}
                  <div className="grid gap-5 sm:grid-cols-2">
                    {/* Job Role */}
                    <div>
                      <label
                        htmlFor="jobRole"
                        className="mb-2 block text-sm font-medium text-slate-700"
                      >
                        Job Role
                      </label>

                      <input
                        id="jobRole"
                        type="text"
                        value={jobRole}
                        onChange={(event) => setJobRole(event.target.value)}
                        placeholder="e.g. Senior Frontend Engineer"
                        className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                      />
                    </div>

                    {/* Company Name */}
                    <div>
                      <label
                        htmlFor="companyName"
                        className="mb-2 block text-sm font-medium text-slate-700"
                      >
                        Company Name
                      </label>

                      <input
                        id="companyName"
                        type="text"
                        value={companyName}
                        onChange={(event) => setCompanyName(event.target.value)}
                        placeholder="e.g. Acme Corp"
                        className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* =================================================
                INTERVIEW CONFIGURATION
            ================================================== */}
            <section className="mt-7">
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-7">
                {/* Header */}
                <div className="mb-6 flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                    <Settings2 className="h-5 w-5" />
                  </div>

                  <h2 className="text-lg font-semibold text-slate-900">
                    Interview Configuration
                  </h2>
                </div>

                <div className="space-y-6">
                  {/* Experience Level */}
                  <div>
                    <label className="mb-3 block text-sm font-medium text-slate-700">
                      Experience Level
                    </label>

                    <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                      {/* Fresher */}
                      <button
                        type="button"
                        onClick={() => setExperienceLevel("Fresher")}
                        className={`rounded-xl border p-3 text-center transition ${
                          experienceLevel === "Fresher"
                            ? "border-blue-600 bg-blue-50/50 ring-1 ring-blue-600"
                            : "border-slate-200 bg-white hover:border-blue-200"
                        }`}
                      >
                        <GraduationCap
                          className={`mx-auto h-5 w-5 ${
                            experienceLevel === "Fresher"
                              ? "text-blue-600"
                              : "text-slate-500"
                          }`}
                        />

                        <p className="mt-2 text-sm font-medium text-slate-800">
                          Fresher
                        </p>

                        <p className="mt-1 text-[10px] text-slate-500">
                          0-1 yrs
                        </p>
                      </button>

                      {/* Junior */}
                      <button
                        type="button"
                        onClick={() => setExperienceLevel("Junior")}
                        className={`rounded-xl border p-3 text-center transition ${
                          experienceLevel === "Junior"
                            ? "border-blue-600 bg-blue-50/50 ring-1 ring-blue-600"
                            : "border-slate-200 bg-white hover:border-blue-200"
                        }`}
                      >
                        <BriefcaseBusiness
                          className={`mx-auto h-5 w-5 ${
                            experienceLevel === "Junior"
                              ? "text-blue-600"
                              : "text-slate-500"
                          }`}
                        />

                        <p className="mt-2 text-sm font-medium text-slate-800">
                          Junior
                        </p>

                        <p className="mt-1 text-[10px] text-slate-500">
                          1-3 yrs
                        </p>
                      </button>

                      {/* Mid-Level */}
                      <button
                        type="button"
                        onClick={() => setExperienceLevel("Mid-Level")}
                        className={`rounded-xl border p-3 text-center transition ${
                          experienceLevel === "Mid-Level"
                            ? "border-blue-600 bg-blue-50/50 ring-1 ring-blue-600"
                            : "border-slate-200 bg-white hover:border-blue-200"
                        }`}
                      >
                        <BriefcaseBusiness
                          className={`mx-auto h-5 w-5 ${
                            experienceLevel === "Mid-Level"
                              ? "text-blue-600"
                              : "text-slate-500"
                          }`}
                        />

                        <p className="mt-2 text-sm font-medium text-slate-800">
                          Mid-Level
                        </p>

                        <p className="mt-1 text-[10px] text-slate-500">
                          3-5 yrs
                        </p>
                      </button>

                      {/* Senior */}
                      <button
                        type="button"
                        onClick={() => setExperienceLevel("Senior")}
                        className={`rounded-xl border p-3 text-center transition ${
                          experienceLevel === "Senior"
                            ? "border-blue-600 bg-blue-50/50 ring-1 ring-blue-600"
                            : "border-slate-200 bg-white hover:border-blue-200"
                        }`}
                      >
                        <Award
                          className={`mx-auto h-5 w-5 ${
                            experienceLevel === "Senior"
                              ? "text-blue-600"
                              : "text-slate-500"
                          }`}
                        />

                        <p className="mt-2 text-sm font-medium text-slate-800">
                          Senior
                        </p>

                        <p className="mt-1 text-[10px] text-slate-500">
                          5+ yrs
                        </p>
                      </button>
                    </div>
                  </div>

                  {/* Interview Type + Difficulty */}
                  <div className="grid gap-5 sm:grid-cols-2">
                    {/* Interview Type */}
                    <div>
                      <label
                        htmlFor="interviewType"
                        className="mb-2 block text-sm font-medium text-slate-700"
                      >
                        Interview Type
                      </label>

                      <select
                        id="interviewType"
                        value={interviewType}
                        onChange={(event) =>
                          setInterviewType(event.target.value)
                        }
                        className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                      >
                        <option value="Frontend">Frontend</option>
                        <option value="Backend">Backend</option>
                        <option value="Full Stack">Full Stack</option>
                        <option value="HR">HR</option>
                        <option value="DSA">DSA</option>
                        <option value="System Design">System Design</option>
                      </select>
                    </div>

                    {/* Difficulty */}
                    <div>
                      <label
                        htmlFor="difficulty"
                        className="mb-2 block text-sm font-medium text-slate-700"
                      >
                        Difficulty Level
                      </label>

                      <select
                        id="difficulty"
                        value={difficulty}
                        onChange={(event) => setDifficulty(event.target.value)}
                        className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                      >
                        <option value="Easy">Easy</option>
                        <option value="Medium">Medium</option>
                        <option value="Hard">Hard</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* =================================================
                TECHNICAL DETAILS
            ================================================== */}
            <section className="mt-7">
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-7">
                {/* Header */}
                <div className="mb-6 flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                    <Code2 className="h-5 w-5" />
                  </div>

                  <h2 className="text-lg font-semibold text-slate-900">
                    Technical Details
                  </h2>
                </div>

                <div className="space-y-7">
                  {/* Skills */}
                  <div>
                    <label
                      htmlFor="skills"
                      className="mb-1 block text-sm font-medium text-slate-700"
                    >
                      Tech Stack & Skills
                    </label>

                    <p className="mb-2 text-xs text-slate-500">
                      Type a skill and press Enter or comma to add.
                    </p>

                    <div className="rounded-lg border border-slate-300 bg-white px-3 py-2.5 transition focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-100">
                      <div className="flex flex-wrap gap-2">
                        {skills.map((skill) => (
                          <span
                            key={skill}
                            className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-700"
                          >
                            {skill}

                            <button
                              type="button"
                              onClick={() => removeSkill(skill)}
                              className="rounded-full text-slate-400 transition hover:text-slate-700"
                            >
                              <X className="h-3.5 w-3.5" />
                            </button>
                          </span>
                        ))}

                        <input
                          id="skills"
                          type="text"
                          value={skillInput}
                          onChange={(event) =>
                            setSkillInput(event.target.value)
                          }
                          onKeyDown={handleSkillKeyDown}
                          placeholder="Add skills..."
                          className="min-w-[120px] flex-1 border-0 bg-transparent px-1 py-1 text-sm outline-none placeholder:text-slate-400 focus:ring-0"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Total Questions */}
                  <div>
                    <div className="mb-3 flex items-center justify-between">
                      <label
                        htmlFor="totalQuestions"
                        className="text-sm font-medium text-slate-700"
                      >
                        Total Questions
                      </label>

                      <span className="rounded bg-blue-100 px-2 py-1 text-sm font-semibold text-blue-600">
                        {totalQuestions}
                      </span>
                    </div>

                    <input
                      id="totalQuestions"
                      type="range"
                      min="5"
                      max="30"
                      step="1"
                      value={totalQuestions}
                      onChange={(event) =>
                        setTotalQuestions(Number(event.target.value))
                      }
                      className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-200 accent-blue-600"
                    />

                    <div className="mt-2 flex justify-between text-xs text-slate-400">
                      <span>5 (Short)</span>
                      <span>15 (Standard)</span>
                      <span>30 (Comprehensive)</span>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </div>

          {/* ===================================================
              RIGHT SIDEBAR
          ==================================================== */}
          <aside className="h-fit lg:sticky lg:top-6 ">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              {/* Sidebar Header */}
              <div className="flex items-center gap-2 ">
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
                  {jobRole || "Frontend Developer"}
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
                      {difficulty.split(" - ")[0]}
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
                  {skills.length > 0 ? (
                    skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded bg-indigo-100 px-2 py-1 text-[10px] font-medium text-indigo-700"
                      >
                        {skill}
                      </span>
                    ))
                  ) : (
                    <span className="text-xs text-slate-400">
                      No skills added
                    </span>
                  )}
                </div>
              </div>

              {/* AI Message */}
              <div className="mt-5 border border-indigo-100 bg-indigo-50/50 p-3">
                <div className="flex gap-2">
                  <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />

                  <p className="text-[11px] leading-5 text-slate-600">
                    Based on these settings, the AI will generate coding
                    challenges focusing on component architecture and state
                    management, along with conceptual questions suitable for a
                    beginner.
                  </p>
                </div>
              </div>

              {/* Generate */}
              <button
                type="button"
                onClick={handleGenerateInterview}
                className="group relative overflow-hidden mt-5 flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-300 ease-in-out hover:bg-blue-700 before:absolute before:inset-x-0 before:bottom-0 before:h-0 before:bg-gradient-to-t before:from-sky-300/50 before:to-transparent before:transition-all before:duration-500 before:ease-out hover:before:h-full active:scale-[0.99]"
              >
                <Sparkles className="relative z-10 h-4 w-4 transition-transform duration-300 group-hover:rotate-12 group-hover:scale-125 group-hover:animate-bounce" />
                <span className="relative z-10">Generate Interview</span>
              </button>

              {/* Cancel */}
              <button
                type="button"
                className="mt-3 w-full py-2 text-sm font-medium text-slate-600 transition hover:text-slate-900"
              >
                Cancel
              </button>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default CreateInterview;
