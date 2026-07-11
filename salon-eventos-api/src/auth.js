import jwt from "jsonwebtoken";
import { config } from "./config.js";
import { db } from "./db.js";

const COOKIE_NAME = "salon_session";
const ONE_WEEK_MS = 7 * 24 * 60 * 60 * 1000;

function sessionCookieOptions() {
  return {
    httpOnly: true,
    sameSite: "lax",
    secure: config.isProduction,
    maxAge: ONE_WEEK_MS,
    path: "/",
  };
}

export function safeUser(user) {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    phone: user.phone,
    role: user.role,
  };
}

export function createSession(res, user) {
  const token = jwt.sign({ sub: user.id, role: user.role }, config.jwtSecret, {
    expiresIn: "7d",
  });

  res.cookie(COOKIE_NAME, token, sessionCookieOptions());
}

export function clearSession(res) {
  res.clearCookie(COOKIE_NAME, {
    httpOnly: true,
    sameSite: "lax",
    secure: config.isProduction,
    path: "/",
  });
}

export function optionalAuth(req, _res, next) {
  const token = req.cookies?.[COOKIE_NAME];
  if (!token) return next();

  try {
    const payload = jwt.verify(token, config.jwtSecret);
    const user = db.prepare("SELECT id, name, email, phone, role FROM users WHERE id = ?").get(payload.sub);
    if (user) req.user = user;
  } catch {
    req.user = null;
  }

  next();
}

export function requireAuth(req, res, next) {
  if (!req.user) {
    return res.status(401).json({ message: "Debes iniciar sesión." });
  }
  next();
}

export function requireAdmin(req, res, next) {
  if (!req.user || req.user.role !== "admin") {
    return res.status(403).json({ message: "Acceso exclusivo para administradores." });
  }
  next();
}
