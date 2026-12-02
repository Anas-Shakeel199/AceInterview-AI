
import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import cookieParser from "cookie-parser";

import errorMiddleware from "./middleware/errorMiddleware.js";
import healthRoutes from "./routes/healthRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import interviewRoutes from "./routes/interviewRoutes.js";
import dashboardRoutes from "./routes/dashboardRoutes.js";
import env from "./config/env.js";
import connectDB from "./config/db.js";

const app = express();

// Global Middlewares

app.use(helmet());

app.use(
  cors({
    origin: ["http://localhost:5173", env.CLIENT_URL].filter(Boolean),
    credentials: true,
  })
);

app.use(morgan("dev"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Database Connection Middleware

const databaseMiddleware = async (req, res, next) => {
  try {
    await connectDB();
    next();
  } catch (error) {
    next(error);
  }
};

// Routes

// Health route does not require database connection
app.use("/api/v1/", healthRoutes);

// Database-dependent routes
app.use("/api/v1/auth", databaseMiddleware, authRoutes);
app.use("/api/v1/interviews", databaseMiddleware, interviewRoutes);
app.use("/api/v1/dashboard", databaseMiddleware, dashboardRoutes);

// 404 Handler

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
  });
});

// Error Middleware

app.use(errorMiddleware);

export default app;
