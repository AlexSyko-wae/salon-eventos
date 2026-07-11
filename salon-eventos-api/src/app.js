import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import { config } from "./config.js";
import { optionalAuth } from "./auth.js";
import authRoutes from "./routes/authRoutes.js";
import quoteRoutes from "./routes/quoteRoutes.js";
import reservationRoutes from "./routes/reservationRoutes.js";
import reviewRoutes from "./routes/reviewRoutes.js";

export const app = express();

app.disable("x-powered-by");
app.set("trust proxy", 1);

app.use(helmet({
  crossOriginResourcePolicy: { policy: "same-site" },
}));

app.use(rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 300,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: { message: "Demasiadas solicitudes. Intenta de nuevo en unos minutos." },
}));

app.use(cors({
  origin(origin, callback) {
    if (!origin || config.clientOrigins.includes(origin)) return callback(null, true);
    if (config.nodeEnv !== "production" && /^http:\/\/(localhost|127\.0\.0\.1|192\.168\.\d+\.\d+):\d+$/.test(origin)) {
      return callback(null, true);
    }
    return callback(new Error("Origen no permitido por CORS."));
  },
  credentials: true,
}));

app.use(express.json({ limit: "250kb", strict: true }));
app.use(cookieParser());
app.use(optionalAuth);

app.get("/api/health", (_req, res) => {
  res.json({ ok: true, service: "salon-eventos-api" });
});

app.use("/api/auth", rateLimit({
  windowMs: 10 * 60 * 1000,
  limit: 30,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: { message: "Demasiados intentos de acceso. Espera unos minutos." },
}), authRoutes);

app.use("/api/quotes", quoteRoutes);
app.use("/api/reservations", reservationRoutes);
app.use("/api/reviews", reviewRoutes);

app.use((error, _req, res, _next) => {
  if (error.type === "entity.too.large") {
    return res.status(413).json({ message: "La solicitud es demasiado grande." });
  }

  if (error instanceof SyntaxError && "body" in error) {
    return res.status(400).json({ message: "El formato JSON no es valido." });
  }

  if (error.message === "Origen no permitido por CORS.") {
    return res.status(403).json({ message: error.message });
  }

  console.error(error);
  return res.status(500).json({ message: "Ocurrio un error interno." });
});
