import {
  Target,
  MessageSquare,
  Code2,
} from "lucide-react";

import Card, {
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "../ui/Card";

const metrics = [
  {
    label: "Technical Score",
    value: 82,
    icon: Code2,
  },
  {
    label: "Communication",
    value: 88,
    icon: MessageSquare,
  },
  {
    label: "Confidence",
    value: 76,
    icon: Target,
  },
];

const PerformanceOverview = () => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Performance Overview</CardTitle>

        <CardDescription>
          Your latest interview performance across key areas.
        </CardDescription>
      </CardHeader>

      <CardContent>
        <div className="space-y-5">
          {metrics.map((metric) => {
            const Icon = metric.icon;

            return (
              <div key={metric.label}>
                <div className="mb-2 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                      <Icon className="h-4 w-4" />
                    </div>

                    <span className="text-sm font-medium text-slate-700">
                      {metric.label}
                    </span>
                  </div>

                  <span className="text-sm font-semibold text-slate-900">
                    {metric.value}%
                  </span>
                </div>

                <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-blue-600 transition-all duration-500"
                    style={{ width: `${metric.value}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
};

export default PerformanceOverview;