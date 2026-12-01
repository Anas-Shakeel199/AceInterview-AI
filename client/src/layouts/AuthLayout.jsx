
import { Link } from "react-router-dom";
import { BrainCircuit, ArrowRight } from "lucide-react";

function AuthLayout({ children, mode }) {
  const isLogin = mode === "login";

  return (
    <div className="flex min-h-screen flex-col bg-white">
      {/* Auth Navbar */}
      <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
        <nav className="mx-auto flex min-h-[76px] w-full max-w-[1440px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-12">
          <Link to="/" className="flex shrink-0 items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-blue-700 to-cyan-600 text-white">
              <BrainCircuit size={23} strokeWidth={2.4} />
            </span>

            <span className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
              InterviewAI
            </span>
          </Link>

          <div className="flex items-center gap-3 sm:gap-5">
            <Link
              to="/"
              className="hidden text-sm font-medium text-slate-600 transition hover:text-blue-700 sm:inline"
            >
              Home
            </Link>

            <span className="hidden h-5 w-px bg-slate-200 sm:block" />

            <span className="hidden text-sm text-slate-500 sm:inline">
              {isLogin ? "New here?" : "Already a member?"}
            </span>

            <Link
              to={isLogin ? "/register" : "/login"}
              className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-blue-700 to-cyan-700 px-4 py-2.5 text-sm font-semibold !text-white transition hover:from-blue-800 hover:to-cyan-800 sm:px-5"
            >
              {isLogin ? "Sign Up" : "Login"}
              <ArrowRight size={15} />
            </Link>
          </div>
        </nav>
      </header>

      {/* Page Content */}
      <div className="flex flex-1 flex-col">{children}</div>

      {/* Auth Footer */}
      <footer className="border-t border-slate-200 bg-white px-5 py-5">
        <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-2 text-center sm:flex-row sm:text-left">
          <Link
            to="/"
            className="text-sm font-semibold text-slate-700 hover:text-blue-700"
          >
            InterviewAI
          </Link>

          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} InterviewAI. All rights reserved.
          </p>

          <Link
            to="/"
            className="text-xs font-medium text-slate-500 transition hover:text-blue-700"
          >
            Back to Home
          </Link>
        </div>
      </footer>
    </div>
  );
}

export default AuthLayout;
