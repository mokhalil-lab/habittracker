import express from "express";
import authRoutes from "./routes/authRoutes";
import habitRoutes from "./routes/habitRoutes";
import userRoutes from "./routes/userRoutes";
import helmet from "helmet";
import morgan from "morgan";

// Create Express application
const app = express();

app.use(express.json());
app.use(helmet());
app.use(morgan("dev"));

// Health check endpoint - always good to have!
app.get("/health", (req, res) => {
  res.status(200).json({
    status: "OK",
    timestamp: new Date().toISOString(),
    service: "Habit Tracker API",
  });
});

app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/habits", habitRoutes);

// Default export for convenience
export default app;
