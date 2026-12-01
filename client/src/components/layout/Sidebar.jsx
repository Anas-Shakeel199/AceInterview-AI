import { NavLink, useNavigate } from "react-router-dom";
import useAuth from "../../hooks/useAuth";

import {
  LayoutDashboard,
  PlusCircle,
  History,
  User,
  LogOut,
  Rocket,
} from "lucide-react";

import { cn } from "@/utils/cn";

const navigation = [
  {
    label: "Dashboard",
    path: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    label: "Create Interview",
    path: "/interviews/create",
    icon: PlusCircle, 
  },
  {
    label: "Interview History",
    path: "/interviews/history",
    icon: History,
  },
  {
    label: "Profile",
    path: "/profile",
    icon: User,
  },
];

const Sidebar = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      console.error("Logout Error:", error);
    } finally {
      navigate("/login", { replace: true });
    }
  };

  return (
    <aside className="flex h-screen w-80 flex-col border-r border-slate-200 bg-white">
      {/* Logo */}
      <div className="flex h-16 items-center border-b border-slate-200 px-6 gap-1">
        <Rocket className="h-7 w-7 text-[#1450EF] transition-transform duration-200 group-hover:-rotate-12" />

        <span className="text-2xl font-semibold tracking-tight text-black">
          InterviewAI
        </span>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1 px-3 py-6">
        {navigation.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                cn(
                  "flex items-center gap-3 rounded-xl px-3 py-2.5 text-[18px] font-medium transition-colors",
                  isActive
                    ? "bg-blue-50 text-blue-600"
                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-900",
                )
              }
            >
              <Icon className="h-5 w-5" />

              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>

      {/* Logout */}
      <div className="border-t border-slate-200 p-3">
        <button
          type="button"
          onClick={handleLogout}
          className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-600 transition-colors hover:bg-red-50 hover:text-red-600"
        >
          <LogOut className="h-5 w-5" />

          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
