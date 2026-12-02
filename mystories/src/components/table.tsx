
"use client";

import type { Blog } from "@/types/blog";
import { useRouter } from "next/navigation";
import { Eye, Copy, Pencil } from "lucide-react";

interface TableDemoProps {
  blogs: Blog[];
  startIndex: number;
  onEdit: (blog: Blog) => void;
  onDuplicate: (blog: Blog) => void;
}

const TableDemo = ({
  blogs,
  startIndex,
  onEdit,
  onDuplicate,
}: TableDemoProps) => {
  const router = useRouter();

  const formatDate = (date: string) => {
    if (!date) return "-";

    const [year, month, day] = date.split("-");

    if (!year || !month || !day) return date;

    return `${day}/${month}/${year}`;
  };

  return (
    <div className="ux4g-table-responsive ux4g-table-rounded">

      <table className="ux4g-table ux4g-table-s ux4g-table-no-row-dividers">

        <thead>
          <tr>
            <th>SR No.</th>
            <th>Story Title</th>
            <th>Type</th>
            <th>Category</th>
            <th>Date Created</th>
            <th>Status</th>
            <th>Views</th>
            <th className="likes-column">Likes</th>
            <th className="action-column">Actions</th>
          </tr>
        </thead>

        <tbody>
          {blogs.length > 0 ? (
            blogs.map((blog, index) => (
              <tr key={blog.blog_id}>

                <td>{startIndex + index + 1}</td>

                <td>
                  {blog.blog_title
                    ? blog.blog_title.split(" ").length > 6
                      ? blog.blog_title.split(" ").slice(0, 6).join(" ") + "..."
                      : blog.blog_title
                    : "-"}
                </td>

                <td>{blog.story_type || "Blog"}</td>

                <td>{blog.category_name || "-"}</td>

                <td>{formatDate(blog.posted_date)}</td>

                <td>{blog.blog_status ?? "-"}</td>

                <td>{blog.view_count ?? 0}</td>

                <td className="likes-column">
                  {blog.like_count ?? 0}
                </td>

                <td className="action-column">
                  <div className="table-actions">

                    <button
                      type="button"
                      title="View"
                      onClick={() =>
                        router.push(`/story-preview/${blog.blog_id}`)
                      }
                    >
                      <Eye size={18} />
                    </button>

                    <button
                      type="button"
                      title="Duplicate"
                      onClick={() => onDuplicate(blog)}
                    >
                      <Copy size={18} />
                    </button>

                    <button
                      type="button"
                      title="Edit"
                      onClick={() => onEdit(blog)}
                    >
                      <Pencil size={18} />
                    </button>

                  </div>
                </td>

              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={9}>No stories found.</td>
            </tr>
          )}
        </tbody>

      </table>
    </div>
  );
};

export default TableDemo;
