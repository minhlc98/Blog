import Image from "next/image";
import Link from "next/link";
import type { LoveStats } from "@/lib/loveDate";
import type { Season } from "@/lib/season";
import { ChristmasLights, SantaHat } from "./ChristmasDecor";
import HeartBurst from "./HeartBurst";
import LoveCounter from "./LoveCounter";
import styles from "./Banner.module.css";

export interface BannerPhoto {
  slug: string;
  title: string;
  url: string;
}

interface BannerProps {
  title: string;
  thumbnailUrl: string | null;
  photos?: BannerPhoto[];
  season?: Season;
  love?: LoveStats | null;
}

export default function Banner({ title, thumbnailUrl, photos = [], season = "default", love }: BannerProps) {
  return (
    <section className={`${styles.banner} glass`}>
      {season === "noel" && <ChristmasLights />}
      <h1 className={styles.title}>{title}</h1>
      {love && <LoveCounter days={love.days} duration={love.duration} />}

      {thumbnailUrl && (
        <div className={styles.frame}>
          <HeartBurst label="Thả tim cho Bubu và Dudu" className={styles.imageWrapper}>
            <img src={thumbnailUrl} alt={title} className={styles.image} />
          </HeartBurst>
          {season === "noel" && <SantaHat />}
        </div>
      )}

      {love && <p className={styles.milestone}>{love.message}</p>}

      {/* Ảnh polaroid hai bên, chỉ hiện trên màn hình rộng */}
      {photos.length > 0 && (
        <div className={styles.polaroids}>
          {photos.slice(0, 4).map((photo) => (
            <Link key={photo.slug} href={`/posts/${photo.slug}`} className={styles.polaroid}>
              <Image src={photo.url} alt="" width={180} height={180} className={styles.polaroidImage} />
              <span className={styles.polaroidCaption}>{photo.title}</span>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}
