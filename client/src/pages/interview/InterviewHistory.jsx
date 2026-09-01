import {
  Search,
  SlidersHorizontal,
  Eye,
  PlayCircle,
  BarChart3,
  Plus,
  FileText,
  RefreshCw,
} from "lucide-react";

import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import PageContainer from "../../components/layout/PageContainer";
import Card from "../../components/ui/Card";
import Badge from "../../components/ui/Badge";

import interviewService from "../../services/interviewService";

const InterviewHistory = () => {
  const navigate = useNavigate();

  // ==========================================
  // States
  // ==========================================

  const [interviews, setInterviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  // ==========================================
  // Fetch Interviews
  // ==========================================

  const fetchInterviews = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await interviewService.getAllInterviews();

      console.log("Interview History Response:", response);

      setInterviews(response?.data || []);
    } catch (error) {
      console.error("Interview History Error:", error);

      setError(
        error?.response?.data?.message || "Failed to load interview history.",
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInterviews();
  }, []);

  // ==========================================
  // Filter Interviews
  // ==========================================

  const filteredInterviews = useMemo(() => {
    return interviews
      .filter((interview) => {
        if (statusFilter === "all") {
          return true;
        }

        return interview.status === statusFilter;
      })
      .filter((interview) => {
        const searchValue = search.toLowerCase().trim();

        if (!searchValue) {
          return true;
        }

        return (
          interview.title?.toLowerCase().includes(searchValue) ||
          interview.jobRole?.toLowerCase().includes(searchValue) ||
          interview.interviewType?.toLowerCase().includes(searchValue)
        );
      })
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }, [interviews, search, statusFilter]);

  // ==========================================
  // Format Date
  // ==========================================

  const formatDate = (date) => {
    if (!date) return "—";

    return new Date(date).toLocaleDateString("en-US", {
      month: "short",
      day: "2-digit",
      year: "numeric",
    });
  };

  // ==========================================
  // Format Status
  // ==========================================

  const formatStatus = (status) => {
    if (!status) {
      return "Pending";
    }

    if (status === "generated") {
      return "Ready";
    }

    if (status === "in_progress") {
      return "In Progress";
    }

    if (status === "completed") {
      return "Completed";
    }

    return status;
  };

  // ==========================================
  // Interview Action
  // ==========================================

  const handleInterviewAction = (interview) => {
    if (interview.status === "in_progress") {
      navigate(`/interviews/${interview._id}/start`);

      return;
    }

    if (interview.status === "completed") {
      navigate(`/interviews/${interview._id}/result`);

      return;
    }

    navigate(`/interviews/${interview._id}`);
  };

  // ==========================================
  // Get Action Details
  // ==========================================

  const getActionDetails = (interview) => {
    if (interview.status === "in_progress") {
      return {
        label: "Continue",
        icon: PlayCircle,
      };
    }

    if (interview.status === "completed") {
      return {
        label: "View Results",
        icon: BarChart3,
      };
    }

    return {
      label: "View",
      icon: Eye,
    };
  };

  // ==========================================
  // Loading
  // ==========================================

  if (loading) {
    return (
      <PageContainer>
        <div className="flex min-h-[70vh] items-center justify-center">
          <div className="flex flex-col items-center gap-4">
            <div className="h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-blue-600" />

            <p className="text-sm text-slate-500">
              Loading interview history...
            </p>
          </div>
        </div>
      </PageContainer>
    );
  }

  // ==========================================
  // Error
  // ==========================================

  if (error) {
    return (
      <PageContainer>
        <div className="flex min-h-[70vh] items-center justify-center">
          <div className="max-w-md text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-red-50">
              <FileText className="h-7 w-7 text-red-500" />
            </div>

            <h2 className="mt-5 text-xl font-semibold text-slate-900">
              Unable to load history
            </h2>

            <p className="mt-2 text-sm text-slate-500">{error}</p>

            <button
              type="button"
              onClick={fetchInterviews}
              className="mt-6 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              <RefreshCw className="h-4 w-4" />
              Try Again
            </button>
          </div>
        </div>
      </PageContainer>
    );
  }

  // ==========================================
  // Page
  // ==========================================

  return (
    <PageContainer>
      {/* ======================================
          Header
      ====================================== */}

      <section className="mt-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="flex items-center gap-2 text-blue-600">
            <FileText className="h-5 w-5" />

            <span className="text-sm font-semibold">Your Progress</span>
          </div>

          <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Interview History
          </h1>

          <p className="mt-2 text-sm text-slate-500 sm:text-base">
            Review, continue, and track all your AI mock interviews.
          </p>
        </div>

        <button
          type="button"
          onClick={() => navigate("/interviews/create")}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-5 py-3 text-sm font-semibold text-white shadow-md shadow-blue-200 transition hover:from-blue-700 hover:to-cyan-600"
        >
          <Plus className="h-4 w-4" />
          Create Interview
        </button>
      </section>

      {/* ======================================
          Filters
      ====================================== */}

      <section className="mt-8">
        <Card>
          <div className="flex flex-col gap-4 p-5 lg:flex-row lg:items-center lg:justify-between">
            {/* Search */}

            <div className="relative w-full lg:max-w-md">
              <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

              <input
                type="text"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search interviews..."
                className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 pl-10 pr-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-400 focus:bg-white focus:ring-4 focus:ring-blue-50"
              />
            </div>

            {/* Status Filters */}

            <div className="flex flex-wrap items-center gap-2">
              <div className="mr-1 flex items-center gap-2 text-sm font-medium text-slate-500">
                <SlidersHorizontal className="h-4 w-4" />
                Filter:
              </div>

              <button
                type="button"
                onClick={() => setStatusFilter("all")}
                className={`rounded-lg px-3 py-2 text-xs font-semibold transition ${
                  statusFilter === "all"
                    ? "bg-blue-600 text-white shadow-sm"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                All
              </button>

              <button
                type="button"
                onClick={() => setStatusFilter("generated")}
                className={`rounded-lg px-3 py-2 text-xs font-semibold transition ${
                  statusFilter === "generated"
                    ? "bg-blue-600 text-white shadow-sm"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                Ready
              </button>

              <button
                type="button"
                onClick={() => setStatusFilter("in_progress")}
                className={`rounded-lg px-3 py-2 text-xs font-semibold transition ${
                  statusFilter === "in_progress"
                    ? "bg-blue-600 text-white shadow-sm"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                In Progress
              </button>

              <button
                type="button"
                onClick={() => setStatusFilter("completed")}
                className={`rounded-lg px-3 py-2 text-xs font-semibold transition ${
                  statusFilter === "completed"
                    ? "bg-blue-600 text-white shadow-sm"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                Completed
              </button>
            </div>
          </div>
        </Card>
      </section>

      {/* ======================================
          Results Count
      ====================================== */}

      <section className="mt-6">
        <p className="text-sm text-slate-500">
          Showing{" "}
          <span className="font-semibold text-slate-900">
            {filteredInterviews.length}
          </span>{" "}
          interview
          {filteredInterviews.length !== 1 ? "s" : ""}
        </p>
      </section>

      {/* ======================================
          Empty State
      ====================================== */}

      {filteredInterviews.length === 0 ? (
        <Card className="mt-4">
          <div className="flex min-h-[380px] flex-col items-center justify-center px-6 text-center">
            <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-blue-50">
              <FileText className="h-9 w-9 text-blue-600" />
            </div>

            <h2 className="mt-6 text-2xl font-bold text-slate-900">
              {interviews.length === 0
                ? "No interviews yet"
                : "No interviews found"}
            </h2>

            <p className="mt-2 max-w-md text-sm leading-6 text-slate-500">
              {interviews.length === 0
                ? "Create your first AI-powered interview and start practicing today."
                : "Try changing your search or filter to find the interviews you're looking for."}
            </p>

            {interviews.length === 0 ? (
              <button
                type="button"
                onClick={() => navigate("/interviews/create")}
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
              >
                <Plus className="h-4 w-4" />
                Create Interview
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setSearch("");
                  setStatusFilter("all");
                }}
                className="mt-6 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
              >
                Clear Filters
              </button>
            )}
          </div>
        </Card>
      ) : (
        /* ======================================
            Interview List
        ====================================== */

        <section className="mt-4">
          <div className="grid gap-4">
            {filteredInterviews.map((interview) => {
              const action = getActionDetails(interview);

              const ActionIcon = action.icon;

              return (
                <Card
                  key={interview._id}
                  className="transition-all duration-200 hover:border-blue-100 hover:shadow-md"
                >
                  <div className="flex flex-col gap-5 p-5 lg:flex-row lg:items-center lg:justify-between">
                    {/* Interview Info */}

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-3">
                        <h2 className="truncate text-base font-semibold text-slate-900 sm:text-lg">
                          {interview.title}
                        </h2>

                        <Badge status={formatStatus(interview.status)} />
                      </div>

                      <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-500">
                        <span>
                          <strong className="font-medium text-slate-700">
                            Role:
                          </strong>{" "}
                          {interview.jobRole || "—"}
                        </span>

                        <span>
                          <strong className="font-medium text-slate-700">
                            Type:
                          </strong>{" "}
                          {interview.interviewType || "—"}
                        </span>

                        <span>
                          <strong className="font-medium text-slate-700">
                            Difficulty:
                          </strong>{" "}
                          {interview.difficulty || "—"}
                        </span>

                        <span>
                          <strong className="font-medium text-slate-700">
                            Created:
                          </strong>{" "}
                          {formatDate(interview.createdAt)}
                        </span>
                      </div>
                    </div>

                    {/* Score */}

                    <div className="flex items-center gap-5 lg:border-l lg:border-slate-100 lg:pl-6">
                      <div className="min-w-[70px] text-left lg:text-center">
                        <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                          Score
                        </p>

                        <p className="mt-1 text-xl font-bold text-slate-900">
                          {interview.status === "completed" &&
                          interview.overallScore !== null &&
                          interview.overallScore !== undefined
                            ? `${interview.overallScore}%`
                            : "—"}
                        </p>
                      </div>

                      {/* Action */}

                      <button
                        type="button"
                        onClick={() => handleInterviewAction(interview)}
                        className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
                      >
                        <ActionIcon className="h-4 w-4" />

                        {action.label}
                      </button>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </section>
      )}
    </PageContainer>
  );
};

export default InterviewHistory;
