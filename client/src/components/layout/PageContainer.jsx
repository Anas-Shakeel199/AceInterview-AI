import { cn } from "@/utils/cn";

const PageContainer = ({
  children,
  className = "",
  ...props
}) => {
  return (
    <main
      className={cn(
        "w-full flex-1 overflow-y-auto bg-slate-50 px-4 py-6 sm:px-6 lg:px-8",
        className
      )}
      {...props}
    >
      <div className="mx-auto w-full max-w-7xl">
        {children}
      </div>
    </main>
  );
};

export default PageContainer;