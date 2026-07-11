import "dotenv/config";

const isProduction = process.env.NODE_ENV === "production";
const jwtSecret = process.env.JWT_SECRET || "solo-desarrollo-cambia-esta-clave";
const adminPassword = process.env.ADMIN_PASSWORD || "Admin123";

if (isProduction) {
  const errors = [];

  if (!process.env.JWT_SECRET || jwtSecret.length < 32) {
    errors.push("JWT_SECRET debe existir y tener al menos 32 caracteres.");
  }

  if (!process.env.ADMIN_PASSWORD || adminPassword.length < 12 || adminPassword === "Admin123") {
    errors.push("ADMIN_PASSWORD debe cambiarse por una contrasena fuerte de al menos 12 caracteres.");
  }

  if (!process.env.CLIENT_ORIGINS) {
    errors.push("CLIENT_ORIGINS debe contener la URL real del frontend en produccion.");
  }

  if (errors.length) {
    throw new Error(`Configuracion insegura de produccion:\n- ${errors.join("\n- ")}`);
  }
}

export const config = {
  port: Number(process.env.PORT || 3001),
  nodeEnv: process.env.NODE_ENV || "development",
  isProduction,
  jwtSecret,
  adminEmail: (process.env.ADMIN_EMAIL || "admin@salonelegance.com").toLowerCase(),
  adminPassword,
  clientOrigins: (process.env.CLIENT_ORIGINS || "http://127.0.0.1:5173,http://localhost:5173")
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean),
};
