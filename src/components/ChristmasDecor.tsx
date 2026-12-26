import type { CSSProperties } from "react";
import styles from "./ChristmasDecor.module.css";

const BULB_COLORS = ["#ff5d73", "#ffc94d", "#5fc48f", "#7cc4f5"];
const BULBS = [
  { x: 32, y: 17 },
  { x: 80, y: 24 },
  { x: 128, y: 17 },
];

export function ChristmasLights() {
  return (
    <div className={styles.lights} aria-hidden="true">
      {Array.from({ length: 8 }, (_, i) => (
        <svg key={i} viewBox="0 0 160 50">
          <path d="M0 4Q80 44 160 4" fill="none" stroke="#7fa88f" strokeWidth="2" />
          {BULBS.map(({ x, y }, j) => {
            const n = i * BULBS.length + j;
            const style = {
              color: BULB_COLORS[n % BULB_COLORS.length],
              animationDelay: `${(n % 4) * -0.6}s`,
            } as CSSProperties;
            return (
              <g key={x} transform={`translate(${x} ${y})`}>
                <g className={styles.bulb} style={style}>
                  <circle cy="11" r="13" fill="currentColor" opacity="0.2" />
                  <path d="M0 2C6 6 7 11 5 15C3 19 -3 19 -5 15C-7 11 -6 6 0 2Z" fill="currentColor" />
                </g>
                <rect x="-3" y="-1" width="6" height="5" rx="1.5" fill="#7fa88f" />
              </g>
            );
          })}
        </svg>
      ))}
    </div>
  );
}

export function SantaHat() {
  return (
    <svg className={styles.hat} viewBox="0 0 120 100" aria-hidden="true">
      <path d="M18 74C22 38 46 12 74 12C94 12 106 28 108 50C98 42 92 42 88 46C92 56 94 66 94 74Z" fill="#ee4b62" />
      <path d="M88 46C82 36 74 32 66 32C78 38 84 52 85 74H94C94 66 92 56 88 46Z" fill="#cf3850" />
      <circle cx="107" cy="54" r="11" fill="#fff" stroke="#f3dbe4" strokeWidth="1.5" />
      <rect x="8" y="68" width="96" height="22" rx="11" fill="#fff" stroke="#f3dbe4" strokeWidth="1.5" />
    </svg>
  );
}
