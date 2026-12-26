"use client";

import { useRef, useState, type CSSProperties, type MouseEvent, type ReactNode } from "react";
import styles from "./HeartBurst.module.css";

const HEARTS_PER_CLICK = 12;
const MAX_HEARTS = 60; // chặn số phần tử khi bấm liên tục
const COLORS = ["#ff6b9e", "#ff85b3", "#e04a80", "#ff4d6d", "#ffb3d1"];

interface Heart {
  id: number;
  style: CSSProperties;
}

interface HeartBurstProps {
  label: string;
  className?: string;
  children: ReactNode;
}

export default function HeartBurst({ label, className, children }: HeartBurstProps) {
  const [hearts, setHearts] = useState<Heart[]>([]);
  const nextId = useRef(0);
  const imageRef = useRef<HTMLSpanElement>(null);

  function handleClick(event: MouseEvent<HTMLButtonElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    // detail === 0: kích hoạt bằng bàn phím, không có toạ độ chuột
    const fromKeyboard = event.detail === 0;
    const x = fromKeyboard ? rect.width / 2 : event.clientX - rect.left;
    const y = fromKeyboard ? rect.height / 2 : event.clientY - rect.top;

    const burst = Array.from({ length: HEARTS_PER_CLICK }, (): Heart => ({
      id: nextId.current++,
      style: {
        left: x,
        top: y,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        "--size": `${16 + Math.random() * 20}px`,
        "--dx": `${(Math.random() - 0.5) * 300}px`,
        "--dy": `${-100 - Math.random() * 160}px`,
        "--rotate": `${(Math.random() - 0.5) * 90}deg`,
        "--duration": `${1 + Math.random() * 0.8}s`,
      } as CSSProperties,
    }));
    setHearts((current) => [...current, ...burst].slice(-MAX_HEARTS));

    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      imageRef.current?.animate(
        [
          { transform: "scale(1)" },
          { transform: "scale(0.94) rotate(-2deg)" },
          { transform: "scale(1.05) rotate(2deg)" },
          { transform: "scale(1)" },
        ],
        { duration: 400, easing: "ease-out" }
      );
    }
  }

  function removeHeart(id: number) {
    setHearts((current) => current.filter((heart) => heart.id !== id));
  }

  return (
    <button type="button" className={styles.button} onClick={handleClick} aria-label={label}>
      <span ref={imageRef} className={`${styles.content} ${className ?? ""}`}>
        {children}
      </span>
      <span className={styles.hearts} aria-hidden="true">
        {hearts.map((heart) => (
          <svg
            key={heart.id}
            viewBox="0 0 24 24"
            className={styles.heart}
            style={heart.style}
            onAnimationEnd={() => removeHeart(heart.id)}
          >
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
        ))}
      </span>
    </button>
  );
}
