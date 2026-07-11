import type { PortfolioView } from "@/types/portfolio";

export type SectionView = Exclude<PortfolioView, "start" | "loading" | "map">;

export const sectionViews: SectionView[] = ["about", "skills", "project", "contact"];

export function isSectionView(view: PortfolioView): view is SectionView {
  return view === "about" || view === "skills" || view === "project" || view === "contact";
}
