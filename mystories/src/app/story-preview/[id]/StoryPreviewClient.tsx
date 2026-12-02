"use client";

import Link from "next/link";
import { useMemo, useSyncExternalStore } from "react";
import type { Blog } from "@/types/blog";

interface StoryPreviewClientProps {
  storyId: string;
  initialBlog: Blog | null;
}

const subscribeNoop = () => () => {};
const getClientStorageSnapshot = () => {
  try {
    return sessionStorage.getItem("mystories_blogs");
  } catch {
    return null;
  }
};
const getServerStorageSnapshot = () => null;

export default function StoryPreviewClient({
  storyId,
  initialBlog,
}: StoryPreviewClientProps) {
  const storedBlogsJson = useSyncExternalStore(
    subscribeNoop,
    getClientStorageSnapshot,
    getServerStorageSnapshot
  );

  const blog = useMemo(() => {
    if (storedBlogsJson) {
      try {
        const parsed: unknown = JSON.parse(storedBlogsJson);
        if (Array.isArray(parsed)) {
          const match = (parsed as Blog[]).find(
            (item) => String(item.blog_id) === storyId
          );
          if (match) return match;
        }
      } catch {
        // Ignore invalid storage JSON
      }
    }
    return initialBlog;
  }, [storedBlogsJson, storyId, initialBlog]);

  if (!blog) {
    return (
      <main className="my-stories-page">
        <div className="my-stories-table-card">
          <h2>Story not found</h2>
          <p>The requested story could not be found.</p>
          <Link href="/" className="ux4g-btn-primary ux4g-btn-m">
            Back to My Stories
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="my-stories-page">
      <div style={{ marginBottom: "20px" }}>
        <Link href="/" className="writtenstory-back-button" style={{ textDecoration: "none", display: "inline-block" }}>
          Back to My Stories
        </Link>
      </div>

      <article className="my-stories-table-card">
        <div className="my-stories-header" style={{ marginBottom: "20px" }}>
          <h1>{blog.blog_title}</h1>
          <p style={{ fontSize: "15px", color: "#667085", marginTop: "8px" }}>
            {blog.author_name || "MY Bharat Author"}
            {blog.state ? `, ${blog.state}` : ""} | {blog.posted_date} |{" "}
            {blog.view_count ?? 0} views | {blog.like_count ?? 0} likes
          </p>
        </div>

        {blog.category_name && (
          <div style={{ marginBottom: "16px" }}>
            <span className="category-chip">{blog.category_name}</span>
          </div>
        )}

        {blog.blog_cover_image && (
          <div style={{ marginBottom: "20px" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={blog.blog_cover_image}
              alt={blog.blog_title}
              style={{
                width: "100%",
                maxHeight: "420px",
                objectFit: "cover",
                borderRadius: "12px",
              }}
            />
          </div>
        )}

        {blog.blog_description && (
          <p style={{ lineHeight: 1.6, marginBottom: "16px" }}>
            {blog.blog_description}
          </p>
        )}

        {blog.author_bio && (
          <div style={{ paddingTop: "16px", borderTop: "1px solid #eee" }}>
            <h3 style={{ margin: "0 0 8px", fontSize: "18px" }}>About the Author</h3>
            <p style={{ margin: 0, color: "#475467", lineHeight: 1.5 }}>
              {blog.author_bio}
            </p>
          </div>
        )}
      </article>
    </main>
  );
}
