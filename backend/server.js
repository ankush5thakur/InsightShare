import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import dotenv from "dotenv";
import connectToDatabase from "./config/database.js";

// Routes
import reviewRoutes from "./routes/reviewRoutes.js";
import userRoutes from "./routes/UserRoutes.js";
import aiRoutes from "./routes/aiRoutes.js";

// Middleware
import { generalLimiter } from "./middleware/rateLimiter.js";
import { errorHandler, notFound } from "./middleware/errorHandler.js";

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Connect to MongoDB
connectToDatabase();

// Security middleware
app.use(
  helmet({
    crossOriginResourcePolicy: { policy: "cross-origin" },
  })
);

// ✅ Keep your full CORS configuration
app.use(
  cors({
    origin: "*",
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

// Other middlewares
app.use(morgan("dev"));
app.use(express.json());
app.use(generalLimiter);

// Health check
app.get("/health", (req, res) => {
  res.json({ success: true, message: "API is running!" });
});

// Routes
app.use("/api/v1/reviews", reviewRoutes);
app.use("/api/v1/users", userRoutes);
app.use("/api/v1/ai", aiRoutes);

// Default route
app.get("/", (req, res) => {
  res.json({ success: true, message: "Welcome to StudentsPark API" });
});

// Error handling
app.use(notFound);
app.use(errorHandler);

// Start server
app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));

export default app;
