import {
  Target,
  CheckCircle2,
  Trophy,
  BarChart3,
} from "lucide-react";

import PageContainer from "../../components/layout/PageContainer";

import StatsCard from "../../components/dashboard/StatsCard";
import PerformanceOverview from "../../components/dashboard/PerformanceOverview";
import QuickActions from "../../components/dashboard/QuickActions";
import RecentInterviews from "../../components/dashboard/RecentInterviews";

const Dashboard = () => {
  return (
    <PageContainer>
      {/* Welcome */}
      <section>
        <h2 className="text-2xl font-semibold text-slate-900">
          Welcome back
        </h2>

        <p className="mt-1 text-sm text-slate-500">
          Track your interview preparation and performance.
        </p>
      </section>

      {/* Stats */}
      <section className="mt-8">
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatsCard
            title="Average Score"
            value="85%"
            description="Overall performance"
            trend="+5%"
            icon={Target}
          />

          <StatsCard
            title="Completed Interviews"
            value="12"
            description="Total completed"
            icon={CheckCircle2}
          />

          <StatsCard
            title="Best Score"
            value="94%"
            description="Highest score"
            trend="+8%"
            icon={Trophy}
          />

          <StatsCard
            title="Total Attempts"
            value="18"
            description="All attempts"
            icon={BarChart3}
          />
        </div>
      </section>

      {/* Performance + Quick Actions */}
      <section className="mt-6 grid gap-6 lg:grid-cols-2">
        <PerformanceOverview />

        <QuickActions />
      </section>

      {/* Recent Interviews */}
      <section
        id="history"
        className="mt-6"
      >
        <RecentInterviews />
      </section>
    </PageContainer>
  );
};

export default Dashboard;