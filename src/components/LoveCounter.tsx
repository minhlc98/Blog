import type { CSSProperties } from "react";
import type { LoveStats } from "@/lib/loveDate";
import styles from "./LoveCounter.module.css";

export default function LoveCounter({ days, duration }: Pick<LoveStats, "days" | "duration">) {
  return (
    <div className={styles.counter}>
      <p className={styles.days}>
        Đã bên nhau{" "}
        <span className={styles.number} style={{ "--days": days } as CSSProperties}>
          <span className={styles.srOnly}>{days}</span>
        </span>{" "}
        ngày
      </p>
      {duration && <p className={styles.duration}>{duration}</p>}
    </div>
  );
}
