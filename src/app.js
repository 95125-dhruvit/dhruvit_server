import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import userRoutes from "./routes/user.routes.js";
import { errorHandler } from "./middlewares/error.middleware.js";
import adminAuthRoutes from "./routes/adminAuth.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use("/api/users", userRoutes);

// Admin Routes
app.use("/api/admin", adminAuthRoutes);

// Error middleware
app.use(errorHandler);

export default app;