import { cn } from "../../utils/cn";

const StatsCard = ({
  title,
  value,
  description,
  icon: Icon,
  trend,
  className = "",
}) => {
  return (
    <div
      className={cn(
        "group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-md",
        className
      )}
    >
      {/* Top */}
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500">
            {title}
          </p>

          <p className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
            {value}
          </p>
        </div>

        {Icon && (
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition-colors duration-200 group-hover:bg-blue-100">
            <Icon className="h-5 w-5" />
          </div>
        )}
      </div>

      {/* Bottom */}
      {(description || trend) && (
        <div className="mt-4 flex min-h-5 items-center gap-2">
          {trend && (
            <span className="rounded-md bg-emerald-50 px-1.5 py-0.5 text-xs font-semibold text-emerald-600">
              {trend}
            </span>
          )}

          {description && (
            <span className="text-xs text-slate-500">
              {description}
            </span>
          )}
        </div>
      )}
    </div>
  );
};

export default StatsCard;