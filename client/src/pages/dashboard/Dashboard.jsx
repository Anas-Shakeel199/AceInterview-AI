import {
  BarChart3,
  CheckCircle2,
  Target,
  TrendingUp,
  Plus,
  Sparkles,
} from "lucide-react";

import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import PageContainer from "../../components/layout/PageContainer";

import HeroSection from "../../components/dashboard/HeroSection";
import StatsCard from "../../components/dashboard/StatsCard";
import PerformanceOverview from "../../components/dashboard/PerformanceOverview";
import QuickActions from "../../components/dashboard/QuickActions";
import RecentInterviews from "../../components/dashboard/RecentInterviews";

import interviewService from "../../services/interviewService";

const Dashboard = () => {
  const navigate = useNavigate();

  const [interviews, setInterviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // ==========================================
  // Fetch Interviews
  // ==========================================

  const fetchInterviews = async () => {
    try {
      setLoading(true);
      setError("");

      const response =
        await interviewService.getAllInterviews();

      console.log(
        "Dashboard Interviews:",
        response
      );

      setInterviews(response?.data || []);
    } catch (error) {
      console.error(
        "Dashboard Interviews Error:",
        error
      );

      setError(
        error?.response?.data?.message ||
          "Failed to load dashboard."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInterviews();
  }, []);

  // ==========================================
  // Dashboard Statistics
  // ==========================================

  const stats = useMemo(() => {
    // ------------------------------------------
    // Total Interviews
    // ------------------------------------------

    const totalInterviews =
      interviews.length;

    // ------------------------------------------
    // Completed Interviews
    // ------------------------------------------

    const completedInterviews =
      interviews
        .filter(
          (interview) =>
            interview.status === "completed" &&
            interview.overallScore !== null &&
            interview.overallScore !== undefined
        )
        .sort(
          (a, b) =>
            new Date(
              b.completedAt || b.updatedAt
            ) -
            new Date(
              a.completedAt || a.updatedAt
            )
        );

    const completedCount =
      completedInterviews.length;

    // ------------------------------------------
    // Average Score
    // ------------------------------------------

    const averageScore =
      completedInterviews.length > 0
        ? Math.round(
            completedInterviews.reduce(
              (total, interview) =>
                total +
                Number(
                  interview.overallScore || 0
                ),
              0
            ) / completedInterviews.length
          )
        : null;

    // ------------------------------------------
    // Improvement Rate
    // ------------------------------------------

    let improvementRate = null;

    if (completedInterviews.length >= 2) {
      const latestInterview =
        completedInterviews[0];

      const previousInterview =
        completedInterviews[1];

      const latestScore =
        Number(
          latestInterview.overallScore
        );

      const previousScore =
        Number(
          previousInterview.overallScore
        );

      improvementRate =
        latestScore - previousScore;
    }

    return {
      totalInterviews,
      completedCount,
      averageScore,
      improvementRate,
    };
  }, [interviews]);

  // ==========================================
  // Improvement Description
  // ==========================================

  const getImprovementDescription = () => {
    if (stats.improvementRate === null) {
      return "Complete at least 2 interviews";
    }

    if (stats.improvementRate > 0) {
      return "Better than previous interview";
    }

    if (stats.improvementRate < 0) {
      return "Compared to previous interview";
    }

    return "Same as previous interview";
  };

  // ==========================================
  // Improvement Value
  // ==========================================

  const getImprovementValue = () => {
    if (stats.improvementRate === null) {
      return "—";
    }

    return `${
      stats.improvementRate > 0
        ? "+"
        : ""
    }${stats.improvementRate}%`;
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
              Loading your dashboard...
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
          <div className="text-center">
            <p className="text-sm font-medium text-red-500">
              {error}
            </p>

            <button
              type="button"
              onClick={fetchInterviews}
              className="mt-4 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700"
            >
              Try Again
            </button>
          </div>
        </div>
      </PageContainer>
    );
  }

  // ==========================================
  // NEW USER / NO INTERVIEWS
  // ==========================================

  if (interviews.length === 0) {
    return (
      <PageContainer>
        <div className="flex min-h-[calc(100vh-120px)] items-center justify-center">
          <div className="flex max-w-md flex-col items-center text-center">

            {/* Illustration */}

            <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-blue-50">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-linear-to-br from-blue-600 to-cyan-400 shadow-lg shadow-blue-200">
                <Sparkles className="h-7 w-7 text-white" />
              </div>
            </div>

            {/* Heading */}

            <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              No interviews yet
            </h1>

            {/* Description */}

            <p className="mt-3 max-w-sm text-sm leading-6 text-slate-500 sm:text-base">
              Create your first AI-powered interview
              and start improving your interview
              skills today.
            </p>

            {/* Create Interview */}

            <button
              type="button"
              onClick={() =>
                navigate("/interviews/create")
              }
              className="mt-7 inline-flex items-center gap-2 rounded-lg bg-linear-to-r from-blue-600 to-cyan-400 px-6 py-3 text-sm font-semibold text-white shadow-md shadow-blue-200 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg"
            >
              <Plus className="h-4 w-4" />

              Create Interview
            </button>
          </div>
        </div>
      </PageContainer>
    );
  }

  // ==========================================
  // NORMAL DASHBOARD
  // ==========================================

  return (
    <PageContainer>

      {/* Welcome */}

      <section className="mt-10">
        <h2 className="text-4xl font-semibold text-slate-900 sm:text-5xl">
          Welcome back,
        </h2>

        <p className="mt-2 text-base text-slate-500 sm:text-lg">
          Continue your interview preparation and
          improve your technical skills with AI
          feedback.
        </p>
      </section>

      {/* Hero */}

      <section className="mt-10">
        <HeroSection />
      </section>

      {/* Stats */}

      <section className="mt-6">
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">

          {/* Total Interviews */}

          <StatsCard
            title="Total Interviews"
            value={stats.totalInterviews}
            description="All interviews"
            icon={BarChart3}
          />

          {/* Completed Interviews */}

          <StatsCard
            title="Completed Interviews"
            value={stats.completedCount}
            description="Successfully completed"
            icon={CheckCircle2}
          />

          {/* Average Score */}

          <StatsCard
            title="Average Score"
            value={
              stats.averageScore !== null
                ? `${stats.averageScore}%`
                : "—"
            }
            description="Across completed interviews"
            icon={Target}
          />

          {/* Improvement Rate */}

          <StatsCard
            title="Improvement Rate"
            value={getImprovementValue()}
            description={getImprovementDescription()}
            trend={
              stats.improvementRate !== null
                ? `${
                    stats.improvementRate > 0
                      ? "+"
                      : ""
                  }${stats.improvementRate}%`
                : undefined
            }
            icon={TrendingUp}
          />
        </div>
      </section>

      {/* Performance + Quick Actions */}

      <section className="mt-6 grid gap-6 lg:grid-cols-2">
        <PerformanceOverview
          interviews={interviews}
        />

        <QuickActions
          interviews={interviews}
        />
      </section>

      {/* Recent Interviews */}

      <section
        id="history"
        className="mt-6"
      >
        <RecentInterviews
          interviews={interviews}
        />
      </section>

    </PageContainer>
  );
};

export default Dashboard;