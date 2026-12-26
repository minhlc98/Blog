import type { CSSProperties, ReactNode } from "react";
import { getSeason, type Season } from "@/lib/season";
import styles from "./SeasonalEffect.module.css";

const flower = (
  <svg viewBox="0 0 512 512" fill="currentColor">
    <path d="M256 0C256 0 292.9 83.1 350.3 140.4C407.7 197.8 490.8 234.7 490.8 234.7C490.8 234.7 407.7 271.6 350.3 328.9C292.9 386.3 256 469.3 256 469.3C256 469.3 219.1 386.3 161.7 328.9C104.3 271.6 21.2 234.7 21.2 234.7C21.2 234.7 104.3 197.8 161.7 140.4C219.1 83.1 256 0 256 0Z" opacity="0.8" />
    <circle cx="256" cy="234.7" r="40" fill="#ffcce0" />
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

const EFFECTS: Record<Season, { shapes: ReactNode[]; colors: string[]; count: number; spin: number; minSize: number }> = {
  default: { shapes: [flower], colors: ["var(--primary-color)"], count: 15, spin: 360, minSize: 10 },
  // Hoa đào xen hoa mai
  tet: { shapes: [blossom], colors: ["#ff8fb8", "#ff6b9e", "#ffc531"], count: 26, spin: 360, minSize: 16 },
  valentine: { shapes: [heart], colors: ["#ff6b9e", "#ff4d6d", "#ff9fc0"], count: 26, spin: 40, minSize: 16 },
  noel: {
    shapes: [snowflake, snowball, snowball, snowball, snowball],
    colors: ["var(--snow-color)"],
    count: 60,
    spin: 180,
    minSize: 12,
  },
};

// Số "ngẫu nhiên" cố định theo vị trí: render được trên server, không cần JS ở trình duyệt
function noise(index: number, salt: number) {
  const x = Math.sin(index * 12.9898 + salt * 78.233) * 43758.5453;
  return x - Math.floor(x);
}

export default async function SeasonalEffect() {
  const season = await getSeason();
  const { shapes, colors, count, spin, minSize } = EFFECTS[season];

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
            animationDuration: `${10 + noise(i, 3) * 10}s`,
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
