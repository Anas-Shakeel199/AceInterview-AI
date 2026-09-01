import React, { useEffect, useRef, useState } from "react";

import { useNavigate, useParams } from "react-router-dom";

import interviewService from "../../services/interviewService.js";

function StartInterview() {
  const { id } = useParams();
  const navigate = useNavigate();

  // Prevent duplicate GET request in development/StrictMode
  const fetchCalled = useRef(false);

  const [interview, setInterview] = useState(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // =====================================================
  // Fetch Already Started Interview
  // =====================================================

  useEffect(() => {
    if (!id || fetchCalled.current) {
      return;
    }

    fetchCalled.current = true;

    const fetchInterview = async () => {
      try {
        setLoading(true);
        setError("");

        // IMPORTANT:
        // Yahan startInterview() nahi chalega.
        // InterviewDetails already interview start kar chuka hai.
        const response = await interviewService.getInterviewById(id);

        console.log("Interview Loaded:", response);

        const interviewData = response?.data;

        if (!interviewData) {
          throw new Error("Interview data was not returned.");
        }

        // -------------------------------------------------
        // Interview Status Check
        // -------------------------------------------------

        if (
          interviewData.status !== "in_progress" &&
          interviewData.status !== "completed"
        ) {
          setError("Interview has not been started yet.");

          return;
        }

        // -------------------------------------------------
        // Questions Check
        // -------------------------------------------------

        if (!interviewData.questions || interviewData.questions.length === 0) {
          setError("No interview questions available.");

          return;
        }

        setInterview(interviewData);

        // -------------------------------------------------
        // Existing Answers Load
        // -------------------------------------------------

        setAnswers(
          interviewData.questions.map((question) => ({
            answer: question.answer || "",
          })),
        );
      } catch (error) {
        console.error(
          "Load Interview Error:",
          error?.response?.data || error.message,
        );

        setError(error?.response?.data?.message || "Failed to load interview");
      } finally {
        setLoading(false);
      }
    };

    fetchInterview();
  }, [id]);

  // =====================================================
  // Answer Change
  // =====================================================

  const handleAnswerChange = (event) => {
    const value = event.target.value;

    setAnswers((prev) =>
      prev.map((item, index) =>
        index === currentQuestion
          ? {
              ...item,
              answer: value,
            }
          : item,
      ),
    );
  };

  // =====================================================
  // Next Question
  // =====================================================

  const handleNext = () => {
    if (currentQuestion < interview.questions.length - 1) {
      setCurrentQuestion((prev) => prev + 1);
    }
  };

  // =====================================================
  // Previous Question
  // =====================================================

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion((prev) => prev - 1);
    }
  };

  // =====================================================
  // Submit Interview
  // =====================================================

  const handleSubmit = async () => {
    try {
      setLoading(true);
      setError("");

      // -------------------------------------------------
      // Step 1: Submit Answers
      // -------------------------------------------------

      const submitResponse = await interviewService.submitInterview(
        id,
        answers,
      );

      console.log("Interview Submitted:", submitResponse);

      // -------------------------------------------------
      // Step 2: Evaluate Interview
      // -------------------------------------------------

      const evaluationResponse = await interviewService.evaluateInterview(id);

      console.log("Interview Evaluated:", evaluationResponse);

      // -------------------------------------------------
      // Step 3: Result Page
      // -------------------------------------------------

      navigate(`/interviews/${id}/result`);
    } catch (error) {
      console.error(
        "Submit/Evaluation Error:",
        error?.response?.data || error.message,
      );

      setError(
        error?.response?.data?.message ||
          "Failed to submit or evaluate interview",
      );
    } finally {
      setLoading(false);
    }
  };

  // =====================================================
  // Loading
  // =====================================================

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-10 h-10 border-4 border-slate-200 border-t-blue-600 rounded-full animate-spin mx-auto mb-4" />

          <p className="text-slate-500">Loading interview...</p>
        </div>
      </div>
    );
  }

  // =====================================================
  // Error
  // =====================================================

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center px-6">
        <div className="text-center">
          <h2 className="text-xl font-semibold text-slate-900">
            Unable to Start Interview
          </h2>

          <p className="text-red-500 mt-2">{error}</p>

          <button
            onClick={() => navigate(`/interviews/${id}`)}
            className="mt-5 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition"
          >
            Back to Interview
          </button>
        </div>
      </div>
    );
  }

  // =====================================================
  // No Interview
  // =====================================================

  if (!interview || !interview.questions?.length) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-slate-500">No interview questions available.</p>
      </div>
    );
  }

  // =====================================================
  // Current Question
  // =====================================================

  const question = interview.questions[currentQuestion];

  const isFirstQuestion = currentQuestion === 0;

  const isLastQuestion = currentQuestion === interview.questions.length - 1;

  // =====================================================
  // UI
  // =====================================================

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-4xl mx-auto px-5 py-8">
        {/* =========================================
            Header
        ========================================= */}

        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm mb-6">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm text-blue-600 font-semibold">
                AI Interview
              </p>

              <h1 className="text-2xl font-bold text-slate-900 mt-1">
                {interview.title}
              </h1>
            </div>

            <div className="px-3 py-2 rounded-lg bg-blue-50 text-blue-600 text-sm font-semibold">
              In Progress
            </div>
          </div>

          {/* Progress */}

          <div className="mt-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-slate-500">
                Question {currentQuestion + 1} of {interview.questions.length}
              </span>

              <span className="text-sm font-semibold text-slate-700">
                {Math.round(
                  ((currentQuestion + 1) / interview.questions.length) * 100,
                )}
                %
              </span>
            </div>

            <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-blue-600 rounded-full transition-all duration-300"
                style={{
                  width: `${
                    ((currentQuestion + 1) / interview.questions.length) * 100
                  }%`,
                }}
              />
            </div>
          </div>
        </div>

        {/* =========================================
            Question Card
        ========================================= */}

        <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6 md:p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600 font-bold">
              {currentQuestion + 1}
            </div>

            <div>
              <p className="text-xs uppercase tracking-wider text-slate-400 font-semibold">
                Interview Question
              </p>

              <p className="text-sm text-slate-500">
                Take your time and answer clearly.
              </p>
            </div>
          </div>

          <h2 className="text-xl md:text-2xl font-bold text-slate-900 leading-relaxed">
            {question.question}
          </h2>

          {/* Answer */}

          <div className="mt-8">
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Your Answer
            </label>

            <textarea
              value={answers[currentQuestion]?.answer || ""}
              onChange={handleAnswerChange}
              placeholder="Write your answer here..."
              rows={10}
              className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-4 text-slate-900 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition"
            />
          </div>

          {/* =========================================
              Navigation
          ========================================= */}

          <div className="flex items-center justify-between gap-4 mt-6 pt-6 border-t border-slate-100">
            <button
              onClick={handlePrevious}
              disabled={isFirstQuestion}
              className="px-5 py-2.5 rounded-xl border border-slate-200 text-slate-700 font-semibold hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition"
            >
              ← Previous
            </button>

            {!isLastQuestion ? (
              <button
                onClick={handleNext}
                className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold transition"
              >
                Next →
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                disabled={loading}
                className="px-6 py-2.5 rounded-xl bg-green-600 hover:bg-green-700 disabled:bg-slate-300 text-white font-semibold transition"
              >
                {loading ? "Submitting..." : "Submit Interview"}
              </button>
            )}
          </div>
        </div>

        {/* Error */}

        {error && (
          <div className="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
            {error}
          </div>
        )}
      </div>
    </div>
  );
}

export default StartInterview;
