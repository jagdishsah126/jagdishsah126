import Image from "next/image";

// Each illustrated sheet has two columns and three rows. Keep art tied to IDs
// so filtering and reordering the catalogue never change a project's scene.
export const scenes: Record<string, [number, string, boolean?]> = {
  "nepse-floorsheet": [0, "Stag", true],
  "canteen-pwa": [1, "Forest tea house"],
  "project-zara": [2, "Red panda", true],
  "insta-analyzer": [3, "Kingfisher", true],
  "nepse-data": [4, "Rice terraces"],
  "my-nepse-diary": [5, "Pressed flowers"],
  "nepal-mobile-store": [6, "Village market"],
  "merge-conflict-love": [7, "Cranes", true],
  "linux-data-monitor": [8, "Owl", true],
  vedetta: [9, "Snow leopard", true],
  "nepse-smc-dashboard": [10, "Waterfall"],
  "the-moon": [11, "Moonlit lake"],
  "md-file-reader": [12, "Enchanted book"],
  "wrc-canteen-admin": [13, "Mountain tea"],
  "floorsheet-visual": [14, "Forest river"],
  "nepse-ai-intelligence": [15, "Peacock", true],
  "warp-drive": [16, "Star trails"],
};

export const covers: Record<string, number> = {
  "nepse-tools": 3,
  "nepse-view": 8,
  "nepse-strategy": 9,
  life: 17,
  career: 16,
};

export default function Scene({ tile }: { tile: number }) {
  return (
    <span className="habitat" aria-hidden="true">
      <Image
        src={`/trail-${Math.floor(tile / 6)}.webp`}
        width={1254}
        height={1254}
        alt=""
        unoptimized
        style={{
          left: tile % 2 ? "-101%" : "0%",
          top: -Math.floor((tile % 6) / 2) * 101 + "%",
        }}
      />
    </span>
  );
}
