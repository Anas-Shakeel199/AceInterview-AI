import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import interviewService from "../../services/interviewService.js";

function InterviewResult() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [interview, setInterview] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [openQuestion, setOpenQuestion] = useState(0);
  const [deleteLoading, setDeleteLoading] = useState(false);

  useEffect(() => {
    const fetchResult = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await interviewService.getInterviewById(id);

        console.log("Interview Result:", response);

        const interviewData = response?.data;

        if (!interviewData) {
          throw new Error("Interview result not found.");
        }

        setInterview(interviewData);
      } catch (error) {
        console.error(
          "Interview Result Error:",
          error?.response?.data || error.message,
        );

        setError(
          error?.response?.data?.message || "Failed to load interview result",
        );
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchResult();
    }
  }, [id]);

  // delete complete status interview
  const handleDeleteInterview = async () => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this interview? This action cannot be undone.",
    );

    if (!confirmed) return;

    try {
      setDeleteLoading(true);

      await interviewService.deleteInterview(id);

      navigate("/dashboard");
    } catch (error) {
      console.error(
        "Delete Interview Error:",
        error?.response?.data || error.message,
      );

      setError(error?.response?.data?.message || "Failed to delete interview");
    } finally {
      setDeleteLoading(false);
    }
  };

  // ==============================
  // Loading
  // ==============================

  if (loading) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center">
        <div className="w-10 h-10 border-4 border-blue-100 border-t-blue-600 rounded-full animate-spin" />
        <p className="mt-4 text-sm text-slate-500">
          Loading interview results...
        </p>
      </div>
    );
  }

  // ==============================
  // Error
  // ==============================

  if (error) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-6">
        <div className="w-14 h-14 rounded-full bg-red-50 flex items-center justify-center text-red-500 text-xl mb-4">
          !
        </div>

        <h2 className="text-xl font-semibold text-slate-800">
          Something went wrong
        </h2>

        <p className="mt-2 text-sm text-slate-500">{error}</p>

        <button
          onClick={() => navigate("/dashboard")}
          className="mt-6 px-5 py-2.5 rounded-lg bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 transition"
        >
          Go to Dashboard
        </button>
      </div>
    );
  }

  if (!interview) {
    return null;
  }

  const questions = interview.questions || [];

  const overallScore = Number(interview.overallScore || 0);

  const averageScore =
    questions.length > 0
      ? Math.round(
          questions.reduce(
            (total, question) => total + Number(question.score || 0),
            0,
          ) / questions.length,
        )
      : 0;

  const getScoreColor = (score) => {
    if (score >= 80) {
      return {
        text: "text-emerald-600",
        bg: "bg-emerald-50",
        border: "border-emerald-200",
      };
    }

    if (score >= 60) {
      return {
        text: "text-blue-600",
        bg: "bg-blue-50",
        border: "border-blue-200",
      };
    }

    if (score >= 40) {
      return {
        text: "text-amber-600",
        bg: "bg-amber-50",
        border: "border-amber-200",
      };
    }

    return {
      text: "text-red-600",
      bg: "bg-red-50",
      border: "border-red-200",
    };
  };

  const getScoreLabel = (score) => {
    if (score >= 80) return "Excellent";
    if (score >= 60) return "Good";
    if (score >= 40) return "Needs Improvement";
    return "Needs Work";
  };

  const scoreColors = getScoreColor(overallScore);

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);

      alert("Result link copied!");
    } catch (error) {
      console.error("Share Error:", error);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-6 sm:px-6 lg:px-8">
      {/* =========================================
          CONTAINER
      ========================================== */}

      <div className="max-w-7xl mx-auto">
        {/* =========================================
            BREADCRUMB
        ========================================== */}

        <div className="flex items-center gap-2 text-xs mb-3">
          <button
            onClick={() => navigate("/dashboard")}
            className="text-blue-600 hover:text-blue-700"
          >
            Dashboard
          </button>

          <span className="text-slate-400">›</span>

          <span className="text-slate-500">Interview Results</span>
        </div>

        {/* =========================================
            PAGE HEADER
        ========================================== */}

        <div className="mb-7">
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
            Interview Results
          </h1>

          <p className="mt-2 max-w-2xl text-sm text-slate-500 leading-6">
            Review your AI-generated interview evaluation, analyze your
            performance, and explore actionable feedback to improve your next
            session.
          </p>
        </div>

        {/* =========================================
            TOP SECTION
        ========================================== */}

        <div className="grid grid-cols-1 xl:grid-cols-[1.5fr_1fr] gap-5 mb-7">
          {/* =====================================
              RESULT CARD
          ====================================== */}

          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
            {/* Status */}

            <div className="flex items-center gap-3 mb-5">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-100 text-emerald-600 text-[10px] font-semibold">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                Completed
              </span>

              {interview.completedAt && (
                <span className="text-xs text-slate-400">
                  {new Date(interview.completedAt).toLocaleDateString()}
                </span>
              )}
            </div>

            <div className="border-t border-slate-100 pt-5">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
                {/* Interview Information */}

                <div>
                  <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                    {interview.jobRole || "Technical Interview"}
                  </h2>

                  <p className="mt-2 text-sm font-medium text-slate-600">
                    {interview.interviewType || "Technical Interview"}
                  </p>

                  <div className="flex flex-wrap gap-2 mt-3">
                    {interview.techStack?.map((tech, index) => (
                      <span
                        key={index}
                        className="px-2.5 py-1 rounded-md bg-slate-100 text-slate-600 text-xs"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <p className="mt-3 text-xs text-slate-400">
                    {interview.experienceLevel} • {interview.difficulty} •{" "}
                    {questions.length} Questions
                  </p>
                </div>

                {/* =================================
                    CIRCULAR SCORE
                ================================== */}

                <div className="relative shrink-0 w-32 h-32">
                  <div
                    className="w-32 h-32 rounded-full flex items-center justify-center"
                    style={{
                      background: `conic-gradient(
                        #2563eb ${overallScore * 3.6}deg,
                        #e2e8f0 ${overallScore * 3.6}deg
                      )`,
                    }}
                  >
                    <div className="w-24 h-24 rounded-full bg-white flex flex-col items-center justify-center">
                      <span className="text-3xl font-bold text-slate-900">
                        {overallScore}%
                      </span>

                      <span className="text-[9px] font-semibold text-slate-400 tracking-wide">
                        OVERALL SCORE
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Actions */}

              <div className="flex gap-2 mt-6">
                <button
                  onClick={() => window.print()}
                  className="px-4 py-2 rounded-lg border border-slate-200 bg-white text-xs font-medium text-slate-600 hover:bg-slate-50 transition"
                >
                  ↓ Export
                </button>

                <button
                  onClick={handleShare}
                  className="px-4 py-2 rounded-lg border border-slate-200 bg-white text-xs font-medium text-slate-600 hover:bg-slate-50 transition"
                >
                  ↗ Share
                </button>
              </div>
            </div>
          </div>

          {/* =====================================
              AI SUMMARY
          ====================================== */}

          <div className="bg-white border border-blue-100 rounded-2xl p-5 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
                ✦
              </div>

              <div>
                <h3 className="text-sm font-semibold text-slate-900">
                  AI Evaluation Summary
                </h3>

                <p className="text-[10px] text-slate-400 mt-0.5">
                  Generated from your interview answers
                </p>
              </div>
            </div>

            <p className="text-xs sm:text-sm leading-6 text-slate-600">
              {interview.overallFeedback ||
                "Your interview has been evaluated successfully. Review the question-wise feedback below to understand your strengths and areas for improvement."}
            </p>

            <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between">
              <div>
                <p className="text-[10px] text-slate-400">
                  Overall Performance
                </p>

                <p className={`mt-1 text-sm font-semibold ${scoreColors.text}`}>
                  {getScoreLabel(overallScore)}
                </p>
              </div>

              <span
                className={`px-3 py-1.5 rounded-lg text-sm font-bold ${scoreColors.bg} ${scoreColors.text}`}
              >
                {overallScore}%
              </span>
            </div>
          </div>
        </div>

        {/* =========================================
            PERFORMANCE METRICS
        ========================================== */}

        <section className="mb-7">
          <div className="mb-4">
            <h2 className="text-base font-semibold text-slate-900">
              Performance Metrics
            </h2>

            <p className="text-xs text-slate-400 mt-1">
              Based on your submitted interview responses
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3">
            {/* Overall */}

            <div className="bg-white border border-slate-200 rounded-xl p-4">
              <div className="flex justify-between items-start">
                <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center text-sm">
                  ◉
                </div>

                <span className="text-lg font-bold text-slate-900">
                  {overallScore}%
                </span>
              </div>

              <p className="mt-3 text-xs text-slate-500">Overall Score</p>

              <div className="mt-2 h-1 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-blue-600 rounded-full"
                  style={{
                    width: `${overallScore}%`,
                  }}
                />
              </div>
            </div>

            {/* Answer Quality */}

            <div className="bg-white border border-slate-200 rounded-xl p-4">
              <div className="flex justify-between items-start">
                <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center text-sm">
                  ◈
                </div>

                <span className="text-lg font-bold text-slate-900">
                  {averageScore}%
                </span>
              </div>

              <p className="mt-3 text-xs text-slate-500">Answer Quality</p>

              <div className="mt-2 h-1 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-indigo-600 rounded-full"
                  style={{
                    width: `${averageScore}%`,
                  }}
                />
              </div>
            </div>

            {/* Questions */}

            <div className="bg-white border border-slate-200 rounded-xl p-4">
              <div className="flex justify-between items-start">
                <div className="w-8 h-8 rounded-lg bg-violet-50 text-violet-600 flex items-center justify-center text-sm">
                  ?
                </div>

                <span className="text-lg font-bold text-slate-900">
                  {questions.length}
                </span>
              </div>

              <p className="mt-3 text-xs text-slate-500">Questions Completed</p>

              <p className="mt-2 text-[10px] text-emerald-600 font-medium">
                ✓ All questions answered
              </p>
            </div>

            {/* Experience */}

            <div className="bg-white border border-slate-200 rounded-xl p-4">
              <div className="flex justify-between items-start">
                <div className="w-8 h-8 rounded-lg bg-cyan-50 text-cyan-600 flex items-center justify-center text-sm">
                  ◉
                </div>

                <span className="text-sm font-bold text-slate-900">
                  {interview.experienceLevel}
                </span>
              </div>

              <p className="mt-3 text-xs text-slate-500">Experience Level</p>

              <p className="mt-2 text-[10px] text-slate-400">
                Interview difficulty: {interview.difficulty}
              </p>
            </div>
          </div>
        </section>

        {/* =========================================
            QUESTION + ADVICE
        ========================================== */}

        <div className="grid grid-cols-1 xl:grid-cols-[1.7fr_1fr] gap-5">
          {/* =====================================
              QUESTION REVIEW
          ====================================== */}

          <section>
            <div className="mb-4">
              <h2 className="text-base font-semibold text-slate-900">
                Question-wise Review
              </h2>

              <p className="text-xs text-slate-400 mt-1">
                Detailed AI feedback for every answer
              </p>
            </div>

            <div className="space-y-3">
              {questions.map((item, index) => {
                const isOpen = openQuestion === index;

                const questionScore = Number(item.score || 0);

                const colors = getScoreColor(questionScore);

                return (
                  <div
                    key={index}
                    className={`bg-white border rounded-xl overflow-hidden transition ${
                      isOpen ? "border-blue-200 shadow-sm" : "border-slate-200"
                    }`}
                  >
                    {/* Question Header */}

                    <button
                      onClick={() => setOpenQuestion(isOpen ? -1 : index)}
                      className="w-full flex items-center gap-3 p-4 text-left hover:bg-slate-50 transition"
                    >
                      <div className="w-7 h-7 shrink-0 rounded-full bg-slate-100 flex items-center justify-center text-[10px] font-semibold text-slate-500">
                        {index + 1}
                      </div>

                      <div className="flex-1 min-w-0">
                        <h3 className="text-xs sm:text-sm font-medium text-slate-700 leading-5">
                          {item.question}
                        </h3>

                        <span
                          className={`inline-flex mt-2 px-2 py-0.5 rounded text-[9px] font-semibold ${colors.bg} ${colors.text}`}
                        >
                          {getScoreLabel(questionScore)}
                        </span>
                      </div>

                      <div className="hidden sm:block text-xs font-semibold text-slate-500">
                        {questionScore}/100
                      </div>

                      <span className="text-slate-400 text-sm">
                        {isOpen ? "⌃" : "⌄"}
                      </span>
                    </button>

                    {/* Question Details */}

                    {isOpen && (
                      <div className="border-t border-slate-100 p-4 space-y-3">
                        {/* Answer */}

                        <div className="bg-slate-50 rounded-lg p-4">
                          <p className="text-[9px] font-bold tracking-wide text-slate-400">
                            YOUR ANSWER
                          </p>

                          <p className="mt-2 text-xs leading-6 text-slate-600 whitespace-pre-wrap">
                            {item.answer || "No answer provided."}
                          </p>
                        </div>

                        {/* AI Feedback */}

                        <div className="bg-blue-50 border border-blue-100 rounded-lg p-4">
                          <div className="flex gap-3">
                            <div className="w-7 h-7 shrink-0 rounded-lg bg-white text-blue-600 flex items-center justify-center text-xs">
                              ✦
                            </div>

                            <div>
                              <p className="text-xs font-semibold text-blue-700">
                                AI Feedback
                              </p>

                              <p className="mt-2 text-xs leading-6 text-slate-600">
                                {item.feedback ||
                                  "No specific feedback available for this question."}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>

          {/* =====================================
              ACTIONABLE ADVICE
          ====================================== */}

          <section>
            <div className="mb-4">
              <h2 className="text-base font-semibold text-slate-900">
                Actionable Advice
              </h2>

              <p className="text-xs text-slate-400 mt-1">
                Improve your next interview
              </p>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-4">
              {/* Advice 1 */}

              <div className="flex gap-3 pb-4 border-b border-slate-100">
                <div className="w-6 h-6 shrink-0 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center text-[10px]">
                  ✓
                </div>

                <div>
                  <h3 className="text-xs font-semibold text-slate-700">
                    Review Weak Answers
                  </h3>

                  <p className="mt-1.5 text-[11px] leading-5 text-slate-500">
                    Focus on questions where your score was below 60% and review
                    the AI feedback carefully.
                  </p>
                </div>
              </div>

              {/* Advice 2 */}

              <div className="flex gap-3 py-4 border-b border-slate-100">
                <div className="w-6 h-6 shrink-0 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center text-[10px]">
                  ✓
                </div>

                <div>
                  <h3 className="text-xs font-semibold text-slate-700">
                    Strengthen Technical Knowledge
                  </h3>

                  <p className="mt-1.5 text-[11px] leading-5 text-slate-500">
                    Practice the technologies and concepts covered in this
                    interview.
                  </p>
                </div>
              </div>

              {/* Advice 3 */}

              <div className="flex gap-3 py-4 border-b border-slate-100">
                <div className="w-6 h-6 shrink-0 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center text-[10px]">
                  ✓
                </div>

                <div>
                  <h3 className="text-xs font-semibold text-slate-700">
                    Give Structured Answers
                  </h3>

                  <p className="mt-1.5 text-[11px] leading-5 text-slate-500">
                    Explain your approach clearly before jumping directly into
                    the solution.
                  </p>
                </div>
              </div>

              {/* Advice 4 */}

              <div className="flex gap-3 pt-4">
                <div className="w-6 h-6 shrink-0 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center text-[10px]">
                  ✓
                </div>

                <div>
                  <h3 className="text-xs font-semibold text-slate-700">
                    Practice Again
                  </h3>

                  <p className="mt-1.5 text-[11px] leading-5 text-slate-500">
                    Take another interview with a new question set and compare
                    your score.
                  </p>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* =========================================
            FOOTER ACTIONS
        ========================================== */}

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-end gap-2 mt-8 pt-5 border-t border-slate-200">
          {/* Delete */}
          <button
            onClick={handleDeleteInterview}
            disabled={deleteLoading}
            className="px-4 py-2.5 rounded-lg border border-red-200 bg-red-50 text-xs font-medium text-red-600 hover:bg-red-100 disabled:opacity-50 disabled:cursor-not-allowed transition"
          >
            {deleteLoading ? "Deleting..." : "🗑 Delete Interview"}
          </button>

          {/* Dashboard */}
          <button
            onClick={() => navigate("/dashboard")}
            className="px-4 py-2.5 rounded-lg border border-slate-200 bg-white text-xs font-medium text-slate-600 hover:bg-slate-50 transition"
          >
            Go to Dashboard
          </button>

          {/* Create New */}
          <button
            onClick={() => navigate("/interviews/create")}
            className="px-4 py-2.5 rounded-lg border border-slate-200 bg-white text-xs font-medium text-slate-600 hover:bg-slate-50 transition"
          >
            Create New Interview
          </button>

          {/* Practice Again */}
          <button
            onClick={() => navigate("/interviews/create")}
            className="px-4 py-2.5 rounded-lg bg-blue-600 text-white text-xs font-medium hover:bg-blue-700 transition"
          >
            ✦ Practice Again
          </button>
        </div>
      </div>
    </div>
  );
}

export default InterviewResult;
