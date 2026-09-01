import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import interviewService from "../../services/interviewService.js";

function InterviewDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [interview, setInterview] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [actionLoading, setActionLoading] = useState(false);

  // =========================================
  // Fetch Interview
  // =========================================

  useEffect(() => {
    const fetchInterview = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await interviewService.getInterviewById(id);

        console.log("Interview Details:", response);

        const interviewData = response?.data;

        if (!interviewData) {
          throw new Error("Interview data was not returned.");
        }

        setInterview(interviewData);
      } catch (error) {
        console.error(
          "Interview Details Error:",
          error?.response?.data || error.message,
        );

        setError(
          error?.response?.data?.message || "Failed to load interview details",
        );
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchInterview();
    }
  }, [id]);

  // =========================================
  // Start Interview
  // =========================================

const handleStartInterview = async () => {
  try {
    setActionLoading(true);
    setError("");

    // Agar interview already progress mein hai,
    // dobara /start API call nahi karni.
    if (interview.status === "in_progress") {
      navigate(`/interviews/${id}/start`);
      return;
    }

    // Completed interview ko dobara start nahi karna
    if (interview.status === "completed") {
      setError("Interview is already completed.");
      return;
    }

    // Questions ke baghair interview start nahi hoga
    if (!hasQuestions) {
      setError("Generate interview questions first.");
      return;
    }

    // Start API — sirf yahan call hogi
    const response = await interviewService.startInterview(id);

    console.log("Interview Started:", response);

    // Start hone ke baad interview screen par
    navigate(`/interviews/${id}/start`);

  } catch (error) {
    console.error(
      "Start Interview Error:",
      error?.response?.data || error.message
    );

    setError(
      error?.response?.data?.message ||
        "Failed to start interview"
    );
  } finally {
    setActionLoading(false);
  }
};

  // =========================================
  // Delete Interview
  // =========================================

  const handleDeleteInterview = async () => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this interview?",
    );

    if (!confirmed) return;

    try {
      setActionLoading(true);
      setError("");

      await interviewService.deleteInterview(id);

      navigate("/dashboard");
    } catch (error) {
      console.error(
        "Delete Interview Error:",
        error?.response?.data || error.message,
      );

      setError(error?.response?.data?.message || "Failed to delete interview");
    } finally {
      setActionLoading(false);
    }
  };

  // =========================================
  // Loading
  // =========================================

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="text-center">
          <div className="w-10 h-10 border-4 border-slate-200 border-t-blue-600 rounded-full animate-spin mx-auto mb-4" />

          <p className="text-slate-500">Loading interview details...</p>
        </div>
      </div>
    );
  }

  // =========================================
  // Error
  // =========================================

  if (error && !interview) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 px-6">
        <div className="text-center">
          <h2 className="text-xl font-semibold text-slate-900">
            Something went wrong
          </h2>

          <p className="text-red-500 mt-2">{error}</p>

          <button
            onClick={() => navigate("/dashboard")}
            className="mt-5 px-5 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  if (!interview) {
    return null;
  }

  const hasQuestions = interview.questions && interview.questions.length > 0;

  const isCompleted = interview.status === "completed";

  // =========================================
  // Main UI
  // =========================================

  return (
    <div className="min-h-screen bg-slate-50 pb-32">
      {/* =========================================
          MAIN CONTENT
      ========================================= */}

      <main className="max-w-7xl mx-auto px-5 py-8">
        {/* Breadcrumb */}

        <div className="flex items-center gap-2 text-sm mb-5">
          <button
            onClick={() => navigate("/dashboard")}
            className="text-blue-600 hover:text-blue-700 transition"
          >
            Dashboard
          </button>

          <span className="text-slate-400">→</span>

          <span className="text-slate-500">Interview Details</span>
        </div>

        {/* Page Heading */}

        <div className="mb-8">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-slate-900">
                Interview Details
              </h1>

              <p className="text-slate-500 mt-2 max-w-2xl">
                Review your interview configuration and get ready for your
                AI-powered interview.
              </p>
            </div>

            {/* Status */}

            <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-white border border-slate-200 shadow-sm">
              <span
                className={`w-2 h-2 rounded-full ${
                  isCompleted
                    ? "bg-green-500"
                    : hasQuestions
                      ? "bg-blue-500"
                      : "bg-amber-500"
                }`}
              />

              <span className="text-xs font-semibold text-slate-600 uppercase tracking-wide">
                {interview.status}
              </span>
            </div>
          </div>
        </div>

        {/* Error */}

        {error && (
          <div className="mb-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
            {error}
          </div>
        )}

        {/* =========================================
            MAIN GRID
        ========================================= */}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* =======================================
              LEFT SIDE
          ======================================= */}

          <div className="lg:col-span-2 space-y-6">
            {/* Interview Information */}

            <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
              <div className="p-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-semibold text-blue-600 uppercase tracking-wider mb-2">
                      Interview
                    </p>

                    <h2 className="text-2xl font-bold text-slate-900">
                      {interview.title}
                    </h2>
                  </div>
                </div>

                <div className="border-t border-slate-100 mt-6 pt-6 grid grid-cols-2 md:grid-cols-3 gap-y-7 gap-x-8">
                  {/* Job Role */}

                  <div>
                    <p className="text-xs uppercase text-slate-400 font-semibold">
                      Job Role
                    </p>

                    <p className="mt-1.5 text-sm font-semibold text-slate-900">
                      {interview.jobRole}
                    </p>
                  </div>

                  {/* Company */}

                  <div>
                    <p className="text-xs uppercase text-slate-400 font-semibold">
                      Company
                    </p>

                    <p className="mt-1.5 text-sm font-semibold text-slate-900">
                      {interview.company}
                    </p>
                  </div>

                  {/* Experience */}

                  <div>
                    <p className="text-xs uppercase text-slate-400 font-semibold">
                      Experience
                    </p>

                    <p className="mt-1.5 text-sm font-semibold text-slate-900">
                      {interview.experienceLevel}
                    </p>
                  </div>

                  {/* Type */}

                  <div>
                    <p className="text-xs uppercase text-slate-400 font-semibold">
                      Interview Type
                    </p>

                    <p className="mt-1.5 text-sm font-semibold text-slate-900">
                      {interview.interviewType}
                    </p>
                  </div>

                  {/* Difficulty */}

                  <div>
                    <p className="text-xs uppercase text-slate-400 font-semibold">
                      Difficulty
                    </p>

                    <p className="mt-1.5 text-sm font-semibold text-slate-900">
                      {interview.difficulty}
                    </p>
                  </div>

                  {/* Questions */}

                  <div>
                    <p className="text-xs uppercase text-slate-400 font-semibold">
                      Questions
                    </p>

                    <p className="mt-1.5 text-sm font-semibold text-slate-900">
                      {interview.totalQuestions}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Technology Stack */}

            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
              <div className="flex items-center justify-between mb-5">
                <div>
                  <h2 className="text-lg font-bold text-slate-900">
                    Technology Stack
                  </h2>

                  <p className="text-sm text-slate-500 mt-1">
                    Technologies covered in this interview
                  </p>
                </div>

                <div className="w-9 h-9 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600">
                  ⚡
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {interview.techStack?.map((tech, index) => (
                  <span
                    key={`${tech}-${index}`}
                    className="px-3.5 py-2 rounded-lg bg-slate-50 border border-slate-200 text-sm font-medium text-slate-700"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Questions Status */}

            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 shrink-0 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600">
                  ✓
                </div>

                <div>
                  <h2 className="text-lg font-bold text-slate-900">
                    Interview Preparation
                  </h2>

                  <p className="text-sm text-slate-500 mt-1 leading-6">
                    {hasQuestions
                      ? `Your AI-generated interview is ready with ${interview.questions.length} questions. You can start the interview whenever you're ready.`
                      : "Interview questions have not been generated yet."}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* =======================================
              RIGHT AI STATUS CARD
          ======================================= */}

          <div>
            <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden sticky top-6">
              {/* Top Visual */}

              <div className="relative h-44 bg-gradient-to-br from-blue-600 via-blue-500 to-indigo-600 overflow-hidden">
                <div className="absolute -top-12 -right-12 w-40 h-40 rounded-full bg-white/10" />

                <div className="absolute -bottom-16 -left-10 w-44 h-44 rounded-full bg-white/10" />

                <div className="relative h-full flex flex-col items-center justify-center text-white">
                  <div className="w-16 h-16 rounded-2xl bg-white/15 border border-white/20 backdrop-blur flex items-center justify-center text-3xl mb-3">
                    ✦
                  </div>

                  <p className="text-sm font-medium text-blue-100">
                    AI Interview
                  </p>
                </div>
              </div>

              {/* Card Content */}

              <div className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <span className="w-2 h-2 rounded-full bg-green-500" />

                  <span className="text-xs font-semibold text-green-600 uppercase tracking-wide">
                    Ready to Start
                  </span>
                </div>

                <h2 className="text-xl font-bold text-slate-900">
                  Questions Ready
                </h2>

                <p className="text-sm text-slate-500 leading-6 mt-2">
                  {hasQuestions
                    ? `Your ${interview.questions.length} AI-generated questions are ready. Take your time and answer each question carefully.`
                    : "Questions are not available for this interview yet."}
                </p>

                {/* Question Count */}

                <div className="mt-5 p-4 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-500">
                      Total Questions
                    </span>

                    <span className="text-lg font-bold text-slate-900">
                      {interview.questions?.length || 0}
                    </span>
                  </div>
                </div>

                <div className="mt-4 p-4 rounded-xl bg-green-50 border border-green-100">
                  <div className="flex items-start gap-3">
                    <div className="text-green-600 text-lg">✓</div>

                    <div>
                      <p className="text-sm font-semibold text-green-800">
                        AI generation complete
                      </p>

                      <p className="text-xs text-green-700 mt-1 leading-5">
                        Your personalized questions are ready for the interview.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* =========================================
          FIXED BOTTOM ACTION BAR
      ========================================= */}

      <div className="fixed bottom-0 left-0 right-0 z-50 px-4 pb-4 pointer-events-none">
        <div className="max-w-7xl mx-auto">
          <div className="pointer-events-auto bg-white/95 backdrop-blur-xl border border-slate-200 rounded-2xl shadow-[0_-8px_30px_rgba(15,23,42,0.08)] px-4 sm:px-6 py-3.5">
            <div className="flex items-center justify-between gap-4">
              {/* Delete */}

              <button
                onClick={handleDeleteInterview}
                disabled={actionLoading}
                className="group flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-slate-500 hover:text-red-600 hover:bg-red-50 disabled:opacity-50 transition"
              >
                <span className="w-8 h-8 rounded-lg bg-slate-100 group-hover:bg-red-100 flex items-center justify-center transition">
                  🗑
                </span>

                <span className="hidden sm:inline">Delete Interview</span>
              </button>

              {/* Right Actions */}

              <div className="flex items-center gap-3">
                {/* Question Ready Indicator */}

                <div className="hidden md:flex items-center gap-2 px-3 py-2 rounded-xl bg-green-50 border border-green-100">
                  <span className="w-2 h-2 rounded-full bg-green-500" />

                  <span className="text-xs font-semibold text-green-700">
                    {hasQuestions
                      ? `${interview.questions.length} Questions Ready`
                      : "Questions Not Ready"}
                  </span>
                </div>

                {/* Start Interview */}

                <button
  onClick={handleStartInterview}
  disabled={
    actionLoading ||
    !hasQuestions ||
    isCompleted
  }
  className="group flex items-center gap-3 px-5 sm:px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white text-sm font-semibold shadow-lg shadow-blue-600/20 hover:shadow-blue-600/30 transition"
>
  <span>
    {actionLoading
      ? "Starting..."
      : isCompleted
        ? "Interview Completed"
        : interview.status === "in_progress"
          ? "Continue Interview"
          : "Start Interview"}
  </span>

  {!actionLoading && !isCompleted && (
    <span className="w-7 h-7 rounded-lg bg-white/15 flex items-center justify-center group-hover:translate-x-0.5 transition">
      →
    </span>
  )}
</button>

              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default InterviewDetails;
