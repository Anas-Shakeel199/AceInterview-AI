import {
  Code2,
  MessageSquare,
  ShieldCheck,
  BarChart3,
} from "lucide-react";

import Card, {
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "../ui/Card";


// ==========================================
// Progress Bar Color
// ==========================================

const getProgressColor = (value) => {
  if (value < 50) {
    return "bg-red-400";
  }

  if (value < 70) {
    return "bg-orange-500";
  }

  if (value < 85) {
    return "bg-cyan-500";
  }

  return "bg-gradient-to-r from-blue-600 to-cyan-400";
};


// ==========================================
// Get Average
// ==========================================

const getAverage = (values = []) => {
  const validValues = values.filter(
    (value) =>
      value !== null &&
      value !== undefined &&
      !Number.isNaN(Number(value))
  );

  if (validValues.length === 0) {
    return 0;
  }

  const total = validValues.reduce(
    (sum, value) => sum + Number(value),
    0
  );

  return Math.round(total / validValues.length);
};


// ==========================================
// Performance Overview
// ==========================================

const PerformanceOverview = ({ interviews = [] }) => {

  // ==========================================
  // Completed Interviews Only
  // ==========================================

  const completedInterviews = interviews.filter(
    (interview) =>
      interview.status === "completed"
  );


  // ==========================================
  // Technical Skills
  //
  // Calculate from all question scores
  // ==========================================

  const allQuestionScores =
    completedInterviews.flatMap(
      (interview) =>
        interview.questions
          ?.map((question) => question.score)
          .filter(
            (score) =>
              score !== null &&
              score !== undefined
          ) || []
    );

  const technicalScore =
    getAverage(allQuestionScores);


  // ==========================================
  // Overall Performance
  //
  // Calculate from overallScore
  // ==========================================

  const overallScores =
    completedInterviews
      .filter(
        (interview) =>
          interview.overallScore !== null &&
          interview.overallScore !== undefined
      )
      .map(
        (interview) =>
          interview.overallScore
      );

  const overallPerformance =
    getAverage(overallScores);


  // ==========================================
  // Skills Data
  //
  // NOTE:
  // Current schema does NOT have separate
  // communicationScore/confidenceScore.
  //
  // Therefore we only show metrics that are
  // actually available in the database.
  // ==========================================

  const skills = [
    {
      label: "Technical Skills",
      value: technicalScore,
      icon: Code2,
      description: "Based on question evaluation scores",
    },
    {
      label: "Overall Performance",
      value: overallPerformance,
      icon: BarChart3,
      description: "Based on completed interview scores",
    },
  ];


  // ==========================================
  // Empty State
  // ==========================================

  if (completedInterviews.length === 0) {
    return (
      <Card>

        <CardHeader>

          <CardTitle>
            Skill Analysis
          </CardTitle>

          <CardDescription>
            Complete an interview to see your performance analysis.
          </CardDescription>

        </CardHeader>


        <CardContent>

          <div className="flex flex-col items-center justify-center py-8 text-center">

            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">

              <BarChart3 className="h-6 w-6" />

            </div>


            <p className="mt-4 text-sm font-semibold text-slate-800">

              No performance data yet

            </p>


            <p className="mt-1 max-w-xs text-xs leading-5 text-slate-500">

              Complete your first AI interview to see
              your skill analysis and performance insights.

            </p>

          </div>

        </CardContent>

      </Card>
    );
  }


  // ==========================================
  // UI
  // ==========================================

  return (
    <Card>

      <CardHeader>

        <CardTitle>
          Skill Analysis
        </CardTitle>


        <CardDescription>

          Based on your{" "}

          {completedInterviews.length}

          {" "}

          completed{" "}

          {completedInterviews.length === 1
            ? "interview"
            : "interviews"}

        </CardDescription>

      </CardHeader>


      <CardContent>

        <div className="space-y-7">

          {skills.map((skill) => {

            const Icon = skill.icon;

            return (

              <div key={skill.label}>


                {/* Top Row */}

                <div className="mb-2 flex items-center justify-between gap-4">

                  <div className="flex min-w-0 items-center gap-3">

                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600">

                      <Icon className="h-4 w-4" />

                    </div>


                    <div className="min-w-0">

                      <p className="text-sm font-medium text-slate-700">

                        {skill.label}

                      </p>


                      <p className="mt-0.5 truncate text-xs text-slate-400">

                        {skill.description}

                      </p>

                    </div>

                  </div>


                  <span className="shrink-0 text-sm font-semibold text-slate-900">

                    {skill.value}%

                  </span>

                </div>


                {/* Progress Bar */}

                <div className="h-2 overflow-hidden rounded-full bg-slate-100">

                  <div
                    className={`h-full rounded-full transition-all duration-700 ${getProgressColor(
                      skill.value
                    )}`}
                    style={{
                      width: `${Math.min(
                        Math.max(skill.value, 0),
                        100
                      )}%`,
                    }}
                  />

                </div>


              </div>

            );

          })}

        </div>


        {/* Footer */}

        <div className="mt-7 border-t border-slate-100 pt-5">

          <div className="flex items-center gap-2">

            <MessageSquare className="h-4 w-4 text-slate-400" />

            <p className="text-xs leading-5 text-slate-500">

              Complete more interviews to get more accurate
              performance insights.

            </p>

          </div>

        </div>

      </CardContent>

    </Card>
  );
};


export default PerformanceOverview;