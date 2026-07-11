import test from "node:test";
import assert from "node:assert/strict";
import { app } from "../src/app.js";

function startServer() {
  return new Promise((resolve) => {
    const server = app.listen(0, "127.0.0.1", () => resolve(server));
  });
}

test("health responde correctamente", async (t) => {
  const server = await startServer();
  t.after(() => server.close());
  const { port } = server.address();

  const response = await fetch(`http://127.0.0.1:${port}/api/health`);
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { ok: true, service: "salon-eventos-api" });
});

test("login admin entrega una cookie de sesión", async (t) => {
  const server = await startServer();
  t.after(() => server.close());
  const { port } = server.address();

  const response = await fetch(`http://127.0.0.1:${port}/api/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      email: "admin@salonelegance.com",
      password: "Admin123",
    }),
  });

  assert.equal(response.status, 200);
  assert.match(response.headers.get("set-cookie"), /salon_session=/);
  const data = await response.json();
  assert.equal(data.user.role, "admin");
});

test("registro rechaza contrasenas debiles", async (t) => {
  const server = await startServer();
  t.after(() => server.close());
  const { port } = server.address();

  const response = await fetch(`http://127.0.0.1:${port}/api/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: "Cliente Debil",
      email: `debil-${Date.now()}@example.com`,
      phone: "6531234567",
      password: "secreto",
    }),
  });

  assert.equal(response.status, 400);
  const data = await response.json();
  assert.match(data.message, /8 caracteres/);
});

test("una fecha apartada se bloquea y aparece para admin", async (t) => {
  const server = await startServer();
  t.after(() => server.close());
  const { port } = server.address();
  const stamp = Date.now();
  const day = String((stamp % 20) + 1).padStart(2, "0");
  const eventDate = `2035-07-${day}`;

  const registerResponse = await fetch(`http://127.0.0.1:${port}/api/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: "Cliente Reserva",
      email: `reserva-${stamp}@example.com`,
      phone: "6531234567",
      password: "Prueba123",
    }),
  });
  const clientCookie = registerResponse.headers.get("set-cookie").split(";")[0];

  const reservationResponse = await fetch(`http://127.0.0.1:${port}/api/reservations`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Cookie: clientCookie,
    },
    body: JSON.stringify({ date: eventDate }),
  });
  assert.equal(reservationResponse.status, 201);

  const duplicateResponse = await fetch(`http://127.0.0.1:${port}/api/reservations`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Cookie: clientCookie,
    },
    body: JSON.stringify({ date: eventDate }),
  });
  assert.equal(duplicateResponse.status, 409);

  const adminLogin = await fetch(`http://127.0.0.1:${port}/api/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      email: "admin@salonelegance.com",
      password: "Admin123",
    }),
  });
  const adminCookie = adminLogin.headers.get("set-cookie").split(";")[0];
  const adminReservations = await fetch(`http://127.0.0.1:${port}/api/reservations`, {
    headers: { Cookie: adminCookie },
  });
  const data = await adminReservations.json();

  assert.equal(adminReservations.status, 200);
  assert.ok(data.reservations.some((reservation) => reservation.date === eventDate));

  const createdReservation = await reservationResponse.json();
  await fetch(`http://127.0.0.1:${port}/api/reservations/${createdReservation.reservation.id}`, {
    method: "DELETE",
    headers: { Cookie: adminCookie },
  });
});

test("la reseña requiere reserva confirmada y se publica automáticamente", async (t) => {
  const server = await startServer();
  t.after(() => server.close());
  const { port } = server.address();
  const stamp = Date.now();
  const day = String((stamp % 20) + 1).padStart(2, "0");
  const eventDate = `2036-09-${day}`;

  const registerResponse = await fetch(`http://127.0.0.1:${port}/api/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: "Cliente Reseña",
      email: `review-${stamp}@example.com`,
      phone: "6531234567",
      password: "Prueba123",
    }),
  });
  const clientCookie = registerResponse.headers.get("set-cookie").split(";")[0];

  const reservationResponse = await fetch(`http://127.0.0.1:${port}/api/reservations`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Cookie: clientCookie },
    body: JSON.stringify({ date: eventDate }),
  });
  const { reservation } = await reservationResponse.json();

  const earlyReview = await fetch(`http://127.0.0.1:${port}/api/reviews`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Cookie: clientCookie },
    body: JSON.stringify({ reservationId: reservation.id, rating: 5, comment: "Excelente servicio para nuestro evento." }),
  });
  assert.equal(earlyReview.status, 403);

  const adminLogin = await fetch(`http://127.0.0.1:${port}/api/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email: "admin@salonelegance.com", password: "Admin123" }),
  });
  const adminCookie = adminLogin.headers.get("set-cookie").split(";")[0];

  await fetch(`http://127.0.0.1:${port}/api/reservations/${reservation.id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json", Cookie: adminCookie },
    body: JSON.stringify({ status: "Confirmada" }),
  });

  const reviewResponse = await fetch(`http://127.0.0.1:${port}/api/reviews`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Cookie: clientCookie },
    body: JSON.stringify({ reservationId: reservation.id, rating: 5, comment: "Excelente servicio para nuestro evento." }),
  });
  assert.equal(reviewResponse.status, 201);
  const { review } = await reviewResponse.json();
  assert.equal(review.status, "Aprobada");

  const publicReview = await fetch(`http://127.0.0.1:${port}/api/reviews/public`).then((response) => response.json());
  assert.ok(publicReview.reviews.some((item) => item.id === review.id));

  await fetch(`http://127.0.0.1:${port}/api/reviews/${review.id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json", Cookie: adminCookie },
    body: JSON.stringify({ status: "Oculta" }),
  });

  const publicAfterHide = await fetch(`http://127.0.0.1:${port}/api/reviews/public`).then((response) => response.json());
  assert.ok(!publicAfterHide.reviews.some((item) => item.id === review.id));

  await fetch(`http://127.0.0.1:${port}/api/reviews/${review.id}`, {
    method: "DELETE",
    headers: { Cookie: adminCookie },
  });
  await fetch(`http://127.0.0.1:${port}/api/reservations/${reservation.id}`, {
    method: "DELETE",
    headers: { Cookie: adminCookie },
  });
});
