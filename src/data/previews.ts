// Only reviewed captures of public demos. Never infer a preview from a repository URL.
const captions: Record<string, string> = {
  "canteen-pwa": "WRC hostel meal choices for a day in Poush",
  "project-zara": "Project Zara’s interactive constellation",
  "nepal-mobile-store": "Best-selling phones in the store catalogue",
  "merge-conflict-love": "The interactive invitation after the terminal intro",
  "nepse-smc-dashboard": "NEPSE screener with market activity and stock rows",
  "the-moon": "Opening scene of The Lit Side",
  "wrc-canteen-admin": "Canteen daily administration dashboard",
  "floorsheet-visual": "Broker flow chart showing cumulative shares over time",
  "nepse-ai-intelligence": "NEPSE project directory and data pipeline",
  "warp-drive": "Warp Drive’s ship in the solar system with navigation controls",
};

export function previewFor(project: { id: string; privateSource?: boolean; liveUrl?: string }) {
  const alt = captions[project.id];
  if (project.privateSource || !project.liveUrl || !alt) return null;
  const [width, height] =
    project.id === "nepal-mobile-store"
      ? [1280, 830]
      : project.id === "merge-conflict-love"
        ? [1440, 780]
        : [1200, 780];
  return { src: "/screens/" + project.id + ".jpg", alt, width, height };
}
