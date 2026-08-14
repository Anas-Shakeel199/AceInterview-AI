import {
  Code2,
  MessageSquare,
  ShieldCheck,
} from "lucide-react";

import Card, {
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "../ui/Card";

const skills = [
  {
    label: "Technical Skills",
    value: 92,
    icon: Code2,
  },
  {
    label: "Communication",
    value: 88,
    icon: MessageSquare,
  },
  {
    label: "Confidence",
    value: 60,
    icon: ShieldCheck,
  },
];

// Progress bar color based on score
const getProgressColor = (value) => {
  if (value < 50) {
    return "bg-[#737686]";
  }

  if (value < 70) {
    return "bg-orange-500";
  }

  if (value < 85) {
    return "bg-[#00687A]";
  }

  // Standard Tailwind Blue -> Sky Blue gradient
  return "bg-gradient-to-r from-blue-600 to-sky-400";
};

const PerformanceOverview = () => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Skill Analysis</CardTitle>

        <CardDescription>
          Understand your performance across key interview skills.
        </CardDescription>
      </CardHeader>

      <CardContent>
        <div className="space-y-6">
          {skills.map((skill) => {
            const Icon = skill.icon;

            return (
              <div key={skill.label}>
                <div className="mb-2 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                      <Icon className="h-4 w-4" />
                    </div>

                    <span className="text-sm font-medium text-slate-700">
                      {skill.label}
                    </span>
                  </div>

                  <span className="text-sm font-semibold text-slate-900">
                    {skill.value}%
                  </span>
                </div>

                <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${getProgressColor(
                      skill.value
                    )}`}
                    style={{
                      width: `${skill.value}%`,
                    }}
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