export type Season = "default" | "tet" | "valentine" | "noel";

// Giá trị `season` server có thể trả về -> hiệu ứng tương ứng
const SEASONS = new Map<string, Season>([
  ["default", "default"],
  ["tet", "tet"],
  ["lunar_new_year", "tet"],
  ["valentine", "valentine"],
  ["noel", "noel"],
  ["christmas", "noel"],
]);

function parseSeason(value: unknown): Season {
  return (typeof value === "string" && SEASONS.get(value.trim().toLowerCase())) || "default";
}

export async function getSeason(): Promise<Season> {
  // Xem thử hiệu ứng: SEASON=tet npm run dev
  if (process.env.SEASON) return parseSeason(process.env.SEASON);

  try {
    // Không dùng `fields=season` vì Strapi trả lỗi 400 khi field chưa tồn tại
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/home?locale=vi`, {
      next: { revalidate: 60 },
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const json = await res.json();
    return parseSeason(json?.data?.season);
  } catch (error) {
    console.error("Failed to fetch season", error);
    return "default";
  }
}
