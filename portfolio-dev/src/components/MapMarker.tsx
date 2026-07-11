"use client";

import { motion } from "framer-motion";
import { useReducedMotionPreference } from "@/hooks/useReducedMotionPreference";
import type { MapMarker as MapMarkerData } from "@/types/portfolio";

interface MapMarkerProps {
  marker: MapMarkerData;
  active: boolean;
  onFocus: (marker: MapMarkerData) => void;
  onSelect: (marker: MapMarkerData) => void;
}

export default function MapMarker({ marker, active, onFocus, onSelect }: MapMarkerProps) {
  const prefersReducedMotion = useReducedMotionPreference();

  return (
    <motion.button
      type="button"
      className={`district-marker ${active ? "district-marker-active" : ""}`}
      style={{ left: `${marker.position.x}%`, top: `${marker.position.y}%` }}
      aria-label={`Abrir ${marker.district}: ${marker.description}`}
      onMouseEnter={() => onFocus(marker)}
      onFocus={() => onFocus(marker)}
      onClick={() => onSelect(marker)}
      whileHover={prefersReducedMotion ? undefined : { scale: 1.06 }}
      whileFocus={prefersReducedMotion ? undefined : { scale: 1.06 }}
      whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
    >
      <span className="district-marker-dot" aria-hidden="true" />
      <span className="district-marker-text">
        <strong>{marker.district}</strong>
        <small>{marker.title}</small>
      </span>
    </motion.button>
  );
}
