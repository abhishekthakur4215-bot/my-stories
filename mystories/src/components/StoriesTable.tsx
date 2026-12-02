
"use client";

import { useMemo, useState } from "react";
import type { Blog } from "@/types/blog";

import TableDemo from "@/components/table";
import PaginationDemo from "@/components/pagination";

interface StoriesTableProps {
  blogs: Blog[];
  selectedType: string;
  selectedCategories: string[];
  selectedStatus: string;
  fromDate: string;
  toDate: string;
  onEdit: (blog: Blog) => void;
  onDuplicate: (blog: Blog) => void;
}

// Convert API date into YYYY-MM-DD format
const getDateKey = (date: string): string => {
  if (!date) return "";

  // ISO format: YYYY-MM-DD
  const isoMatch = date.match(/^(\d{4})-(\d{2})-(\d{2})/);

  if (isoMatch) {
    return `${isoMatch[1]}-${isoMatch[2]}-${isoMatch[3]}`;
  }

  // DD/MM/YYYY or DD-MM-YYYY
  const indianMatch = date.match(/^(\d{2})[/-](\d{2})[/-](\d{4})/);

  if (indianMatch) {
    return `${indianMatch[3]}-${indianMatch[2]}-${indianMatch[1]}`;
  }

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) return "";

  const year = parsedDate.getFullYear();
  const month = String(parsedDate.getMonth() + 1).padStart(2, "0");
  const day = String(parsedDate.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

const normalizeText = (value: string) =>
  value.toLowerCase().replace(/\s*,\s*/g, ",").trim();

export default function StoriesTable({
  blogs,
  selectedType,
  selectedCategories,
  selectedStatus,
  fromDate,
  toDate,
  onEdit,
  onDuplicate,
}: StoriesTableProps) {

  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const filterKey = `${selectedType}|${selectedCategories.join("|")}|${selectedStatus}|${fromDate}|${toDate}|${blogs.length}`;
  const [prevFilterKey, setPrevFilterKey] = useState(filterKey);

  if (filterKey !== prevFilterKey) {
    setPrevFilterKey(filterKey);
    setCurrentPage(1);
  }

  // Apply Type, Category, Status, and Date filters
  const filteredBlogs = useMemo(() => {

    return blogs.filter((blog) => {

      // Type filter
      const blogType = blog.story_type || "Blog";
      const typeMatch =
        !selectedType ||
        blogType.trim().toLowerCase() === selectedType.trim().toLowerCase();

      // Category filter (supports full multi-word categories even if they contain commas, e.g. "Arts, Culture & Heritage")
      const normalizedBlogCategory = normalizeText(blog.category_name ?? "");
      const categoryMatch =
        selectedCategories.length === 0 ||
        selectedCategories.some((category) => {
          const normalizedSelected = normalizeText(category);
          return (
            normalizedBlogCategory === normalizedSelected ||
            normalizedBlogCategory.includes(normalizedSelected)
          );
        });

      // Status filter
      const statusMatch =
        !selectedStatus ||
        String(blog.blog_status ?? "").trim().toLowerCase() ===
          selectedStatus.trim().toLowerCase();

      // Date filter
      const blogDate = getDateKey(blog.posted_date);

      const fromDateMatch =
        !fromDate || (blogDate !== "" && blogDate >= fromDate);

      const toDateMatch =
        !toDate || (blogDate !== "" && blogDate <= toDate);

      return (
        typeMatch &&
        categoryMatch &&
        statusMatch &&
        fromDateMatch &&
        toDateMatch
      );

    });

  }, [blogs, selectedType, selectedCategories, selectedStatus, fromDate, toDate]);

  // Pagination
  const totalPages = Math.ceil(filteredBlogs.length / pageSize);
  const safeCurrentPage = Math.min(currentPage, Math.max(1, totalPages));

  const startIndex = (safeCurrentPage - 1) * pageSize;
  const endIndex = startIndex + pageSize;

  const currentBlogs = filteredBlogs.slice(startIndex, endIndex);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const handlePageSizeChange = (size: number) => {
    setPageSize(size);
    setCurrentPage(1);
  };

  return (
    <div className="my-stories-table-card">

      <TableDemo
        blogs={currentBlogs}
        startIndex={startIndex}
        onEdit={onEdit}
        onDuplicate={onDuplicate}
      />

      {filteredBlogs.length > 0 ? (

        <div className="my-stories-pagination">

          <PaginationDemo
            currentPage={safeCurrentPage}
            totalPages={totalPages}
            pageSize={pageSize}
            totalItems={filteredBlogs.length}
            onPageChange={handlePageChange}
            onPageSizeChange={handlePageSizeChange}
          />

        </div>

      ) : (

        <p className="ux4g-text-center ux4g-p-4">
          No stories found.
        </p>

      )}

    </div>
  );
}
