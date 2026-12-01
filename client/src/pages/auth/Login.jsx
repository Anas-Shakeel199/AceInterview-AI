import React, { useState } from "react";

import { signInWithPopup } from "firebase/auth";
import { auth, googleProvider } from "../../config/firebase.js";

import { Rocket, Mail, Lock, Eye, EyeOff, ArrowRight } from "lucide-react";
import AuthLayout from "../../layouts/AuthLayout";
import useAuth from "../../hooks/useAuth";
import { Link, useNavigate } from "react-router-dom";
import loginImage from "../../assets/images/login.png";

const Login = () => {
  const navigate = useNavigate();
  const { login, googleLogin } = useAuth();

  // Password visibility
  const [showPassword, setShowPassword] = useState(false);

  // Loading
  const [loading, setLoading] = useState(false);

  // Error
  const [error, setError] = useState("");

  // Form
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    rememberMe: false,
  });

  // Handle input changes
  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));

    // Clear error while typing
    if (error) {
      setError("");
    }
  };

  // google login
  const handleGoogleLogin = async () => {
    try {
      setError("");
      setLoading(true);

      // Firebase Google Popup
      const result = await signInWithPopup(auth, googleProvider);

      // Firebase ID Token
      const idToken = await result.user.getIdToken();

      // Backend authentication through AuthProvider
      await googleLogin(idToken);

      // Redirect after successful login
      navigate("/dashboard", {
        replace: true,
      });
    } catch (error) {
      console.error("Google Login Error:", error);

      if (error.code === "auth/popup-closed-by-user") {
        setError("Google sign-in was cancelled.");
      } else if (error.code === "auth/popup-blocked") {
        setError("Google sign-in popup was blocked by your browser.");
      } else {
        setError(
          error?.response?.data?.message ||
            error?.message ||
            "Google login failed. Please try again.",
        );
      }
    } finally {
      setLoading(false);
    }
  };

  // Login
  const handleSubmit = async (event) => {
    event.preventDefault();

    setError("");

    if (!formData.email.trim()) {
      setError("Please enter your email address.");
      return;
    }

    if (!formData.password) {
      setError("Please enter your password.");
      return;
    }

    try {
      setLoading(true);

      const data = {
        email: formData.email.trim(),
        password: formData.password,
      };

      // IMPORTANT:
      // authService.login() ki jagah AuthContext ka login use karo
      const response = await login(data);


      // Login successful → Dashboard
      navigate("/dashboard", {
        replace: true,
      });
    } catch (error) {
      console.error("Login Error:", error);

      console.log("Status:", error?.response?.status);
      console.log("Backend Response:", error?.response?.data);

      const message =
        error?.response?.data?.message ||
        error?.response?.data?.error ||
        "Invalid email or password.";

      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout mode="login">
      {/* Background */}
      <div
        className="min-h-screen bg-slate-50"
        style={{
          backgroundColor: "#f8fbff",
          backgroundImage: `
            linear-gradient(rgba(59, 130, 246, 0.13) 1px, transparent 1px),
            linear-gradient(90deg, rgba(59, 130, 246, 0.13) 1px, transparent 1px)
          `,
          backgroundSize: "32px 32px",
        }}
      >
        <div className="min-h-screen bg-linear-to-br from-white/70 via-white/35 to-blue-50/70">
          {/* Page Container */}
          <div className="mx-auto flex min-h-screen w-full max-w-[1440px] flex-col px-6 py-6 sm:px-10 lg:px-14 xl:px-16">
            {/* Main */}
            <main className="flex flex-1 items-center py-8 lg:py-10">
              <div className="grid w-full items-center gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
                {/* LEFT HERO */}
                <section className="hidden lg:block">
                  <div className="max-w-xl">
                    <h1 className="text-5xl font-extrabold leading-[1.05] tracking-tight text-slate-950 xl:text-6xl">
                      <span className="block">Welcome Back to</span>

                      <span className="block bg-linear-to-r from-blue-600 to-cyan-400 bg-clip-text text-transparent">
                        Your Career Edge
                      </span>
                    </h1>

                    <p className="mt-6 max-w-lg text-base leading-7 text-slate-600">
                      Continue your interview preparation with AI-powered
                      practice sessions, personalized feedback, and performance
                      insights.
                    </p>
                  </div>

                  {/* AI Visual */}
                  <div className="mt-8 max-w-lg">
                    <div className="relative overflow-hidden rounded-3xl bg-linear-to-b from-slate-100/80 to-blue-50/50 p-6 backdrop-blur-sm sm:p-8">
                      <img
                        src={loginImage}
                        alt="AI Interview Visual"
                        className="h-auto w-full object-contain drop-shadow-md"
                      />
                    </div>
                  </div>
                </section>

                {/* LOGIN SECTION */}
                <section className="flex justify-center lg:justify-end">
                  <div className="w-full max-w-142.5">
                    {/* Mobile Heading */}
                    <div className="mb-7 text-center lg:hidden">
                      <h1 className="text-3xl font-extrabold tracking-tight text-slate-950">
                        Welcome{" "}
                        <span className="bg-linear-to-r from-blue-600 to-cyan-400 bg-clip-text text-transparent">
                          Back
                        </span>
                      </h1>

                      <p className="mt-2 text-sm text-slate-500">
                        Sign in to continue your interview preparation.
                      </p>
                    </div>

                    {/* Login Card */}
                    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xl sm:p-8">
                      {/* Header */}
                      <div className="text-center">
                        <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                          <Rocket className="h-5 w-5" />
                        </div>

                        <h2 className="mt-4 text-2xl font-bold tracking-tight text-slate-900">
                          Welcome back
                        </h2>

                        <p className="mx-auto mt-2 max-w-sm text-sm leading-5 text-slate-500">
                          Sign in to your account to continue practicing.
                        </p>
                      </div>

                      {/* Error */}
                      {error && (
                        <div className="mt-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
                          {error}
                        </div>
                      )}

                      {/* Form */}
                      <form onSubmit={handleSubmit} className="mt-7 space-y-5">
                        {/* Email */}
                        <div>
                          <label
                            htmlFor="email"
                            className="mb-2 block text-sm font-medium text-slate-700"
                          >
                            Email Address
                          </label>

                          <div className="relative">
                            <Mail className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

                            <input
                              id="email"
                              name="email"
                              type="email"
                              value={formData.email}
                              onChange={handleChange}
                              placeholder="name@company.com"
                              required
                              disabled={loading}
                              className="h-11 w-full rounded-lg border border-slate-300 bg-white pl-10 pr-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 hover:border-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 disabled:cursor-not-allowed disabled:bg-slate-50"
                            />
                          </div>
                        </div>

                        {/* Password */}
                        <div>
                          <div className="mb-2 flex items-center justify-between">
                            <label
                              htmlFor="password"
                              className="block text-sm font-medium text-slate-700"
                            >
                              Password
                            </label>

                            <Link
                              to="/forgot-password"
                              className="text-xs font-medium text-blue-600 hover:text-blue-700"
                            >
                              Forgot password?
                            </Link>
                          </div>

                          <div className="relative">
                            <Lock className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

                            <input
                              id="password"
                              name="password"
                              type={showPassword ? "text" : "password"}
                              value={formData.password}
                              onChange={handleChange}
                              placeholder="Enter your password"
                              required
                              disabled={loading}
                              className="h-11 w-full rounded-lg border border-slate-300 bg-white pl-10 pr-11 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 hover:border-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 disabled:cursor-not-allowed disabled:bg-slate-50"
                            />

                            <button
                              type="button"
                              disabled={loading}
                              onClick={() => setShowPassword((prev) => !prev)}
                              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-slate-600 disabled:cursor-not-allowed"
                            >
                              {showPassword ? (
                                <EyeOff className="h-4 w-4" />
                              ) : (
                                <Eye className="h-4 w-4" />
                              )}
                            </button>
                          </div>
                        </div>

                        {/* Remember Me */}
                        <div className="flex items-center">
                          <label className="flex cursor-pointer items-center gap-2">
                            <input
                              type="checkbox"
                              name="rememberMe"
                              checked={formData.rememberMe}
                              onChange={handleChange}
                              disabled={loading}
                              className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                            />

                            <span className="text-sm text-slate-500">
                              Remember me
                            </span>
                          </label>
                        </div>

                        {/* Login Button */}
                        <button
                          type="submit"
                          disabled={loading}
                          className="flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-linear-to-r from-blue-700 to-cyan-400 text-sm font-semibold text-white shadow-md shadow-blue-200/50 transition duration-200 hover:-translate-y-0.5 hover:from-blue-800 hover:to-cyan-500 hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-60"
                        >
                          {loading ? (
                            <>
                              <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                              Signing In...
                            </>
                          ) : (
                            <>
                              Sign In
                              <ArrowRight className="h-4 w-4" />
                            </>
                          )}
                        </button>
                      </form>

                      {/* Divider */}
                      <div className="my-6 flex items-center gap-3">
                        <div className="h-px flex-1 bg-slate-200" />

                        <span className="text-xs text-slate-400">
                          Or continue with
                        </span>

                        <div className="h-px flex-1 bg-slate-200" />
                      </div>

                      {/* Google */}
                      <button
                        type="button"
                        onClick={handleGoogleLogin}
                        disabled={loading}
                        className="flex h-11 w-full items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white text-sm font-medium text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60"
                      >
                        <span className="text-base font-bold">G</span>
                        {loading ? "Signing In..." : "Continue with Google"}
                      </button>

                      {/* Register */}
                      <p className="mt-6 text-center text-sm text-slate-500">
                        Don't have an account?{" "}
                        <Link
                          to="/register"
                          className="font-semibold text-blue-600 transition hover:text-blue-700"
                        >
                          Create account
                        </Link>
                      </p>
                    </div>

                    {/* Terms */}
                    <p className="mx-auto mt-5 max-w-md text-center text-[11px] leading-5 text-slate-400">
                      By continuing, you agree to our{" "}
                      <a
                        href="#"
                        className="underline underline-offset-2 hover:text-slate-600"
                      >
                        Terms of Service
                      </a>{" "}
                      and{" "}
                      <a
                        href="#"
                        className="underline underline-offset-2 hover:text-slate-600"
                      >
                        Privacy Policy
                      </a>
                      .
                    </p>
                  </div>
                </section>
              </div>
            </main>
          </div>
        </div>
      </div>
    </AuthLayout>
  );
};

export default Login;
