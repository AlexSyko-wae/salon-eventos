# Guia de demo

Esta guia sirve para mostrar el sistema a un cliente o proveedor sin explicar detalles tecnicos de mas.

## Idea principal

El sistema permite que una persona interesada en rentar el salon pueda:

- Ver informacion del salon.
- Consultar paquetes y tipos de evento.
- Revisar disponibilidad.
- Apartar una fecha.
- Solicitar cotizacion.
- Enviar la solicitud por WhatsApp.
- Crear cuenta y revisar su actividad.

El administrador puede:

- Revisar cotizaciones.
- Ver fechas apartadas.
- Confirmar o liberar reservas.
- Revisar resenas.
- Editar informacion visual de la maqueta.

## Antes de mostrarlo

1. Encender backend:

```powershell
cd "C:\Users\araly\Downloads\Salon De Eventos\salon-eventos-api"
npm run dev
```

2. Encender frontend:

```powershell
cd "C:\Users\araly\Downloads\Salon De Eventos\salon-eventos"
npm run dev
```

3. Abrir:

```text
http://127.0.0.1:5173/alex_vargas/
```

## Flujo para mostrar como cliente

1. Entrar a la pagina de inicio.
2. Mostrar galeria, eventos y paquetes.
3. Entrar a calendario.
4. Iniciar sesion o registrar un cliente.
5. Apartar una fecha disponible.
6. Continuar a cotizacion.
7. Llenar datos del evento.
8. Guardar solicitud.
9. Abrir WhatsApp con el mensaje ya armado.
10. Entrar a perfil para ver cotizaciones y reservas.

## Flujo para mostrar como administrador

1. Entrar a `/login`.
2. Iniciar sesion con la cuenta admin configurada en `.env`.
3. Entrar al panel `/admin`.
4. Mostrar resumen.
5. Revisar cotizaciones.
6. Cambiar estado de una cotizacion.
7. Revisar reservas.
8. Confirmar, bloquear o liberar una fecha.
9. Revisar resenas.
10. Mostrar secciones de galeria, paquetes y marca.

## Frase corta para venderlo

Sistema web para salon de eventos con calendario de disponibilidad, cotizaciones por WhatsApp, registro de clientes y panel administrativo para el dueno.

## Cosas que dependen del cliente real

- Nombre final del salon.
- Logo.
- Fotos reales.
- Direccion.
- Telefono.
- Correo.
- Paquetes.
- Precios.
- Politicas de apartado.
- Dominio.
