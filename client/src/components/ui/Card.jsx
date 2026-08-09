import { cn } from "@/utils/cn";

const Card = ({ children, className = "", ...props }) => {
  return (
    <div
      className={cn(
        "rounded-2xl border border-slate-200 bg-white shadow-sm",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};

const CardHeader = ({ children, className = "", ...props }) => {
  return (
    <div
      className={cn("px-6 pt-6", className)}
      {...props}
    >
      {children}
    </div>
  );
};

const CardTitle = ({ children, className = "", ...props }) => {
  return (
    <h3
      className={cn(
        "text-lg font-semibold text-slate-900",
        className
      )}
      {...props}
    >
      {children}
    </h3>
  );
};

const CardDescription = ({
  children,
  className = "",
  ...props
}) => {
  return (
    <p
      className={cn(
        "mt-1 text-sm text-slate-500",
        className
      )}
      {...props}
    >
      {children}
    </p>
  );
};

const CardContent = ({
  children,
  className = "",
  ...props
}) => {
  return (
    <div
      className={cn("px-6 py-5", className)}
      {...props}
    >
      {children}
    </div>
  );
};

const CardFooter = ({
  children,
  className = "",
  ...props
}) => {
  return (
    <div
      className={cn(
        "flex items-center border-t border-slate-100 px-6 py-4",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};

export {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
};

export default Card;