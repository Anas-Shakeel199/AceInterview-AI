import { Eye, History } from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import Card, {
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "../ui/Card";

import Badge from "../ui/Badge";
import interviewService from "../../services/interviewService";

const RecentInterviews = () => {
  const navigate = useNavigate();

  const [interviews, setInterviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchInterviews = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await interviewService.getAllInterviews();

      console.log("Dashboard Interviews Response:", response);

      setInterviews(response.data || []);
    } catch (error) {
      console.error("Fetch Interviews Error:", error);

      setError(
        error?.response?.data?.message ||
          "Failed to load interviews."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInterviews();
  }, []);

  const formatDate = (date) => {
    if (!date) return "—";

    return new Date(date).toLocaleDateString("en-US", {
      month: "short",
      day: "2-digit",
      year: "numeric",
    });
  };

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

  return (
    <Card>
      <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <CardTitle>Recent Interviews</CardTitle>

          <CardDescription>
            Review your latest interview attempts and results.
          </CardDescription>
        </div>

        <button
          type="button"
          onClick={() => navigate("/#history")}
          className="inline-flex items-center gap-2 text-sm font-medium text-blue-600 transition-colors hover:text-blue-700"
        >
          <History className="h-4 w-4" />
          View History
        </button>
      </CardHeader>

      <CardContent className="p-0">
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <div className="h-6 w-6 animate-spin rounded-full border-2 border-slate-300 border-t-blue-600" />
          </div>
        ) : error ? (
          <div className="px-6 py-10 text-center text-sm text-red-500">
            {error}
          </div>
        ) : interviews.length === 0 ? (
          <div className="px-6 py-10 text-center">
            <p className="text-sm font-medium text-slate-700">
              No interviews yet
            </p>

            <p className="mt-1 text-xs text-slate-500">
              Create your first AI-powered interview to get started.
            </p>

            <button
              type="button"
              onClick={() => navigate("/interviews/create")}
              className="mt-4 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
            >
              Create Interview
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px]">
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

              <tbody className="divide-y divide-slate-100">
                {interviews.map((interview) => (
                  <tr
                    key={interview._id}
                    className="transition-colors hover:bg-slate-50"
                  >
                    {/* Interview */}
                    <td className="px-6 py-4">
                      <p className="max-w-[240px] truncate text-sm font-medium text-slate-900">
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
                      <Badge status={formatStatus(interview.status)} />
                    </td>

                    {/* Score */}
                    <td className="px-6 py-4">
                      {interview.overallScore !== null &&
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
                          navigate(`/interviews/${interview._id}`)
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