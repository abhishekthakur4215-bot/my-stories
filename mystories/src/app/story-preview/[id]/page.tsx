import { Suspense } from "react";
import type { Blog } from "@/types/blog";
import StoryPreviewClient from "./StoryPreviewClient";

const API_URL =
  "https://cdn-beta.mybharats.in/blogs/wp-content/uploads/blog_listing.json";

async function getBlogById(id: string): Promise<Blog | null> {
  try {
    const response = await fetch(API_URL, {
      cache: "no-store",
    });

    if (!response.ok) {
      return null;
    }

    const data = await response.json();
    const blogs: Blog[] = data.blogs ?? [];
    return blogs.find((item) => String(item.blog_id) === id) ?? null;
  } catch {
    return null;
  }
}

async function StoryPreviewContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const blog = await getBlogById(id);

  return <StoryPreviewClient storyId={id} initialBlog={blog} />;
}

export default function StoryPreviewPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense
      fallback={
        <main className="my-stories-page">
          <div className="my-stories-table-card">
            <p className="ux4g-text-center ux4g-p-4">Loading story preview...</p>
          </div>
        </main>
      }
    >
      <StoryPreviewContent params={params} />
    </Suspense>
  );
}
