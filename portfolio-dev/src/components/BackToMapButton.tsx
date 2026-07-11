"use client";

interface BackToMapButtonProps {
  onClick: () => void;
}

export default function BackToMapButton({ onClick }: BackToMapButtonProps) {
  return (
    <button type="button" onClick={onClick} className="signal-button px-5 py-3 text-sm">
      Back To Map
    </button>
  );
}
