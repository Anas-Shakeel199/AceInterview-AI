import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home.jsx";

import Login from "../pages/auth/Login.jsx";
import Register from "../pages/auth/Register.jsx";
import ResetPassword from "../pages/auth/ResetPassword.jsx";
import ForgotPassword from "../pages/auth/ForgotPassword.jsx";

import Dashboard from "../pages/dashboard/Dashboard.jsx";

import CreateInterview from "../pages/interview/CreateInterview.jsx";
import InterviewDetails from "../pages/interview/InterviewDetails.jsx";
import StartInterview from "../pages/interview/StartInterview.jsx";
import InterviewResult from "../pages/interview/InterviewResult.jsx";
import InterviewHistory from "../pages/interview/InterviewHistory.jsx";

import Profile from "../pages/profile/Profile.jsx";

import MainLayout from "../layouts/MainLayout.jsx";

import ProtectedRoute from "./ProtectedRoute.jsx";
import PublicRoute from "./PublicRoute.jsx";

import NotFound from "../pages/NotFound.jsx";

const AppRoutes = () => {
  return (
    <Routes>
      {/* =========================
          Public Routes
      ========================== */}
      <Route path="/" element={<Home />} />
      <Route element={<PublicRoute />}>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
      </Route>
      
      <Route path="/reset-password/:token" element={<ResetPassword />} />

      {/* =========================
          Protected Application
      ========================== */}
      <Route element={<ProtectedRoute />}>
        <Route element={<MainLayout />}>
          {/* Dashboard */}

          <Route path="/dashboard" element={<Dashboard />} />

          {/* =========================
              Interviews
          ========================== */}

          {/* Create */}
          <Route path="/interviews/create" element={<CreateInterview />} />

          {/* History */}
          <Route path="/interviews/history" element={<InterviewHistory />} />

          {/* Details */}
          <Route path="/interviews/:id" element={<InterviewDetails />} />

          {/* Start Interview */}
          <Route path="/interviews/:id/start" element={<StartInterview />} />

          {/* Interview Result */}
          <Route path="/interviews/:id/result" element={<InterviewResult />} />

          {/* =========================
              Profile
          ========================== */}
          <Route path="/profile" element={<Profile />} />
        </Route>
      </Route>

      {/* =========================
          404
      ========================== */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default AppRoutes;
