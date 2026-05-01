import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import codeRoutes from "./routes/codeRoutes.js";

dotenv.config();

const app = express();

// --------------------
// MIDDLEWARE
// --------------------
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// --------------------
// ROOT ROUTE (for browser check)
// --------------------
app.get("/", (req, res) => {
    res.json({
        status: "Backend running 🚀",
        endpoints: ["/api/analyze", "/health"]
    });
});

// --------------------
// HEALTH CHECK ROUTE
// --------------------
app.get("/health", (req, res) => {
    res.json({ status: "ok" });
});

// --------------------
// API ROUTES
// --------------------
app.use("/api", codeRoutes);

// --------------------
// 404 HANDLER (must be after routes)
// --------------------
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "Route not found"
    });
});

// --------------------
// GLOBAL ERROR HANDLER
// --------------------
app.use((err, req, res, next) => {
    console.error("Server Error:", err.message);

    res.status(500).json({
        success: false,
        message: err.message || "Internal Server Error"
    });
});

export default app;