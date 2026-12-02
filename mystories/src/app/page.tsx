
import { Suspense } from "react";
import type { Blog } from "@/types/blog";
import StoriesFilters from "@/components/StoriesFilters";

const API_URL =
  "https://cdn-beta.mybharats.in/blogs/wp-content/uploads/blog_listing.json";

async function getBlogs(): Promise<Blog[]> {
  try {
    const response = await fetch(API_URL, {
      cache: "no-store",
    });

    if (!response.ok) {
      return [];
    }

    const data = await response.json();
    return data.blogs ?? [];
  } catch {
    return [];
  }
}

async function StoriesSection() {
  const blogs = await getBlogs();
  return <StoriesFilters blogs={blogs} />;
}

export default function Page() {
  return (
    <main className="my-stories-page">
      <div className="my-stories-header">
        <h1>My Stories</h1>

        <p>
          Manage stories, podcasts, and reels displayed on MY Bharat platform.
        </p>
      </div>

      <Suspense
        fallback={
          <div className="my-stories-table-card">
            <p className="ux4g-text-center ux4g-p-4">Loading stories...</p>
          </div>
        }
      >
        <StoriesSection />
      </Suspense>
    </main>
  );
}
