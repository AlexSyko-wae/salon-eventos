import { Router } from "express";
import { db } from "../db.js";
import { requireAdmin, requireAuth } from "../auth.js";
import { logEvent } from "../logger.js";

const router = Router();

function mapQuote(row) {
  return {
    id: String(row.id),
    userId: row.user_id ? String(row.user_id) : null,
    name: row.name,
    email: row.email,
    phone: row.phone,
    eventType: row.event_type,
    packageName: row.package_name,
    date: row.event_date,
    guests: row.guests,
    budget: row.budget,
    extras: row.extras,
    message: row.message,
    status: row.status,
    internalNotes: row.internal_notes,
    createdAt: row.created_at,
  };
}

router.post("/", (req, res) => {
  const {
    name = "",
    email = "",
    phone = "",
    eventType = "",
    packageName = "",
    date = "",
    guests = 0,
    budget = "",
    extras = "",
    message = "",
  } = req.body;

  if (!name.trim() || !email.trim() || !phone.trim() || !eventType || !packageName || !date || Number(guests) < 1) {
    return res.status(400).json({ message: "Faltan datos obligatorios de la cotización." });
  }

  const result = db.prepare(`
    INSERT INTO quotes (
      user_id, name, email, phone, event_type, package_name, event_date,
      guests, budget, extras, message, status
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'Nueva')
  `).run(
    req.user?.id || null,
    name.trim(),
    email.trim().toLowerCase(),
    phone.trim(),
    eventType,
    packageName,
    date,
    Number(guests),
    budget.trim(),
    extras.trim(),
    message.trim(),
  );

  const quote = db.prepare("SELECT * FROM quotes WHERE id = ?").get(result.lastInsertRowid);
  logEvent("quote.created", {
    quoteId: quote.id,
    userId: req.user?.id,
    email: quote.email,
    eventDate: quote.event_date,
  });
  res.status(201).json({ quote: mapQuote(quote) });
});

router.get("/mine", requireAuth, (req, res) => {
  const rows = db.prepare(`
    SELECT * FROM quotes
    WHERE user_id = ? OR email = ?
    ORDER BY created_at DESC
  `).all(req.user.id, req.user.email);

  res.json({ quotes: rows.map(mapQuote) });
});

router.get("/", requireAdmin, (_req, res) => {
  const rows = db.prepare("SELECT * FROM quotes ORDER BY created_at DESC").all();
  res.json({ quotes: rows.map(mapQuote) });
});

router.patch("/:id", requireAdmin, (req, res) => {
  const quote = db.prepare("SELECT * FROM quotes WHERE id = ?").get(req.params.id);
  if (!quote) return res.status(404).json({ message: "Cotización no encontrada." });

  const status = req.body.status ?? quote.status;
  const internalNotes = req.body.internalNotes ?? quote.internal_notes;

  db.prepare(`
    UPDATE quotes SET status = ?, internal_notes = ? WHERE id = ?
  `).run(status, internalNotes, req.params.id);

  const updated = db.prepare("SELECT * FROM quotes WHERE id = ?").get(req.params.id);
  logEvent("quote.updated", {
    quoteId: updated.id,
    adminId: req.user?.id,
    status: updated.status,
  });
  res.json({ quote: mapQuote(updated) });
});

export default router;
