import { Bell } from "lucide-react";
import useAuth  from "@/hooks/useAuth";

const Header = ({ title = "Dashboard" }) => {
  const { user } = useAuth();

  const userName = user?.name || "User";
  const userEmail = user?.email || "";

  return (
    <header className="flex h-16 items-center justify-between border-b border-slate-200 bg-white px-6">
      {/* Page Title */}
      <div>
        <h1 className="text-xl font-semibold text-slate-900">
          {title}
        </h1>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-4">
        {/* Notifications */}
        <button
          type="button"
          aria-label="Notifications"
          className="relative flex h-10 w-10 items-center justify-center rounded-xl text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900"
        >
          <Bell className="h-5 w-5" />

          {/* Notification indicator */}
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-blue-600" />
        </button>

        {/* User */}
        <div className="flex items-center gap-3 border-l border-slate-200 pl-4">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-100 text-sm font-semibold text-blue-600">
            {userName.charAt(0).toUpperCase()}
          </div>

          <div className="hidden sm:block">
            <p className="text-sm font-medium text-slate-900">
              {userName}
            </p>

            {userEmail && (
              <p className="max-w-[180px] truncate text-xs text-slate-500">
                {userEmail}
              </p>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;