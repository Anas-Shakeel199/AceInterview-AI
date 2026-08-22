import { BarChart3, CheckCircle2, Target, TrendingUp } from "lucide-react";

import PageContainer from "../../components/layout/PageContainer";

import HeroSection from "../../components/dashboard/HeroSection";
import StatsCard from "../../components/dashboard/StatsCard";
import PerformanceOverview from "../../components/dashboard/PerformanceOverview";
import QuickActions from "../../components/dashboard/QuickActions";
import RecentInterviews from "../../components/dashboard/RecentInterviews";

const Dashboard = () => {
  return (
    <PageContainer>
      {/* Welcome */}
      <section className="mt-10">
        <h2 className="text-5xl font-semibold text-slate-900">Welcome back,</h2>

        <p className="mt-1 text-lg text-slate-500">
          Continue your interview preparation and improve your technical skills with AI feedback.
        </p>
      </section>

      {/* Hero */}
      <section className="mt-15">
        <HeroSection />
      </section>

      <section className="mt-6">
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatsCard
            title="Total Interviews"
            value="12"
            description="All interviews"
            trend="+12%"
            icon={BarChart3}
          />

          <StatsCard
            title="Completed Interviews"
            value="8"
            description="Successfully completed"
            icon={CheckCircle2}
          />

          <StatsCard
            title="Average Score"
            value="85%"
            description="Across all interviews"
            trend="+5%"
            icon={Target}
          />

          <StatsCard
            title="Improvement Rate"
            value="+15%"
            description="Compared to previous"
            trend="+15%"
            icon={TrendingUp}
          />
        </div>
      </section>

      {/* Performance + Quick Actions */}
      <section className="mt-6 grid gap-6 lg:grid-cols-2">
        <PerformanceOverview />

        <QuickActions />
      </section>

      {/* Recent Interviews */}
      <section id="history" className="mt-6">
        <RecentInterviews />
      </section>
    </PageContainer>
  );
};

export default Dashboard;
