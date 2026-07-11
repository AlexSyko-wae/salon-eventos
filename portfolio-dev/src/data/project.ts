import type { ProjectData } from "@/types/portfolio";

export const featuredProject: ProjectData = {
  name: "Salon de Eventos",
  label: "Event Center Mission",
  type: "Sitio web y sistema administrativo para salon de eventos",
  summary:
    "Proyecto web enfocado en mostrar servicios de un salon de eventos, registrar clientes, recibir cotizaciones, apartar fechas y administrar solicitudes.",
  objective:
    "Crear una experiencia clara para clientes y un panel administrativo util para los duenos del salon.",
  problem:
    "Los clientes necesitan consultar informacion, apartar fechas y solicitar cotizaciones sin depender solamente de llamadas o mensajes sueltos.",
  technologies: ["React", "Vite", "Tailwind CSS", "Node.js", "Express", "SQLite", "JWT", "Nginx"],
  features: [
    "Diseno responsivo.",
    "Componentes reutilizables.",
    "Login y registro.",
    "Roles de cliente y administrador.",
    "Calendario de disponibilidad.",
    "Cotizaciones por WhatsApp.",
    "Panel administrativo.",
    "Pagina 404 personalizada.",
  ],
  process: [
    "Analisis de flujo para cliente y administrador.",
    "Construccion de interfaz publica.",
    "Integracion de autenticacion y backend.",
    "Pruebas basicas y ajustes de seguridad.",
  ],
  challenges: [
    "Separar correctamente la experiencia del cliente y del administrador.",
    "Hacer que el calendario fuera claro en escritorio y movil.",
    "Conectar el frontend con un backend sin volver pesada la experiencia.",
  ],
  solutions: [
    "Rutas protegidas por rol.",
    "Panel admin separado de la navegacion publica.",
    "Mensajes claros de error y estados de carga.",
  ],
  learnings: [
    "Mejor manejo de APIs.",
    "Uso practico de cookies httpOnly y JWT.",
    "Importancia de accesibilidad, responsive design y seguridad basica.",
  ],
};
