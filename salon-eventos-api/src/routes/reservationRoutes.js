import { Router } from "express";
import { db } from "../db.js";
import { requireAdmin, requireAuth } from "../auth.js";
import { logEvent } from "../logger.js";

const router = Router();

function mapReservation(row) {
  return {
    id: String(row.id),
    userId: String(row.user_id),
    name: row.name,
    email: row.email,
    date: row.event_date,
    status: row.status,
    createdAt: row.created_at,
  };
}

router.get("/occupied", (_req, res) => {
  const rows = db.prepare(`
    SELECT event_date FROM reservations
    WHERE status != 'Liberada'
    ORDER BY event_date
  `).all();
  res.json({ dates: rows.map((row) => row.event_date) });
});

router.post("/", requireAuth, (req, res) => {
  const { date = "", name = "", email = "", status = "" } = req.body;

  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    return res.status(400).json({ message: "Selecciona una fecha válida." });
  }

  if (date < new Date().toISOString().slice(0, 10)) {
    return res.status(400).json({ message: "No puedes apartar una fecha pasada." });
  }

  const occupied = db.prepare(`
    SELECT id FROM reservations WHERE event_date = ? AND status != 'Liberada'
  `).get(date);

  if (occupied) {
    return res.status(409).json({ message: "Esa fecha ya fue apartada." });
  }

  try {
    const reservationName = req.user.role === "admin" && name.trim() ? name.trim() : req.user.name;
    const reservationEmail = req.user.role === "admin" && email.trim() ? email.trim() : req.user.email;
    const reservationStatus = req.user.role === "admin" && status ? status : "Pendiente de confirmación";
    const result = db.prepare(`
      INSERT INTO reservations (user_id, name, email, event_date, status)
      VALUES (?, ?, ?, ?, ?)
    `).run(req.user.id, reservationName, reservationEmail, date, reservationStatus);

    const reservation = db.prepare("SELECT * FROM reservations WHERE id = ?").get(result.lastInsertRowid);
    logEvent("reservation.created", {
      reservationId: reservation.id,
      userId: req.user.id,
      eventDate: reservation.event_date,
      status: reservation.status,
    });
    res.status(201).json({ reservation: mapReservation(reservation) });
  } catch (error) {
    if (String(error.message).includes("UNIQUE")) {
      return res.status(409).json({ message: "Esa fecha ya fue apartada." });
    }
    throw error;
  }
});

router.get("/mine", requireAuth, (req, res) => {
  const rows = db.prepare(`
    SELECT * FROM reservations WHERE user_id = ? ORDER BY event_date
  `).all(req.user.id);
  res.json({ reservations: rows.map(mapReservation) });
});

router.get("/", requireAdmin, (_req, res) => {
  const rows = db.prepare("SELECT * FROM reservations ORDER BY event_date").all();
  res.json({ reservations: rows.map(mapReservation) });
});

router.patch("/:id", requireAdmin, (req, res) => {
  const reservation = db.prepare("SELECT * FROM reservations WHERE id = ?").get(req.params.id);
  if (!reservation) return res.status(404).json({ message: "Reserva no encontrada." });

  const status = req.body.status || reservation.status;
  db.prepare("UPDATE reservations SET status = ? WHERE id = ?").run(status, req.params.id);
  const updated = db.prepare("SELECT * FROM reservations WHERE id = ?").get(req.params.id);
  logEvent("reservation.updated", {
    reservationId: updated.id,
    adminId: req.user?.id,
    eventDate: updated.event_date,
    status: updated.status,
  });
  res.json({ reservation: mapReservation(updated) });
});

router.delete("/:id", requireAdmin, (req, res) => {
  const result = db.prepare("DELETE FROM reservations WHERE id = ?").run(req.params.id);
  if (!result.changes) return res.status(404).json({ message: "Reserva no encontrada." });
  logEvent("reservation.deleted", {
    reservationId: req.params.id,
    adminId: req.user?.id,
  });
  res.status(204).end();
});

export default router;
