import type { CSSProperties, ReactNode } from "react";
import { getSeason, type Season } from "@/lib/season";
import styles from "./SeasonalEffect.module.css";

const petal = (
  <svg viewBox="0 0 24 32" fill="currentColor">
    <path d="M12 1C18.2 8.3 23 15 21.2 22.3 20 27.3 16.4 31 12 31S4 27.3 2.8 22.3C1 15 5.8 8.3 12 1Z" />
  </svg>
);

const blossom = (
  <svg viewBox="0 0 24 24" fill="currentColor">
    {[0, 72, 144, 216, 288].map((angle) => (
      <ellipse key={angle} cx="12" cy="6.5" rx="4" ry="5.2" transform={`rotate(${angle} 12 12)`} />
    ))}
    <circle cx="12" cy="12" r="2.4" fill="#fff3b0" />
  </svg>
);

const heart = (
  <svg viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
  </svg>
);

const snowflake = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round">
    {[0, 60, 120, 180, 240, 300].map((angle) => (
      <path key={angle} d="M12 12V1.5M10 3.5L12 5.5L14 3.5M9.5 6.5L12 9L14.5 6.5" transform={`rotate(${angle} 12 12)`} />
    ))}
  </svg>
);

const snowball = <div className={styles.snowball} />;

const EFFECTS: Record<Season, { shapes: ReactNode[]; colors: string[]; count: number; spin: number; minSize: number; duration: number }> = {
  default: {
    shapes: [heart, heart, petal],
    colors: ["#ff6f91", "#ff91aa", "#f3a9bd", "#ffd1dc", "#fff0e8"],
    count: 20,
    spin: 42,
    minSize: 10,
    duration: 22,
  },
  // Hoa đào xen hoa mai
  tet: { shapes: [blossom], colors: ["#ff8fb8", "#ff6b9e", "#ffc531"], count: 26, spin: 360, minSize: 16, duration: 10 },
  valentine: { shapes: [heart], colors: ["#ff6b9e", "#ff4d6d", "#ff9fc0"], count: 26, spin: 40, minSize: 16, duration: 10 },
  noel: {
    shapes: [snowflake, snowball, snowball, snowball, snowball],
    colors: ["var(--snow-color)"],
    count: 60,
    spin: 180,
    minSize: 12,
    duration: 10,
  },
};

// Số "ngẫu nhiên" cố định theo vị trí: render được trên server, không cần JS ở trình duyệt
function noise(index: number, salt: number) {
  const x = Math.sin(index * 12.9898 + salt * 78.233) * 43758.5453;
  return x - Math.floor(x);
}

export default async function SeasonalEffect() {
  const season = await getSeason();
  const { shapes, colors, count, spin, minSize, duration } = EFFECTS[season];

  return (
    <div className={styles.container} data-season={season} aria-hidden="true">
      {Array.from({ length: count }, (_, i) => (
        <div
          key={i}
          className={styles.item}
          style={{
            left: `${((i + noise(i, 1)) / count) * 100}%`,
            width: `${minSize + noise(i, 2) * 15}px`,
            color: colors[i % colors.length],
            animationDuration: `${duration + noise(i, 3) * duration * 0.65}s`,
            animationDelay: `${noise(i, 4) * -20}s`, // âm để đang rơi sẵn khi mở trang
            "--spin": `${spin}deg`,
            "--drift": `${(noise(i, 5) - 0.5) * 120}px`,
          } as CSSProperties}
        >
          {shapes[i % shapes.length]}
        </div>
      ))}
    </div>
  );
}
