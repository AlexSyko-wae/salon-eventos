"use client";

import { mapMarkers } from "@/data/map";
import type { PortfolioView } from "@/types/portfolio";

interface NavigationMenuProps {
  currentView: PortfolioView;
  onNavigate: (view: PortfolioView) => void;
}

export default function NavigationMenu({ currentView, onNavigate }: NavigationMenuProps) {
  const items = [
    { id: "map" as const, label: "Map" },
    ...mapMarkers.map((marker) => ({ id: marker.id, label: marker.title })),
  ];

  return (
    <nav className="fixed left-1/2 top-4 z-50 w-[calc(100%-2rem)] max-w-3xl -translate-x-1/2 rounded-full border border-white/10 bg-[#101114]/80 p-2 shadow-2xl backdrop-blur-md" aria-label="Navegacion principal">
      <div className="flex gap-1 overflow-x-auto">
        {items.map((item) => {
          const active = currentView === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              aria-current={active ? "page" : undefined}
              className={`shrink-0 rounded-full px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] transition ${
                active
                  ? "bg-[#f4b860] text-[#16130d]"
                  : "text-slate-300 hover:bg-white/10 hover:text-white"
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
