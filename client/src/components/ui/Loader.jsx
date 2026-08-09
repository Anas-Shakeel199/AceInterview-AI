import { Loader2 } from "lucide-react";
import { cn } from "@/utils/cn";

const sizes = {
  sm: "h-4 w-4",
  md: "h-6 w-6",
  lg: "h-8 w-8",
};

const Loader = ({
  size = "md",
  text,
  fullScreen = false,
  className = "",
  ...props
}) => {
  const content = (
    <div
      className={cn(
        "flex items-center justify-center gap-2",
        className
      )}
      role="status"
      aria-label={text || "Loading"}
      {...props}
    >
      <Loader2
        className={cn(
          "animate-spin text-blue-600",
          sizes[size]
        )}
      />

      {text && (
        <span className="text-sm text-slate-600">
          {text}
        </span>
      )}
    </div>
  );

  if (fullScreen) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        {content}
      </div>
    );
  }

  return content;
};

export default Loader;