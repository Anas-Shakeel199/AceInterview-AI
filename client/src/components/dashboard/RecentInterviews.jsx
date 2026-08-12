import { Eye, History } from "lucide-react";
import { useNavigate } from "react-router-dom";

import Card, {
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "../ui/Card";

import Badge from "../ui/Badge";

const interviews = [
  {
    id: "1",
    title: "Frontend Developer Mock Interview",
    role: "Frontend Developer",
    type: "Technical",
    difficulty: "Medium",
    date: "Aug 08, 2026",
    status: "Completed",
    score: 88,
  },
  {
    id: "2",
    title: "React Developer Interview",
    role: "React Developer",
    type: "Technical",
    difficulty: "Hard",
    date: "Aug 06, 2026",
    status: "Completed",
    score: 92,
  },
  {
    id: "3",
    title: "JavaScript Interview Practice",
    role: "Frontend Developer",
    type: "Technical",
    difficulty: "Easy",
    date: "Aug 04, 2026",
    status: "In Progress",
    score: null,
  },
];

const RecentInterviews = () => {
  const navigate = useNavigate();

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
                  key={interview.id}
                  className="transition-colors hover:bg-slate-50"
                >
                  <td className="px-6 py-4">
                    <p className="max-w-[240px] truncate text-sm font-medium text-slate-900">
                      {interview.title}
                    </p>
                  </td>

                  <td className="px-6 py-4 text-sm text-slate-600">
                    {interview.role}
                  </td>

                  <td className="px-6 py-4 text-sm text-slate-600">
                    {interview.type}
                  </td>

                  <td className="px-6 py-4">
                    <span className="text-sm text-slate-600">
                      {interview.difficulty}
                    </span>
                  </td>

                  <td className="px-6 py-4 text-sm text-slate-600">
                    {interview.date}
                  </td>

                  <td className="px-6 py-4">
                    <Badge status={interview.status} />
                  </td>

                  <td className="px-6 py-4">
                    {interview.score !== null ? (
                      <span className="text-sm font-semibold text-slate-900">
                        {interview.score}%
                      </span>
                    ) : (
                      <span className="text-sm text-slate-400">
                        —
                      </span>
                    )}
                  </td>

                  <td className="px-6 py-4 text-right">
                    <button
                      type="button"
                      onClick={() =>
                        navigate(`/interviews/${interview.id}`)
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
      </CardContent>
    </Card>
  );
};

export default RecentInterviews;