import React, { useState } from "react";
import registerImage from "../../assets/images/register.png";
import useAuth from "../../hooks/useAuth";

import {
  Rocket,
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  Check,
  X,
} from "lucide-react";

import { Link, useNavigate } from "react-router-dom";

const Register = () => {
  const navigate = useNavigate();

  const { register } = useAuth();
  // Password visibility
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Loading
  const [loading, setLoading] = useState(false);

  // Error
  const [error, setError] = useState("");

  // Form
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  // Handle input changes
  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Clear error while user is typing
    if (error) {
      setError("");
    }
  };

  // Password
  const password = formData.password;

  // Password rules
  const passwordRules = {
    length: password.length >= 8,
    number: /\d/.test(password),
    special: /[^A-Za-z0-9]/.test(password),
  };

  const passedRules = Object.values(passwordRules).filter(Boolean).length;

  const passwordStrength =
    passedRules === 0
      ? 0
      : passedRules === 1
        ? 33
        : passedRules === 2
          ? 66
          : 100;

  // Register
const handleSubmit = async (event) => {
  event.preventDefault();

  setError("");

  if (!formData.fullName.trim()) {
    setError("Please enter your full name.");
    return;
  }

  if (!formData.email.trim()) {
    setError("Please enter your email address.");
    return;
  }

  if (formData.password.length < 8) {
    setError("Password must be at least 8 characters long.");
    return;
  }

  if (!/\d/.test(formData.password)) {
    setError("Password must contain at least one number.");
    return;
  }

  if (!/[^A-Za-z0-9]/.test(formData.password)) {
    setError("Password must contain at least one special character.");
    return;
  }

  if (formData.password !== formData.confirmPassword) {
    setError("Passwords do not match.");
    return;
  }

  try {
    setLoading(true);

    const data = {
      name: formData.fullName.trim(),
      email: formData.email.trim(),
      password: formData.password,
    };

    console.log("Register Request:", data);

    // AuthProvider ka register function
    const response = await register(data);

    console.log("Register Response:", response);

    // Registration + authentication successful
    navigate("/dashboard", { replace: true });

  } catch (error) {
    console.error("Register Error:", error);

    const message =
      error?.response?.data?.message ||
      error?.response?.data?.error ||
      error?.message ||
      "Registration failed. Please try again.";

    setError(message);
  } finally {
    setLoading(false);
  }
};

  return (
    <div className="min-h-screen bg-slate-50">
      {/* =====================================================
          BACKGROUND
      ====================================================== */}
      <div
        className="min-h-screen"
        style={{
          backgroundColor: "#f8fbff",
          backgroundImage: `
            linear-gradient(rgba(59, 130, 246, 0.13) 1px, transparent 1px),
            linear-gradient(90deg, rgba(59, 130, 246, 0.13) 1px, transparent 1px)
          `,
          backgroundSize: "32px 32px",
        }}
      >
        <div className="min-h-screen bg-gradient-to-br from-white/70 via-white/35 to-blue-50/70">
          {/* =================================================
              PAGE CONTAINER
          ================================================== */}
          <div className="mx-auto flex min-h-screen w-full max-w-[1700px] flex-col px-6 py-6 sm:px-10 lg:px-14 xl:px-16">
            {/* =================================================
                LOGO
            ================================================== */}
            <header>
              <Link to="/" className="group inline-flex items-center gap-2">
                <Rocket className="h-10 w-10 text-[#1450EF] transition-transform duration-200 group-hover:-rotate-12" />

                <span className="text-5xl font-semibold tracking-tight text-black">
                  InterviewAI
                </span>
              </Link>
            </header>

            {/* =================================================
                MAIN
            ================================================== */}
            <main className="flex flex-1 items-center py-8 lg:py-10">
              <div className="grid w-full items-center gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
                {/* =================================================
                    LEFT HERO
                ================================================== */}
                <section className="hidden lg:block">
                  <div className="max-w-xl">
                    <h1 className="text-5xl font-extrabold leading-[1.05] tracking-tight text-slate-950 xl:text-6xl">
                      <span className="block">Start Your</span>

                      <span className="block bg-gradient-to-r from-blue-700 via-blue-600 to-cyan-400 bg-clip-text text-transparent">
                        Interview
                      </span>

                      <span className="block bg-gradient-to-r from-blue-600 to-cyan-400 bg-clip-text text-transparent">
                        Preparation
                      </span>

                      <span className="block">Journey</span>
                    </h1>

                    <p className="mt-6 max-w-lg text-base leading-7 text-slate-600">
                      Master technical interviews with AI-driven mock sessions,
                      real-time feedback, and personalized coaching to boost
                      your confidence.
                    </p>
                  </div>

                  {/* AI Illustration */}
                  <div className="mt-8 max-w-lg">
                    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-b from-slate-100/80 to-blue-50/50 p-6 backdrop-blur-sm sm:p-8">
                      <img
                        src={registerImage}
                        alt="AI Interview Visual"
                        className="h-auto w-full object-contain drop-shadow-md"
                      />
                    </div>
                  </div>
                </section>

                {/* =================================================
                    REGISTER SECTION
                ================================================== */}
                <section className="flex justify-center lg:justify-end">
                  <div className="w-full max-w-[570px]">
                    {/* Mobile Heading */}
                    <div className="mb-7 text-center lg:hidden">
                      <h1 className="text-3xl font-extrabold tracking-tight text-slate-950">
                        Start Your{" "}
                        <span className="bg-gradient-to-r from-blue-600 to-cyan-400 bg-clip-text text-transparent">
                          Interview Journey
                        </span>
                      </h1>

                      <p className="mt-2 text-sm text-slate-500">
                        Create your account and start preparing smarter.
                      </p>
                    </div>

                    {/* =================================================
                        REGISTER CARD
                    ================================================== */}
                    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xl sm:p-8">
                      {/* Card Header */}
                      <div className="text-center">
                        <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                          <Rocket className="h-5 w-5" />
                        </div>

                        <h2 className="mt-4 text-2xl font-bold tracking-tight text-slate-900">
                          Create your account
                        </h2>

                        <p className="mx-auto mt-2 max-w-sm text-sm leading-5 text-slate-500">
                          Join thousands of professionals mastering their
                          interviews.
                        </p>
                      </div>

                      {/* =================================================
                          ERROR MESSAGE
                      ================================================== */}
                      {error && (
                        <div className="mt-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
                          {error}
                        </div>
                      )}

                      {/* =================================================
                          FORM
                      ================================================== */}
                      <form onSubmit={handleSubmit} className="mt-7 space-y-5">
                        {/* Full Name */}
                        <div>
                          <label
                            htmlFor="fullName"
                            className="mb-2 block text-sm font-medium text-slate-700"
                          >
                            Full Name
                          </label>

                          <div className="relative">
                            <User className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

                            <input
                              id="fullName"
                              name="fullName"
                              type="text"
                              value={formData.fullName}
                              onChange={handleChange}
                              placeholder="Jane Doe"
                              required
                              disabled={loading}
                              className="h-11 w-full rounded-lg border border-slate-300 bg-white pl-10 pr-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 hover:border-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 disabled:cursor-not-allowed disabled:bg-slate-50"
                            />
                          </div>
                        </div>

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

                          {/* Password Strength */}
                          <div className="mt-2.5">
                            <div className="h-1.5 overflow-hidden rounded-full bg-slate-100">
                              <div
                                className="h-full rounded-full bg-gradient-to-r from-blue-600 to-cyan-400 transition-all duration-300"
                                style={{
                                  width: `${passwordStrength}%`,
                                }}
                              />
                            </div>

                            <p className="mt-1.5 text-[11px] text-slate-400">
                              At least 8 characters, one number and one symbol.
                            </p>
                          </div>
                        </div>

                        {/* Confirm Password */}
                        <div>
                          <label
                            htmlFor="confirmPassword"
                            className="mb-2 block text-sm font-medium text-slate-700"
                          >
                            Confirm Password
                          </label>

                          <div className="relative">
                            <Lock className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

                            <input
                              id="confirmPassword"
                              name="confirmPassword"
                              type={showConfirmPassword ? "text" : "password"}
                              value={formData.confirmPassword}
                              onChange={handleChange}
                              placeholder="Confirm your password"
                              required
                              disabled={loading}
                              className="h-11 w-full rounded-lg border border-slate-300 bg-white pl-10 pr-11 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 hover:border-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 disabled:cursor-not-allowed disabled:bg-slate-50"
                            />

                            <button
                              type="button"
                              disabled={loading}
                              onClick={() =>
                                setShowConfirmPassword((prev) => !prev)
                              }
                              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-slate-600 disabled:cursor-not-allowed"
                            >
                              {showConfirmPassword ? (
                                <EyeOff className="h-4 w-4" />
                              ) : (
                                <Eye className="h-4 w-4" />
                              )}
                            </button>
                          </div>

                          {/* Password Match */}
                          {formData.confirmPassword && (
                            <div className="mt-2 flex items-center gap-1.5 text-xs">
                              {formData.password ===
                              formData.confirmPassword ? (
                                <>
                                  <Check className="h-3.5 w-3.5 text-emerald-500" />

                                  <span className="text-emerald-600">
                                    Passwords match
                                  </span>
                                </>
                              ) : (
                                <>
                                  <X className="h-3.5 w-3.5 text-red-500" />

                                  <span className="text-red-500">
                                    Passwords do not match
                                  </span>
                                </>
                              )}
                            </div>
                          )}
                        </div>

                        {/* =================================================
                            SUBMIT BUTTON
                        ================================================== */}
                        <button
                          type="submit"
                          disabled={loading}
                          className="flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-blue-700 to-cyan-400 text-sm font-semibold text-white shadow-md shadow-blue-200/50 transition duration-200 hover:-translate-y-0.5 hover:from-blue-800 hover:to-cyan-500 hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-60"
                        >
                          {loading ? (
                            <>
                              <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                              Creating Account...
                            </>
                          ) : (
                            <>
                              Create Account
                              <ArrowRight className="h-4 w-4" />
                            </>
                          )}
                        </button>
                      </form>

                      {/* =================================================
                          DIVIDER
                      ================================================== */}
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
                        disabled={loading}
                        className="flex h-11 w-full items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white text-sm font-medium text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60"
                      >
                        <span className="text-base font-bold">G</span>
                        Continue with Google
                      </button>

                      {/* Login */}
                      <p className="mt-6 text-center text-sm text-slate-500">
                        Already have an account?{" "}
                        <Link
                          to="/login"
                          className="font-semibold text-blue-600 transition hover:text-blue-700"
                        >
                          Log in
                        </Link>
                      </p>
                    </div>

                    {/* =================================================
                        TERMS
                    ================================================== */}
                    <p className="mx-auto mt-5 max-w-md text-center text-[11px] leading-5 text-slate-400">
                      By creating an account, you agree to our{" "}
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
    </div>
  );
};

export default Register;
