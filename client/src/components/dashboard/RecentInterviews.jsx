import {
  Eye,
  History,
  Plus,
  Sparkles,
} from "lucide-react";

import { useNavigate } from "react-router-dom";

import Card, {
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "../ui/Card";

import Badge from "../ui/Badge";

const RecentInterviews = ({ interviews = [] }) => {
  const navigate = useNavigate();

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
    if (!status) return "Pending";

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
  // Sort + Recent Interviews
  // ==========================================

  const recentInterviews = [...interviews]
    .sort(
      (a, b) =>
        new Date(b.createdAt) - new Date(a.createdAt)
    )
    .slice(0, 5);

  // ==========================================
  // Handle Interview Action
  // ==========================================

  const handleViewInterview = (interview) => {
    if (interview.status === "completed") {
      navigate(`/interviews/${interview._id}/result`);
      return;
    }

    if (interview.status === "in_progress") {
      navigate(`/interviews/${interview._id}/start`);
      return;
    }

    navigate(`/interviews/${interview._id}`);
  };

  return (
    <Card className="overflow-hidden">

      {/* ==========================================
          Header
      ========================================== */}

      <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">

        <div>
          <CardTitle>Recent Interviews</CardTitle>

          <CardDescription>
            Review your latest interview attempts and results.
          </CardDescription>
        </div>

        <button
          type="button"
          onClick={() => navigate("/interviews/history")}
          className="inline-flex items-center gap-2 text-sm font-medium text-blue-600 transition-colors hover:text-blue-700"
        >
          <History className="h-4 w-4" />

          View History
        </button>

      </CardHeader>


      {/* ==========================================
          Content
      ========================================== */}

      <CardContent className="p-0">

        {/* ========================================
            EMPTY STATE
        ======================================== */}

        {recentInterviews.length === 0 ? (

          <div className="relative flex min-h-[430px] items-center justify-center overflow-hidden px-6 py-12">

            {/* Background Decoration */}

            <div className="pointer-events-none absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-50/70 blur-3xl" />

            <div className="pointer-events-none absolute right-10 top-10 h-24 w-24 rounded-full bg-cyan-50 blur-2xl" />

            <div className="pointer-events-none absolute bottom-5 left-10 h-20 w-20 rounded-full bg-blue-50 blur-2xl" />


            {/* Content */}

            <div className="relative z-10 flex max-w-lg flex-col items-center text-center">

              {/* Icon */}

              <div className="relative mb-7">

                <div className="absolute inset-0 rounded-3xl bg-blue-100 blur-xl" />

                <div className="relative flex h-24 w-24 items-center justify-center rounded-3xl border border-blue-100 bg-white shadow-lg shadow-blue-100/50">

                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-500 shadow-md">

                    <Sparkles className="h-7 w-7 text-white" />

                  </div>


                  {/* Floating Plus */}

                  <div className="absolute -right-2 -top-2 flex h-7 w-7 items-center justify-center rounded-full border-4 border-white bg-blue-600 shadow-sm">

                    <Plus className="h-3.5 w-3.5 text-white" />

                  </div>

                </div>

              </div>


              {/* Heading */}

              <h3 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                No interviews yet
              </h3>


              {/* Description */}

              <p className="mt-3 max-w-md text-sm leading-6 text-slate-500 sm:text-base">

                Create your first AI-powered mock interview and
                start improving your technical and communication
                skills today.

              </p>


              {/* Button */}

              <button
                type="button"
                onClick={() =>
                  navigate("/interviews/create")
                }
                className="mt-7 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/20 transition-all duration-200 hover:-translate-y-0.5 hover:from-blue-700 hover:to-cyan-600 hover:shadow-xl hover:shadow-blue-500/25 active:translate-y-0"
              >

                <Plus className="h-4 w-4" />

                Create Interview

              </button>


              <p className="mt-4 text-xs text-slate-400">
                Generate questions • Practice • Get AI feedback
              </p>

            </div>

          </div>

        ) : (

          /* ========================================
              INTERVIEW TABLE
          ======================================== */

          <div className="overflow-x-auto">

            <table className="w-full min-w-[900px]">

              {/* Table Header */}

              <thead>

                <tr className="border-y border-slate-100 bg-slate-50">

                  <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Interview
                  </th>

                  <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Role
                  </th>

                  <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Type
                  </th>

                  <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Difficulty
                  </th>

                  <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Date
                  </th>

                  <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Status
                  </th>

                  <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Score
                  </th>

                  <th className="px-6 py-3 text-right text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Action
                  </th>

                </tr>

              </thead>


              {/* Table Body */}

              <tbody className="divide-y divide-slate-100">

                {recentInterviews.map((interview) => (

                  <tr
                    key={interview._id}
                    className="transition-colors hover:bg-slate-50"
                  >

                    {/* Interview */}

                    <td className="px-6 py-4">

                      <p className="max-w-60 truncate text-sm font-medium text-slate-900">
                        {interview.title}
                      </p>

                    </td>


                    {/* Role */}

                    <td className="px-6 py-4 text-sm text-slate-600">
                      {interview.jobRole || "—"}
                    </td>


                    {/* Type */}

                    <td className="px-6 py-4 text-sm text-slate-600">
                      {interview.interviewType || "—"}
                    </td>


                    {/* Difficulty */}

                    <td className="px-6 py-4">

                      <span className="text-sm text-slate-600">
                        {interview.difficulty || "—"}
                      </span>

                    </td>


                    {/* Date */}

                    <td className="px-6 py-4 text-sm text-slate-600">
                      {formatDate(interview.createdAt)}
                    </td>


                    {/* Status */}

                    <td className="px-6 py-4">

                      <Badge
                        status={formatStatus(interview.status)}
                      />

                    </td>


                    {/* Score */}

                    <td className="px-6 py-4">

                      {interview.status === "completed" &&
                      interview.overallScore !== null &&
                      interview.overallScore !== undefined ? (

                        <span className="text-sm font-semibold text-slate-900">
                          {interview.overallScore}%
                        </span>

                      ) : (

                        <span className="text-sm text-slate-400">
                          —
                        </span>

                      )}

                    </td>


                    {/* Action */}

                    <td className="px-6 py-4 text-right">

                      <button
                        type="button"
                        onClick={() =>
                          handleViewInterview(interview)
                        }
                        className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-blue-50 hover:text-blue-600"
                        aria-label={`View ${interview.title}`}
                      >

                        <Eye className="h-4 w-4" />

                      </button>

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        )}

      </CardContent>

    </Card>
  );
};

export default RecentInterviews;