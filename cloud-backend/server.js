import express from "express";
import cors from "cors";
import helmet from "helmet";

const app = express();
const port = Number(process.env.PORT || 3000);
const allowedOrigins = (process.env.ALLOWED_ORIGINS || "").split(",").map(x => x.trim()).filter(Boolean);
const androidHostUrl = process.env.ANDROID_HOST_URL || "";

app.use(helmet());
app.use(cors({
  origin(origin, callback) {
    if (!origin || allowedOrigins.length === 0 || allowedOrigins.includes(origin)) return callback(null, true);
    return callback(new Error("Origin not allowed"));
  }
}));
app.use(express.json({ limit: "32kb" }));

app.get("/health", (_req, res) => {
  res.json({
    status: "ok",
    service: "fiveplay-cloud-backend",
    androidHost: androidHostUrl ? "configured" : "not_configured",
    temporaryFileRetentionHours: 24
  });
});

app.post("/api/sessions", (_req, res) => {
  if (!androidHostUrl) {
    return res.status(503).json({
      error: "ANDROID_HOST_NOT_CONFIGURED",
      message: "Android host is not connected. No cloud session was started."
    });
  }
  return res.status(501).json({
    error: "ANDROID_ADAPTER_REQUIRED",
    message: "The Android host adapter and WebRTC signaling must be configured before sessions can start."
  });
});

app.get("/api/sessions/:id", (_req, res) => {
  res.status(404).json({ error: "SESSION_NOT_FOUND" });
});

app.listen(port, "0.0.0.0", () => {
  console.log(`FivePlay cloud backend listening on ${port}`);
});
