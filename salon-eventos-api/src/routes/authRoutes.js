import { Router } from "express";
import bcrypt from "bcryptjs";
import { db } from "../db.js";
import { clearSession, createSession, requireAuth, safeUser } from "../auth.js";
import { logEvent } from "../logger.js";

const router = Router();
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function normalizeText(value, maxLength) {
  return String(value || "").trim().slice(0, maxLength);
}

function isStrongEnoughPassword(password) {
  return password.length >= 8 && /[A-Za-z]/.test(password) && /\d/.test(password);
}

router.post("/register", async (req, res) => {
  const { name = "", email = "", phone = "", password = "" } = req.body;
  const normalizedEmail = normalizeText(email, 160).toLowerCase();
  const normalizedName = normalizeText(name, 120);
  const normalizedPhone = normalizeText(phone, 30);

  if (!normalizedName || !EMAIL_PATTERN.test(normalizedEmail) || !normalizedPhone || !isStrongEnoughPassword(password)) {
    return res.status(400).json({ message: "Completa los datos y usa una contrasena de al menos 8 caracteres con letras y numeros." });
  }

  const exists = db.prepare("SELECT id FROM users WHERE email = ?").get(normalizedEmail);
  if (exists) {
    return res.status(409).json({ message: "Ya existe una cuenta con ese correo." });
  }

  const passwordHash = await bcrypt.hash(password, 12);
  const result = db.prepare(`
    INSERT INTO users (name, email, phone, password_hash, role)
    VALUES (?, ?, ?, ?, 'cliente')
  `).run(normalizedName, normalizedEmail, normalizedPhone, passwordHash);

  const user = db.prepare("SELECT id, name, email, phone, role FROM users WHERE id = ?").get(result.lastInsertRowid);
  createSession(res, user);
  logEvent("auth.register", {
    userId: user.id,
    email: user.email,
  });
  return res.status(201).json({ user: safeUser(user) });
});

router.post("/login", async (req, res) => {
  const { email = "", password = "" } = req.body;
  const normalizedEmail = normalizeText(email, 160).toLowerCase();

  if (!EMAIL_PATTERN.test(normalizedEmail) || !password) {
    return res.status(401).json({ message: "Correo o contrasena incorrectos." });
  }

  const user = db.prepare("SELECT * FROM users WHERE email = ?").get(normalizedEmail);

  if (!user || !(await bcrypt.compare(password, user.password_hash))) {
    return res.status(401).json({ message: "Correo o contrasena incorrectos." });
  }

  createSession(res, user);
  logEvent("auth.login", {
    userId: user.id,
    email: user.email,
    role: user.role,
  });
  return res.json({ user: safeUser(user) });
});

router.post("/logout", (_req, res) => {
  clearSession(res);
  res.status(204).end();
});

router.get("/me", requireAuth, (req, res) => {
  res.json({ user: safeUser(req.user) });
});

export default router;
