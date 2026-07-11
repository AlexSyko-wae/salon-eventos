# Checklist de despliegue en VPS

Lista para publicar el proyecto sin olvidar pasos importantes.

## 1. Datos reales

- [ ] Nombre real del salon.
- [ ] Logo y favicon.
- [ ] Fotos reales.
- [ ] Telefono y WhatsApp.
- [ ] Correo del salon.
- [ ] Direccion.
- [ ] Paquetes y precios.
- [ ] Politicas de apartado y cancelacion.

## 2. Seguridad

- [ ] Cambiar `ADMIN_EMAIL`.
- [ ] Cambiar `ADMIN_PASSWORD`.
- [ ] Generar `JWT_SECRET` largo y privado.
- [ ] Configurar `NODE_ENV=production`.
- [ ] Configurar `CLIENT_ORIGINS` con el dominio real.
- [ ] No subir `.env` a repositorios publicos.
- [ ] Activar HTTPS en el dominio.

Ejemplo de produccion:

```env
PORT=3001
NODE_ENV=production
JWT_SECRET=clave-larga-random-de-32-o-mas-caracteres
ADMIN_EMAIL=admin@dominio-real.com
ADMIN_PASSWORD=contrasena-fuerte-real
CLIENT_ORIGINS=https://dominio-real.com
```

## 3. Backend

- [ ] Instalar dependencias con `npm install`.
- [ ] Probar con `npm test`.
- [ ] Levantar con `npm start` o process manager.
- [ ] Confirmar health check:

```text
https://dominio-real.com/api/health
```

- [ ] Confirmar que se crea la base SQLite.
- [ ] Configurar backup de `salon-eventos-api/data/salon-eventos.db`.

## 4. Frontend

- [ ] Revisar `vite.config.js`.
- [ ] Si se publica en raiz, cambiar `base` a `/`.
- [ ] Si se publica en subcarpeta, dejar la base correcta.
- [ ] Ejecutar:

```powershell
npm run lint
npm test
npm run build
```

- [ ] Subir contenido de `dist`.

## 5. Servidor web

- [ ] Servir frontend como archivos estaticos.
- [ ] Redirigir rutas React a `index.html`.
- [ ] Proxy de `/api` hacia backend en puerto `3001`.
- [ ] Confirmar CORS si frontend y backend usan dominios distintos.
- [ ] Activar compresion gzip/brotli si el servidor lo permite.

## 6. Pruebas finales

- [ ] Registrar cliente.
- [ ] Iniciar sesion como cliente.
- [ ] Apartar fecha.
- [ ] Crear cotizacion.
- [ ] Abrir WhatsApp con mensaje armado.
- [ ] Iniciar sesion como admin.
- [ ] Ver cotizacion en admin.
- [ ] Confirmar reserva.
- [ ] Crear resena desde cliente.
- [ ] Ocultar o borrar resena desde admin.
- [ ] Probar en celular real.

## 7. Pendientes recomendados

- [ ] Correos automaticos.
- [ ] Subida real de imagenes al servidor o almacenamiento externo.
- [ ] Logs formales del backend.
- [ ] Backups automaticos.
- [ ] Dominio definitivo.
