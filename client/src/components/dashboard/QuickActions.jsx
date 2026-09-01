import {
  PlusCircle,
  History,
  PlayCircle,
  BarChart3,
  Lock,
} from "lucide-react";

import { useMemo } from "react";
import { useNavigate } from "react-router-dom";

import Card, {
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "../ui/Card";

const QuickActions = ({ interviews = [] }) => {
  const navigate = useNavigate();

  // ==========================================
  // Sort Interviews by Latest
  // ==========================================

  const sortedInterviews = useMemo(() => {
    return [...interviews].sort(
      (a, b) =>
        new Date(b.updatedAt || b.createdAt) -
        new Date(a.updatedAt || a.createdAt)
    );
  }, [interviews]);

  // ==========================================
  // Find Latest In Progress Interview
  // ==========================================

  const inProgressInterview = useMemo(() => {
    return sortedInterviews.find(
      (interview) =>
        interview.status === "in_progress"
    );
  }, [sortedInterviews]);

  // ==========================================
  // Find Latest Completed Interview
  // ==========================================

  const latestCompletedInterview = useMemo(() => {
    return sortedInterviews.find(
      (interview) =>
        interview.status === "completed"
    );
  }, [sortedInterviews]);

  // ==========================================
  // View History
  // ==========================================

  const handleViewHistory = () => {
    const historySection =
      document.getElementById("history");

    if (historySection) {
      historySection.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  // ==========================================
  // Actions
  // ==========================================

  const actions = [
    {
      title: "Create New Interview",
      description:
        "Start a new AI-powered mock interview",
      icon: PlusCircle,
      onClick: () =>
        navigate("/interviews/create"),
      disabled: false,
    },

    {
      title: "View Interview History",
      description:
        "Review your previous interviews",
      icon: History,
      onClick: handleViewHistory,
      disabled: false,
    },

    {
      title: "Continue Interview",
      description: inProgressInterview
        ? `Continue ${inProgressInterview.title}`
        : "No interview currently in progress",
      icon: PlayCircle,
      onClick: () => {
        if (!inProgressInterview) return;

        navigate(
          `/interviews/${inProgressInterview._id}/start`
        );
      },
      disabled: !inProgressInterview,
    },

    {
      title: "View Results",
      description: latestCompletedInterview
        ? `View ${latestCompletedInterview.title}`
        : "No completed interview yet",
      icon: BarChart3,
      onClick: () => {
        if (!latestCompletedInterview) return;

        navigate(
          `/interviews/${latestCompletedInterview._id}/result`
        );
      },
      disabled: !latestCompletedInterview,
    },
  ];

  // ==========================================
  // UI
  // ==========================================

  return (
    <Card>
      <CardHeader>
        <CardTitle>
          Quick Actions
        </CardTitle>

        <CardDescription>
          Quickly access your interview
          preparation tools.
        </CardDescription>
      </CardHeader>

      <CardContent>
        <div className="grid gap-3 sm:grid-cols-2">
          {actions.map((action) => {
            const Icon = action.icon;

            return (
              <button
                key={action.title}
                type="button"
                onClick={action.onClick}
                disabled={action.disabled}
                title={
                  action.disabled
                    ? action.description
                    : action.title
                }
                className={`
                  group flex min-h-[92px]
                  items-center gap-4
                  rounded-xl border
                  p-4 text-left
                  transition-all duration-200
                  ${
                    action.disabled
                      ? `
                        cursor-not-allowed
                        border-slate-100
                        bg-slate-50
                        opacity-60
                      `
                      : `
                        border-slate-200
                        bg-white
                        hover:-translate-y-0.5
                        hover:border-blue-200
                        hover:bg-blue-50/50
                        hover:shadow-sm
                      `
                  }
                `}
              >
                {/* Icon */}

                <div
                  className={`
                    flex h-10 w-10
                    shrink-0 items-center
                    justify-center
                    rounded-xl
                    transition-colors
                    ${
                      action.disabled
                        ? `
                          bg-slate-100
                          text-slate-400
                        `
                        : `
                          bg-blue-50
                          text-blue-600
                          group-hover:bg-blue-100
                        `
                    }
                  `}
                >
                  {action.disabled ? (
                    <Lock className="h-5 w-5" />
                  ) : (
                    <Icon className="h-5 w-5" />
                  )}
                </div>

                {/* Content */}

                <div className="min-w-0">
                  <p
                    className={`
                      truncate text-sm
                      font-semibold
                      ${
                        action.disabled
                          ? "text-slate-400"
                          : "text-slate-900"
                      }
                    `}
                  >
                    {action.title}
                  </p>

                  <p className="mt-1 line-clamp-2 text-xs leading-5 text-slate-500">
                    {action.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
};

export default QuickActions;