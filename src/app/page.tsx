import Banner, { type BannerPhoto } from "@/components/Banner";
import PostCard from "@/components/PostCard";
import Pagination from "@/components/Pagination";
import styles from "@/components/PostCard.module.css";

import axiosInstance from "@/lib/axios";
import { getLoveStats } from "@/lib/loveDate";
import { getSeason } from "@/lib/season";

async function getHomeData() {
  try {
    const res = await axiosInstance.get(`/home?populate=*&locale=vi`);
    return res.data;
  } catch (error) {
    console.error("Failed to fetch home data", error);
    return null;
  }
}

async function getPostsData(page: number) {
  try {
    const res = await axiosInstance.get(
      `/posts?populate=*&locale=vi&pagination[page]=${page}&pagination[pageSize]=6&sort[0]=createdAt:desc`
    );
    return res.data;
  } catch (error) {
    console.error("Failed to fetch posts data", error);
    return null;
  }
}

// Chọn ngẫu nhiên ảnh từ tất cả bài viết (tối đa 100 bài mới nhất) cho banner
async function getRandomPhotos(count: number): Promise<BannerPhoto[]> {
  try {
    const res = await axiosInstance.get(
      `/posts?fields[0]=title&fields[1]=slug&populate[thumbnail][fields][0]=url&locale=vi&pagination[pageSize]=100&sort[0]=createdAt:desc`
    );
    const posts: Post[] = res.data?.data || [];
    const photos = posts.flatMap((post) =>
      post.thumbnail?.url ? [{ slug: post.slug, title: post.title, url: post.thumbnail.url }] : []
    );
    // Fisher–Yates
    for (let i = photos.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [photos[i], photos[j]] = [photos[j], photos[i]];
    }
    return photos.slice(0, count);
  } catch (error) {
    console.error("Failed to fetch banner photos", error);
    return [];
  }
}

interface Post {
  id: number;
  slug: string;
  title: string;
  createdAt: string;
  thumbnail?: { url?: string; formats?: { thumbnail?: { url?: string } } } | null;
}

type SearchParams = Promise<{ [key: string]: string | string[] | undefined }>;

export default async function Home(props: { searchParams: SearchParams }) {
  const searchParams = await props.searchParams;
  const page = Number(searchParams.page) || 1;

  const [homeDataRes, postsDataRes, bannerPhotos, season] = await Promise.all([
    getHomeData(),
    getPostsData(page),
    getRandomPhotos(4),
    getSeason(),
  ]);

  const homeData = homeDataRes?.data;
  const posts: Post[] = postsDataRes?.data || [];
  const pageCount = postsDataRes?.meta?.pagination?.pageCount || 1;

  return (
    <>
      {homeData ? (
        <Banner
          title={homeData.header || "Blog của tôi"}
          thumbnailUrl={homeData.thumbnail?.url || null}
          photos={bannerPhotos}
          season={season}
          love={getLoveStats(homeData.loveDate)}
        />
      ) : (
        <div style={{ textAlign: "center", padding: "2rem" }}>
          <h2>Loading...</h2>
        </div>
      )}

      {posts.length > 0 ? (
        <>
          <h2 style={{ fontSize: "2rem", marginBottom: "2rem", textAlign: "center", color: "var(--text-primary)" }}>
            Bài viết mới nhất
          </h2>
          <div className={styles.grid}>
            {posts.map((post) => (
              <PostCard
                key={post.id}
                id={post.id}
                slug={post.slug}
                title={post.title}
                date={post.createdAt}
                thumbnailUrl={post.thumbnail?.url || post.thumbnail?.formats?.thumbnail?.url}
              />
            ))}
          </div>
          <Pagination pageCount={pageCount} />
        </>
      ) : (
        <div
          style={{ textAlign: "center", padding: "4rem", borderRadius: "20px" }}
          className="glass"
        >
          <h2>Chưa có bài viết nào.</h2>
        </div>
      )}
    </>
  );
}
