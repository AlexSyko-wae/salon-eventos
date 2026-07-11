"use client";

import { useState } from "react";
import MapMarker from "@/components/MapMarker";
import { mapMarkers } from "@/data/map";
import type { MapMarker as MapMarkerData, PortfolioView } from "@/types/portfolio";

interface InteractiveMapProps {
  onSelect: (view: PortfolioView) => void;
}

export default function InteractiveMap({ onSelect }: InteractiveMapProps) {
  const [activeMarker, setActiveMarker] = useState<MapMarkerData>(mapMarkers[0]);

  return (
    <section className="min-h-screen px-5 pb-8 pt-24 sm:px-8 lg:px-12">
      <div className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-6xl flex-col justify-center">
        <div className="district-shell p-6 sm:p-8 lg:p-10">
          <div className="relative z-10">
            <p className="district-label">Main Map</p>
            <div className="mt-4 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <h1 className="text-4xl font-black uppercase tracking-wide sm:text-6xl">
                  Code District
                </h1>
                <p className="mt-3 max-w-2xl text-slate-300">
                  Choose a district to open a portfolio section. The map works with mouse, keyboard and touch.
                </p>
              </div>
              <span className="rounded-full border border-[#68d8d6]/40 bg-[#68d8d6]/10 px-4 py-2 text-sm font-bold uppercase tracking-[0.18em] text-[#68d8d6]">
                Map Online
              </span>
            </div>

            <div className="mt-8 grid gap-5 lg:grid-cols-[1fr_320px]">
              <div className="map-preview min-h-[460px] rounded-3xl border border-white/10 bg-black/25 p-5" aria-label="Mapa interactivo de Code District">
                <span className="map-road map-road-a" aria-hidden="true" />
                <span className="map-road map-road-b" aria-hidden="true" />
                <span className="map-road map-road-c" aria-hidden="true" />
                <span className="map-block map-block-a" aria-hidden="true" />
                <span className="map-block map-block-b" aria-hidden="true" />
                <span className="map-block map-block-c" aria-hidden="true" />

                {mapMarkers.map((marker) => (
                  <MapMarker
                    key={marker.id}
                    marker={marker}
                    active={activeMarker.id === marker.id}
                    onFocus={setActiveMarker}
                    onSelect={(selectedMarker) => onSelect(selectedMarker.id)}
                  />
                ))}
              </div>

              <aside className="rounded-3xl border border-white/10 bg-black/25 p-5">
                <p className="district-label">Selected District</p>
                <h2 className="mt-4 font-display text-3xl font-black uppercase tracking-wide">
                  {activeMarker.district}
                </h2>
                <p className="mt-2 text-sm font-bold uppercase tracking-[0.2em] text-[#68d8d6]">
                  {activeMarker.title}
                </p>
                <p className="mt-4 leading-7 text-slate-300">
                  {activeMarker.description}
                </p>
                <button
                  type="button"
                  className="signal-button mt-6 w-full px-5 py-3 text-sm"
                  onClick={() => onSelect(activeMarker.id)}
                >
                  Enter District
                </button>
              </aside>
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:hidden">
              {mapMarkers.map((marker) => (
                <button
                  key={marker.id}
                  type="button"
                  onClick={() => onSelect(marker.id)}
                  className="rounded-2xl border border-white/10 bg-white/[0.04] p-4 text-left transition hover:border-[#f4b860]/70"
                >
                  <strong className="font-display text-lg uppercase tracking-wide">{marker.district}</strong>
                  <span className="mt-1 block text-sm text-slate-400">{marker.title}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
