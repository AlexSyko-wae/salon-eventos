# Salon Aurea - Sistema web para salon de eventos

Proyecto full stack para un salon de eventos. Permite que un cliente vea la informacion del lugar, consulte paquetes, aparte una fecha, solicite cotizacion por WhatsApp y que el administrador revise cotizaciones, reservas y resenas desde un panel privado.

## Estructura

```text
salon-eventos/       Frontend React + Vite + Tailwind
salon-eventos-api/   Backend Node.js + Express + SQLite
DEMO.md              Guia para mostrar el sistema
DEPLOY_CHECKLIST.md  Lista para publicar en VPS
```

## Funcionalidad principal

- Pagina publica con inicio, galeria, eventos, paquetes y contacto.
- Login y registro de clientes.
- Roles separados: cliente y administrador.
- Perfil del cliente con cotizaciones, reservas y resenas.
- Calendario mensual para apartar fechas.
- Cotizaciones guardadas en backend.
- Boton de WhatsApp con mensaje armado.
- Panel admin para revisar cotizaciones, reservas, resenas, galeria, paquetes y marca.
- Backend con SQLite, cookies httpOnly, JWT, validaciones, rate limit y headers de seguridad.
- Paginas de privacidad, terminos y 404.
- Pruebas basicas de frontend y backend.

## Requisitos

- Node.js 24 o superior.
- npm.
- Dos terminales: una para backend y otra para frontend.

## Instalacion

### Backend

```powershell
cd "C:\Users\araly\Downloads\Salon De Eventos\salon-eventos-api"
Copy-Item .env.example .env
npm install
npm run dev
```

API local:

```text
http://127.0.0.1:3001/api
```

### Frontend

En otra terminal:

```powershell
cd "C:\Users\araly\Downloads\Salon De Eventos\salon-eventos"
npm install
npm run dev
```

Web local:

```text
http://127.0.0.1:5173/alex_vargas/
```

Para verlo desde celular en la misma red:

```powershell
npm run dev -- --host 0.0.0.0 --port 5174
```

Despues abrir en el telefono:

```text
http://TU-IP-LOCAL:5174/alex_vargas/
```

## Variables importantes del backend

Archivo:

```text
salon-eventos-api/.env
```

Ejemplo:

```env
PORT=3001
NODE_ENV=development
JWT_SECRET=cambia-esta-clave-por-una-muy-larga-y-segura-minimo-32-caracteres
ADMIN_EMAIL=admin@salonelegance.com
ADMIN_PASSWORD=cambia-esta-contrasena-admin-por-una-fuerte
CLIENT_ORIGINS=http://127.0.0.1:5173,http://localhost:5173
```

Para produccion se debe cambiar:

- `NODE_ENV=production`
- `JWT_SECRET` por una clave larga y random.
- `ADMIN_PASSWORD` por una contrasena fuerte.
- `CLIENT_ORIGINS` por la URL real del frontend.

## Cuenta admin de desarrollo

La cuenta inicial se crea desde las variables:

```env
ADMIN_EMAIL=admin@salonelegance.com
ADMIN_PASSWORD=Admin123
```

Importante: esta cuenta es solo para desarrollo. Antes de vender o publicar el sistema, cambia esos valores.

## Comandos utiles

Backend:

```powershell
cd "C:\Users\araly\Downloads\Salon De Eventos\salon-eventos-api"
npm run dev
npm test
```

Frontend:

```powershell
cd "C:\Users\araly\Downloads\Salon De Eventos\salon-eventos"
npm run dev
npm run build
npm run lint
npm test
```

## Pruebas

Backend:

```powershell
cd "C:\Users\araly\Downloads\Salon De Eventos\salon-eventos-api"
npm test
```

Frontend:

```powershell
cd "C:\Users\araly\Downloads\Salon De Eventos\salon-eventos"
npm test
npm run lint
npm run build
```

## Estado actual

El proyecto ya funciona como demo avanzada o primera version vendible. Lo que queda para el cliente real depende de sus datos:

- Fotos reales del salon.
- Nombre, logo, direccion y colores definitivos.
- Paquetes y precios reales.
- Correo real para notificaciones.
- Dominio y publicacion final en VPS.

## Documentos de apoyo

- [DEMO.md](DEMO.md): como mostrar el sistema a un cliente.
- [DEPLOY_CHECKLIST.md](DEPLOY_CHECKLIST.md): pasos antes de publicar en VPS.
