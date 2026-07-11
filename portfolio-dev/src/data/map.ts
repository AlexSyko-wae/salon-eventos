import type { MapMarker } from "@/types/portfolio";

export const mapMarkers: MapMarker[] = [
  {
    id: "about",
    title: "About Me",
    district: "Developer Plaza",
    description: "Perfil profesional, objetivos y tecnologia principal.",
    position: { x: 24, y: 36 },
  },
  {
    id: "skills",
    title: "Skills",
    district: "Code District",
    description: "Habilidades organizadas por areas de desarrollo.",
    position: { x: 62, y: 28 },
  },
  {
    id: "project",
    title: "Main Project",
    district: "Event Center",
    description: "Proyecto Salon de Eventos como mision principal.",
    position: { x: 48, y: 64 },
  },
  {
    id: "contact",
    title: "Contact",
    district: "Communication Hub",
    description: "Canales para contacto profesional.",
    position: { x: 78, y: 70 },
  },
];
