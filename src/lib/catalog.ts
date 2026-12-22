import { CATALOG, FEATURED_COMBOS } from "@/data/mockData";

// Older seed rows and order snapshots still contain promotional titles.
const titles = new Map([...FEATURED_COMBOS, ...CATALOG].map(p => [p.id, p.title]));

export function catalogTitle(id: string, title: string) {
  return titles.get(id) ?? title;
}
