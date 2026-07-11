# Backend - Salon Eventos API

API para usuarios, sesiones, cotizaciones, reservas y resenas.

## Tecnologias

- Node.js
- Express
- SQLite con `node:sqlite`
- JWT
- Cookies httpOnly
- bcryptjs
- Helmet
- express-rate-limit

## Comandos

```powershell
npm install
npm run dev
npm start
npm test
```

## URL local

```text
http://127.0.0.1:3001/api
```

Health check:

```text
GET /api/health
```

## Variables de entorno

Crear `.env` desde `.env.example`:

```powershell
Copy-Item .env.example .env
```

Variables:

```env
PORT=3001
NODE_ENV=development
JWT_SECRET=cambia-esta-clave-por-una-muy-larga-y-segura-minimo-32-caracteres
ADMIN_EMAIL=admin@salonelegance.com
ADMIN_PASSWORD=cambia-esta-contrasena-admin-por-una-fuerte
CLIENT_ORIGINS=http://127.0.0.1:5173,http://localhost:5173
```

## Seguridad implementada

- Passwords cifradas con bcrypt.
- Sesion en cookie httpOnly.
- JWT firmado con `JWT_SECRET`.
- Cookie `secure` cuando `NODE_ENV=production`.
- Validacion de `JWT_SECRET`, `ADMIN_PASSWORD` y `CLIENT_ORIGINS` en produccion.
- CORS limitado a origenes permitidos.
- Rate limit general.
- Rate limit especial para rutas de auth.
- Headers de seguridad con Helmet.
- Limite de tamano en JSON.

## Base de datos

La base se crea automaticamente en:

```text
salon-eventos-api/data/salon-eventos.db
```

Tablas principales:

- `users`
- `quotes`
- `reservations`
- `reviews`

## Endpoints principales

Auth:

- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/auth/logout`
- `GET /api/auth/me`

Cotizaciones:

- `POST /api/quotes`
- `GET /api/quotes/mine`
- `GET /api/quotes`
- `PATCH /api/quotes/:id`

Reservas:

- `GET /api/reservations/occupied`
- `POST /api/reservations`
- `GET /api/reservations/mine`
- `GET /api/reservations`
- `PATCH /api/reservations/:id`
- `DELETE /api/reservations/:id`

Resenas:

- `GET /api/reviews/public`
- `GET /api/reviews/mine`
- `POST /api/reviews`
- `GET /api/reviews`
- `PATCH /api/reviews/:id`
- `DELETE /api/reviews/:id`

## Produccion

Antes de publicar:

- Cambiar `ADMIN_EMAIL`.
- Cambiar `ADMIN_PASSWORD`.
- Usar un `JWT_SECRET` largo y privado.
- Configurar `CLIENT_ORIGINS` con el dominio real.
- Usar HTTPS.
- Hacer backup de `data/salon-eventos.db`.
