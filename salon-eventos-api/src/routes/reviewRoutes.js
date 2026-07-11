import { Router } from "express";
import { db } from "../db.js";
import { requireAdmin, requireAuth } from "../auth.js";
import { logEvent } from "../logger.js";

const router = Router();

function mapReview(row) {
  return {
    id: String(row.id),
    userId: String(row.user_id),
    reservationId: String(row.reservation_id),
    name: row.name,
    eventDate: row.event_date,
    rating: row.rating,
    comment: row.comment,
    status: row.status,
    createdAt: row.created_at,
  };
}

const reviewQuery = `
  SELECT reviews.*, users.name, reservations.event_date
  FROM reviews
  JOIN users ON users.id = reviews.user_id
  JOIN reservations ON reservations.id = reviews.reservation_id
`;

router.get("/public", (_req, res) => {
  const rows = db.prepare(`
    ${reviewQuery}
    WHERE reviews.status = 'Aprobada'
    ORDER BY reviews.created_at DESC
  `).all();
  const summary = db.prepare(`
    SELECT COUNT(*) AS total, COALESCE(AVG(rating), 0) AS average
    FROM reviews WHERE status = 'Aprobada'
  `).get();

  res.json({
    reviews: rows.map(mapReview),
    summary: {
      total: Number(summary.total),
      average: Number(Number(summary.average).toFixed(1)),
    },
  });
});

router.get("/mine", requireAuth, (req, res) => {
  const rows = db.prepare(`
    ${reviewQuery}
    WHERE reviews.user_id = ?
    ORDER BY reviews.created_at DESC
  `).all(req.user.id);
  res.json({ reviews: rows.map(mapReview) });
});

router.post("/", requireAuth, (req, res) => {
  const { reservationId, rating, comment = "" } = req.body;
  const numericRating = Number(rating);

  if (!reservationId || numericRating < 1 || numericRating > 5 || comment.trim().length < 10) {
    return res.status(400).json({ message: "Selecciona una calificacion y escribe al menos 10 caracteres." });
  }

  const reservation = db.prepare(`
    SELECT * FROM reservations WHERE id = ? AND user_id = ?
  `).get(reservationId, req.user.id);

  if (!reservation) {
    return res.status(404).json({ message: "La reserva no pertenece a tu cuenta." });
  }

  if (reservation.status !== "Confirmada") {
    return res.status(403).json({ message: "Solo puedes resenar una reserva confirmada." });
  }

  const existing = db.prepare("SELECT id FROM reviews WHERE reservation_id = ?").get(reservationId);
  if (existing) {
    return res.status(409).json({ message: "Ya enviaste una resena para esta reserva." });
  }

  const result = db.prepare(`
    INSERT INTO reviews (user_id, reservation_id, rating, comment, status)
    VALUES (?, ?, ?, ?, 'Aprobada')
  `).run(req.user.id, reservationId, numericRating, comment.trim());

  const review = db.prepare(`${reviewQuery} WHERE reviews.id = ?`).get(result.lastInsertRowid);
  logEvent("review.created", {
    reviewId: review.id,
    userId: req.user.id,
    reservationId,
    rating: numericRating,
  });
  return res.status(201).json({ review: mapReview(review) });
});

router.get("/", requireAdmin, (_req, res) => {
  const rows = db.prepare(`${reviewQuery} ORDER BY reviews.created_at DESC`).all();
  res.json({ reviews: rows.map(mapReview) });
});

router.patch("/:id", requireAdmin, (req, res) => {
  const allowedStatuses = ["Pendiente", "Aprobada", "Oculta"];
  if (!allowedStatuses.includes(req.body.status)) {
    return res.status(400).json({ message: "Estado de resena invalido." });
  }

  const result = db.prepare("UPDATE reviews SET status = ? WHERE id = ?").run(req.body.status, req.params.id);
  if (!result.changes) return res.status(404).json({ message: "Resena no encontrada." });

  const review = db.prepare(`${reviewQuery} WHERE reviews.id = ?`).get(req.params.id);
  logEvent("review.updated", {
    reviewId: review.id,
    adminId: req.user?.id,
    status: review.status,
  });
  return res.json({ review: mapReview(review) });
});

router.delete("/:id", requireAdmin, (req, res) => {
  const result = db.prepare("DELETE FROM reviews WHERE id = ?").run(req.params.id);
  if (!result.changes) return res.status(404).json({ message: "Resena no encontrada." });
  logEvent("review.deleted", {
    reviewId: req.params.id,
    adminId: req.user?.id,
  });
  return res.status(204).end();
});

export default router;
