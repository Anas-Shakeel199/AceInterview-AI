import {
  PlusCircle,
  History,
  PlayCircle,
  BarChart3,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

import Card, {
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "../ui/Card";

const actions = [
  {
    title: "Create New Interview",
    description: "Start a new AI-powered mock interview",
    icon: PlusCircle,
    path: "/interviews/create",
  },
  {
    title: "View Interview History",
    description: "Review your previous interviews",
    icon: History,
    path: "/#history",
  },
  {
    title: "Continue Interview",
    description: "Continue your unfinished interview",
    icon: PlayCircle,
    path: "/interviews",
  },
  {
    title: "View Results",
    description: "Review your latest interview results",
    icon: BarChart3,
    path: "/interviews",
  },
];

const QuickActions = () => {
  const navigate = useNavigate();

  return (
    <Card>
      <CardHeader>
        <CardTitle>Quick Actions</CardTitle>

        <CardDescription>
          Quickly access your interview preparation tools.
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
                onClick={() => navigate(action.path)}
                className="group flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-4 text-left transition-all duration-200 hover:border-blue-200 hover:bg-blue-50/50"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition-colors group-hover:bg-blue-100">
                  <Icon className="h-5 w-5" />
                </div>

                <div className="min-w-0">
                  <p className="text-sm font-semibold text-slate-900">
                    {action.title}
                  </p>

                  <p className="mt-1 text-xs leading-5 text-slate-500">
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